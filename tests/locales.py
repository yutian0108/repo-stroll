"""Run against an isolated TEST_URL. All pack and repository requests are simulated."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.getenv('TEST_URL', 'http://127.0.0.1:43847/')
CASES = [
    ('linlinjava/litemall', '又一个小商城。 litemall = Spring Boot后端 + Vue管理员前端 + 微信小程序用户前端 + Vue用户移动端'),
    ('shenzhuan/zscat-me', '基于springboot cloud构建的一个商城项目，包括前端，后端和H5应用，小程序，作为zscat应用实践的模板项目。基于SpringBoot2.x、SpringCloud和SpringCloudAlibaba构建。'),
]
SAMPLE = 'A beautiful photo editor for your desktop.'
TARGETS = {'zh':'照片编辑工具', 'es':'Editor de fotos', 'ja':'写真編集ツール', 'en': SAMPLE}


def check():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='msedge')
        page = browser.new_page(viewport={'width':1350,'height':840})
        page.set_default_timeout(10000)
        errors, calls, downloads = [], [], []
        packs = {k:dict(state='missing',size=10000,loaded=0) for k in ('zh_en','en_ja','en_es','ja_en','es_en')}
        page.on('pageerror', lambda exc:errors.append(str(exc)))

        def start(route):
            data = route.fetch().json()
            data['packs'] = packs
            route.fulfill(json=data)

        def install(route):
            if route.request.method == 'POST':
                pair = route.request.post_data_json['pair']
                downloads.append(pair)
                packs[pair]['state'] = 'ready'
            route.fulfill(json=packs)

        def translate(route):
            body = route.request.post_data_json
            calls.append(body['text'])
            result = TARGETS[body.get('target','zh')] if body['text'] == SAMPLE else body['text']
            route.fulfill(json={'text':result})

        def switch(code):
            page.locator('[data-a=settings]').click()
            page.select_option('#locale', code)
            page.wait_for_function('c=>locale===c && !missingPacks("zh").length',arg=code)
            page.locator('[data-a=closeModal]').click()

        def show(repo):
            page.evaluate('r=>{browse=[r];pos=0;showProject(r)}',repo)
            page.wait_for_selector('#preview .pair')

        page.route('**/api/start',start)
        page.route('**/api/languages',install)
        page.route('**/api/translate',translate)
        page.route('**/api/preview*',lambda r:r.fulfill(json={'blocks':[['p',SAMPLE]]}))
        page.route('**/api/search*',lambda r:r.fulfill(json={'items':[],'more':False}))
        page.route('**/avatar/**',lambda r:r.fulfill(body=(Path(__file__).resolve().parents[1]/'web/cat.svg').read_bytes(),content_type='image/svg+xml'))
        page.goto(BASE)
        page.wait_for_selector('article.card')
        switch('zh')
        assert page.evaluate('''async () => {
            const sentence='This game port uses TCP port 8080.'
            const lookup=async i=>(await lookupTerm('port',sentence,i)).meaning
            const features='Free and open source since 2017 · No account · No tracking · Works offline'
            return (await lookup(sentence.indexOf('port')))==='移植版'
                && (await lookup(sentence.lastIndexOf('port')))==='端口'
                && (await lookupTerm('library','Visit a public library.')).meaning==='图书馆'
                && (await lookupTerm('library','A Python library.')).meaning==='程序库'
                && (await lookupTerm('ligatures','A font with ligatures.')).meaning==='连字'
                && keepsDetails('The release branch is released.','release 分支已发布。',['release'])
                && keepsDetails('See Installing Beancount __ for details.','详见 Installing Beancount__。',['Installing Beancount','Beancount'])
                && !keepsDetails('Use release, then release.','使用 release。',['release'])
                && !keepsDetails('Use release.','使用 released。',['release'])
                && !keepsDetails('Built in April 2023','2024 年四月构建')
                && linesFrom([['p',features]])[0]?.text===features
                && linesFrom([['p','Home | Docs | Demo | Support']]).length===0
                && sentenceParts('Install tools, e.g. Python and Docker. Next step.').length===2
                && readmeLiterals('Use River Paint for drawing.',[],{id:'art/riverpaint'}).includes('River Paint')
                && !extraRestrictions('A no-frills editor','简洁的编辑器')
                && extraRestrictions('A no-frills editor, not for commercial use','简洁的编辑器')
        }''')
        assert page.evaluate('''() => {
            const raw='A simple tool for your photos | 在本机整理你的照片和视频'
            return descriptionCredit({raw}, authorSummary(raw))==='作者中文'
                && descriptionCredit({raw:'Opening an Issue'}, '提交问题反馈')==='本机翻译'
                && descriptionCredit({raw:'Start with defaults.'}, '先使用默认设置。')==='本机翻译'
                && descriptionCredit({raw:'Sonic Pi is a new kind of musical instrument.'}, 'Sonic Pi 是一种新型乐器。')==='本机翻译'
                && descriptionCredit({raw:'Free, open source and community-driven'}, '免费、开源，由社区推动发展')==='校对译文'
                && !authorSummary('在本机整理你的照片和视频 | Commercial use is strictly prohibited.')
                && !hasEnglishProse('基于 Docker Compose + Redis + PostgreSQL 的部署工具')
                && !keepsDetails('Use Adobe Lightroom and Docker.', '使用 Adobe 灯光室和 Docker。')
                && !keepsDetails('Try Vue and compare Vue.', '试试 Vue 并进行比较。')
                && inputLanguage('Use en-US and es-ES locales.')==='en'
                && !curatedTranslation('Features',['Features'])
        }''')
        for name, raw in CASES:
            repo = dict(id=name,raw=raw,desc='诉讼 = 春靴',translation='弹簧启动云',translationRevision='checked-v5')
            assert page.evaluate('r=>summary(r)===r.raw && !needTranslation(r) && !linesFrom([["p",r.raw]]).some(row=>row.english)',repo)
            show(repo)
            assert page.inner_text('#project-text') == raw
            assert page.locator('#show-source').is_hidden()
            page.locator('[data-a=dismiss]').click()
        assert not any(t.strip() in ('litemall = Spring Boot','springboot cloud') for t in calls)
        for code, label in [('en','Explore'), ('ja','見つける'), ('es','Explorar'), ('zh','发现')]:
            switch(code)
            assert page.locator('nav button').first.inner_text() == label
            assert page.locator('html').get_attribute('lang').startswith(code)
            show({'id':'test/editor','raw':SAMPLE, 'desc':'过期译文','translation':'过期译文','translationRevision':'checked-v5'})
            print('Checking',code,flush=True)
            page.wait_for_function('t=>document.querySelector("#project-text").textContent===t',arg=TARGETS[code])
            page.wait_for_function('t=>document.querySelector("#preview").textContent.includes(t)',arg=TARGETS[code])
            if code == 'zh':
                assert page.locator('#show-source').get_attribute('data-credit') == '本机翻译'
            if code != 'en':
                page.locator('#show-source').click()
                assert page.inner_text('#project-text') == SAMPLE
            page.locator('[data-a=dismiss]').click()
            for width in (320, 900, 1350):
                page.set_viewport_size({'width': width, 'height': 820})
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        assert downloads == ['zh_en','en_ja','en_es'], downloads
        assert not errors, errors
        browser.close()
        print('PASS mixed Chinese stacks, stale data, four UI languages, descriptions, README, offline packs and narrow layouts')


if __name__ == '__main__':
    check()
