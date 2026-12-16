"""Search keyboard defaults and failure states with no live requests."""
import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch(channel='msedge')
    t=browser.new_page(viewport={'width':1350,'height':840})
    t.set_default_timeout(8000)
    calls=[];errors=[]
    t.on('pageerror',lambda e:errors.append(str(e)))
    t.route('**/api/library',lambda r:r.fulfill(json={'at':123}))
    t.route('**/api/translate',lambda r:r.fulfill(json={'text':'测试译文'}))
    t.route('**/api/preview**',lambda r:r.fulfill(json={'blocks':[]}))
    t.route('**/avatar/**',lambda r:r.abort())
    mode='web'
    def answer(route):
        body=route.request.post_data_json
        if not body.get('manual'):
            return route.fulfill(json={'items':[]})
        calls.append(body)
        if mode in ('network','limit'):
            return route.fulfill(status=503,json={'error':mode})
        result=[{'id':'remote/item'+str(body['page']),'raw':'搜索到的线上项目'}]
        route.fulfill(json={'items':[] if mode=='empty' else result,'more':mode!='empty' and body['page']==1,'provider':'web'})
    t.route('**/api/search',answer)
    t.goto(os.getenv('TEST_URL','http://127.0.0.1:43847/'),wait_until='domcontentloaded')
    t.wait_for_selector('.card')
    def enter(query):
        n=len(calls)
        t.fill('#search',query)
        assert t.locator('#suggest button').first.get_attribute('data-a')=='search'
        assert t.locator('#suggest .find kbd').inner_text()=='Enter'
        assert len(calls)==n
        t.press('#search','Enter')
        t.wait_for_selector('#cards .loading',state='hidden')
        assert len(calls)==n+1 and calls[-1]['q']==query
        assert t.evaluate("page==='search'&&!results.local")
    for q in ('前端','摄影','设计','AI','画流程图','excalidraw/excalidraw'):
        enter(q)
        assert t.evaluate("shown.length===1 && shown[0].id==='remote/item1'")
    t.locator('[data-a=more]').click()
    t.wait_for_selector('.card[data-v="remote/item2"]')
    assert calls[-1]['provider']=='web' and calls[-1]['page']==2
    for mode in ('network','limit','empty'):
        enter('excalidraw')
        assert t.locator('#cards .card').count()==0
        t.locator('[data-a=local-search]').click()
        assert t.evaluate('results.local && shown.length>0')
    mode='web'
    enter('前端')
    assert not errors,errors
    print('PASS GitHub Enter, manual local fallback, pagination, no matches, offline and rate limits')
    browser.close()
