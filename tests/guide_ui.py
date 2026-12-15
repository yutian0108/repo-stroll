"""Deterministic Edge checks for v1.1. Use a temporary GUANG_HOME test server."""
import os
from pathlib import Path
from urllib.parse import parse_qs,urlsplit
from playwright.sync_api import sync_playwright

base=os.getenv('TEST_URL','http://127.0.0.1:43847/')
with sync_playwright() as p:
    browser=p.chromium.launch(channel='msedge')
    t=browser.new_page(viewport={'width':1370,'height':900})
    t.set_default_timeout(11000)
    errors=[]
    lookups=[]
    images=[]
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.route('**/api/search',lambda r:r.abort())
    t.route('**/avatar/**',lambda r:r.abort())
    t.route('**/api/library',lambda r:r.fulfill(json={'history':[],'saved':[],'prefs':{}}))
    def start(r):
        data=r.fetch().json()
        data.update(system='windows',cpu='amd64',library={'history':[],'saved':[],'prefs':{'keepHistory':False,'motion':False,'english':True}})
        r.fulfill(json=data)
    t.route('**/api/start',start)
    def get_id(r):
        return parse_qs(urlsplit(r.request.url).query)['id'][0]
    def preview(r):
        shots=[{'src':'https://raw.githubusercontent.com/user/app/main/'+str(i)+'.png','alt':s,'gif':False}
               for i,s in enumerate(['Before','After'])]
        repo=get_id(r)
        guide={'shots':shots if repo=='gyroflow/gyroflow' else []}
        if repo=='gyroflow/gyroflow':
            guide['video']='https://youtu.be/abcd'
        r.fulfill(json={'blocks':[['p','A simple project to explore today.']],'guide':guide})
    def picture(r):
        images.append(r.request.url)
        r.fulfill(path=Path(__file__).resolve().parents[1]/'web/night.png',content_type='image/png')
    def release(r):
        repo=get_id(r)
        lookups.append(repo)
        files=[]
        if repo=='gyroflow/gyroflow':
            for os_name,arch,name in [('windows','arm64','App-ARM64.exe'),('windows','x64','App-x64.exe'),('mac','universal','App.dmg')]:
                files.append(dict(os=os_name,arch=arch,name=name,kind='安装包',url='https://github.com/'+repo+'/releases/download/v1/'+name))
        r.fulfill(json=dict(version='v1',files=files,offline=repo=='localsend/localsend'))
    t.route('**/api/preview**',preview)
    t.route('**/api/releases**',release)
    t.route('**/api/picture**',picture)
    def click(selector):
        t.locator(selector).first.click()
    def open_repo(repo):
        t.evaluate('id=>openProject(id,catalog)',repo)
        t.wait_for_selector('#starter .entry-line')
    def esc():
        t.keyboard.press('Escape')
        t.wait_for_timeout(120)
    def fits():
        return t.evaluate("['#panel .panelbody','#showroom','body'].every(s=>{const n=document.querySelector(s);return n.scrollWidth<=n.clientWidth+2})")
    t.goto(base,wait_until='domcontentloaded')
    t.wait_for_selector('.card')
    click('[data-a=tab][data-v=collection]')
    assert t.locator('.card .difficulty').count()==115
    click('[data-a=entry-filter][data-v=web]')
    assert t.locator('.card').count()==t.locator('.card .difficulty.web').count()>10
    click('.card[data-v="excalidraw/excalidraw"]')
    assert t.locator('#starter .try-site').get_attribute('href')=='https://excalidraw.com/'
    assert not images and not lookups
    esc()
    click('[data-a=entry-filter][data-v=""]')
    open_repo('gyroflow/gyroflow')
    t.wait_for_selector('.cover-picture')
    assert len(images)==1 and not lookups
    assert t.locator('.video-link').get_attribute('href')=='https://youtu.be/abcd'
    click('.cover-picture')
    click('.compare')
    assert t.locator('.picture-stage img').count()==2
    t.keyboard.press('ArrowRight')
    assert t.locator('.picture-stage img').first.get_attribute('alt')=='After'
    t.keyboard.press('r')
    assert t.evaluate('detail.id')=='gyroflow/gyroflow'
    esc()
    assert t.evaluate('panel.open&&!showroom.open')
    click('[data-a=releases]')
    t.wait_for_selector('.artifact')
    assert t.locator('.artifact').count()==1 and 'App-x64.exe' in t.locator('.artifact').inner_text()
    t.select_option('#desktop-cpu','arm64')
    assert 'App-ARM64.exe' in t.locator('.artifact').inner_text()
    t.select_option('#desktop-os','mac')
    assert 'App.dmg' in t.locator('.artifact').inner_text()
    t.select_option('#desktop-os','linux')
    assert t.locator('.no-file').count()==1
    t.set_viewport_size({'width':375,'height':760})
    assert fits()
    esc()
    assert fits()
    open_repo('localsend/localsend')
    count=len(images)
    t.wait_for_timeout(260)
    assert len(images)==count
    click('.site-preview')
    t.wait_for_selector('.picture-stage img')
    assert 'site=1' in images[-1]
    assert fits()
    esc()
    click('[data-a=releases]')
    t.wait_for_selector('.release-header')
    assert '暂时连不上' in t.locator('.artifacts').inner_text()
    assert t.locator('.release-links a').count()==2
    esc()
    t.evaluate("()=>{openProject('gyroflow/gyroflow',catalog);openProject('immich-app/immich',catalog)}")
    t.wait_for_timeout(450)
    assert t.locator('#showcase').is_hidden() and '需要配置' in t.locator('.entry-line').inner_text()
    assert t.locator('.try-site').first.get_attribute('href')=='https://demo.immich.app/'
    assert not errors,errors
    print('PASS guides, gallery, keyboard isolation, lazy site previews, platform choice, offline fallback, fast switching, 375px layout')
    browser.close()
