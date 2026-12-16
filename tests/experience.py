"""Run with TEST_URL pointing at an isolated app. No external network needed."""
import asyncio
import os
from pathlib import Path
from playwright.async_api import async_playwright

BASE = os.getenv('TEST_URL','http://127.0.0.1:43847/')
ICON = (Path(__file__).resolve().parents[1]/'web/cat.svg').read_bytes()


async def check():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel='msedge')
        page = await browser.new_page(viewport={'width':1400,'height':940})
        page.set_default_timeout(8500)
        errors, images, queries, previews, translations = [], [], [], [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        slow = asyncio.Event()
        async def image(route):
            owner = route.request.url.split('/')[-1]
            images.append(owner)
            if len(images) == 1:
                await slow.wait()
            if owner == 'lost' and images.count(owner) == 1:
                return await route.fulfill(status=503)
            await route.fulfill(content_type='image/svg+xml', body=ICON)
        async def init(route):
            data = await (await route.fetch()).json()
            data.update(library={'saved':[], 'history':[], 'prefs':{'motion':False}}, cachedAvatars=[])
            await route.fulfill(json=data)
        async def preview(route):
            previews.append(route.request.url)
            await route.fulfill(json={'raw':'支持 chatgpt2api、grok2api、flow2api、newapi 等项目。',
                                      'blocks':[['p','这是项目说明。']], 'guide':{'shots':[]}})
        async def search(route):
            queries.append(route.request.post_data_json['q'])
            await route.fulfill(json={'items':[]})
        async def translate(route):
            translations.append(route.request.post_data_json['text'])
            await route.fulfill(json={'text':'项目介绍'})
        await page.route('**/avatar/**', image)
        await page.route('**/api/start', init)
        await page.route('**/api/library', lambda r:r.fulfill(json={'at':123}))
        await page.route('**/api/preview**', preview)
        await page.route('**/api/search', search)
        await page.route('**/api/translate', translate)
        async def wait(js):
            for _ in range(120):
                if await page.evaluate(js):
                    return
                await page.wait_for_timeout(40)
            raise AssertionError(js)
        try:
            await page.goto(BASE, wait_until='domcontentloaded')
            await page.wait_for_selector('.card')
            await page.evaluate('stream.resume=Date.now()+120000')
            await wait('Array.from(cards.querySelectorAll(".avatar img")).slice(0,6).filter(i=>i.naturalWidth).length>=5')
            assert len(images)<20, images
            assert await page.locator('.card .avatar img.pending').count()>0
            slow.set()
            await wait('Array.from(cards.querySelectorAll(".avatar img")).slice(0,6).every(i=>i.naturalWidth)')
            await page.evaluate('window.scrollTo(0,1200)')
            await wait('Array.from(cards.querySelectorAll(".avatar img")).filter(i=>i.naturalWidth).length>=12')
            await page.evaluate('window.scrollTo(0,0)')
            await page.evaluate("openProject('lost/demo',[{id:'lost/demo',raw:'本地演示'}])")
            await wait("failedAvatars.has('lost')")
            assert 'L' in await page.locator('#panel .avatar').inner_text()
            await page.evaluate("window.dispatchEvent(new Event('online'))")
            await page.wait_for_selector('#panel .avatar img:not(.pending)')
            assert images.count('lost')==2
            await page.keyboard.press('Escape')
            await page.wait_for_timeout(100)
            before = len(queries)
            link = 'https://github.com/Other/Example/tree/main/docs?from=test#about'
            await page.fill('#search', link)
            assert await page.locator('#suggest .primary-area').get_attribute('data-v')=='Other/Example'
            assert len(queries)==before
            await page.press('#search','ArrowDown')
            await page.press('#search','Enter')
            await wait("detail?.id==='Other/Example'&&detail.raw.includes('flow2api')")
            assert any('Other%2FExample' in url and 'about=1' in url for url in previews)
            assert all('from=test' not in url for url in previews)
            assert not any('2api' in phrase for phrase in translations)
            assert await page.evaluate("detail.raw===document.querySelector('#project-text').innerText")
            await page.keyboard.press('Escape')
            await page.wait_for_timeout(150)
            await page.focus('#search')
            assert '最近看过' in await page.locator('#suggest').inner_text()
            assert await page.locator('#suggest [data-a=suggest]').first.get_attribute('data-v')=='Other/Example'
            for value in ['https://other.example/a/b','topic:tools','https://github.com/topics/design','a/..','url?test/repo']:
                assert not await page.evaluate('q=>repositoryName(q)',value)
            for value in ['org/repo','org/repo.git','github.com/org/repo/','https://github.com/org/repo/issues/1']:
                assert await page.evaluate('q=>repositoryName(q)',value)=='org/repo'
            await page.fill('#search','org/repo')
            await page.press('#search','Enter')
            await wait("page==='search' && query==='org/repo'")
            assert 'org/repo' in queries
            assert await page.evaluate('''() => {
                const zh='跨设备桌面助手，也可以常驻 NAS / 云端'
                const en='🦭 A desktop assistant that runs across different devices'
                const names='支持 chatgpt2api、grok2api、flow2api、newapi 等渠道。'
                const stale={id:'org/test',translation:'QQ 聊天 2api 流量 2api'}
                return localizedDescription({...stale,raw:en+' | '+zh})==='🦭 '+zh
                    && localizedDescription({...stale,raw:zh+' ｜ '+en})===zh
                    && localizedDescription({...stale,raw:names})===names
                    && !needTranslation({id:'test/data',raw:names})
                    && needTranslation({...stale,raw:'A drawing tool for designers.'})
                    && hasEnglishProse('说明。This package renders photos.')
                    && !hasEnglishProse('支持新版本的 GPT-4o、Qwen2.5 和 sub2api。')
                    && !authorSummary('A desktop editor with 30 fps preview | 支持离线使用的桌面编辑工具')
                    && !keepsDetails('Search in 100 ms.', '100 米内搜索。')
                    && !keepsDetails('Requires Python >= 3.10.', '需要 Python 3.10。')
                    && !keepsDetails('Requires Python 3.10+.', '需要 Python 3.10。')
                    && !keepsDetails('Set DEBUG=false.', '请设置为假。')
                    && !keepsDetails('Use --port=8080.', '使用 8080 端口。')
                    && !authorSummary('管理你的照片和视频 | This app is for personal use only.')
                    && !localizedDescription({id:'org/pics',raw:'管理你的照片和视频 | This app is for personal use only.',desc:'管理你的照片和视频'})
                    && !authorSummary('管理你的照片和视频 | This app only runs on Windows.')
                    && linesFrom([['p','Use .NET 8 and ./bin/run. Copy .env.example to .env.']]).map(x=>x.text).join('|')==='Use .NET 8 and ./bin/run.|Copy .env.example to .env.'
                    && sentenceParts('Try Foo. Bar today. Next step.', ['Foo. Bar']).length===2
                    && !keepsDetails('Click the star.', '点击 QQ。')
                    && !keepsDetails('Use MyApp.', '使用软件。', ['MyApp'])
                    && keepsDetails('Requires 8 GB. Runs at 60 fps.', '以 60 fps 运行，需要 8 GB。')
                    && keepsDetails('QQ works with chat2api.', 'QQ 支持 chat2api。')
                    && readmeLiterals('Try SuperBox and box, then Box.', [], {id:'tools/Box'}).includes('Box')
                    && !localizedDescription({id:'tools/draw',raw:'Preview at 60 fps.',translation:'预览为 60 英尺。',translationRevision:translationRevision()})
            }''')
            await page.locator('[data-a=home]').first.click()
            await page.locator('[data-a=tab][data-v=collection]').click()
            demo=page.locator('.card[data-v="excalidraw/excalidraw"] a.quick-demo')
            assert await demo.get_attribute('href')=='https://excalidraw.com/'
            await demo.evaluate("el=>el.addEventListener('click',e=>e.preventDefault(),{once:true})")
            await demo.click()
            assert not await page.evaluate('panel.open')
            for w in (1180,760,390,320):
                await page.set_viewport_size({'width':w,'height':800})
                await page.fill('#search',link)
                assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth && suggest.scrollWidth<=suggest.clientWidth+1')
            assert not errors, errors
            print('PASS slow and failed avatars, scroll, direct links, original text, stale translations, recent projects, demo links, 320px')
        finally:
            slow.set()
            await browser.close()


if __name__=='__main__':
    asyncio.run(check())
