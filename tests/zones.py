"""Search-to-area navigation, including dynamic areas and weak matches. No library writes."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os
base=os.getenv('TEST_URL','http://127.0.0.1:43847/')
root=Path('work/zones-dec14')
root.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge')
 t=b.new_page(viewport={'width':1400,'height':930})
 t.set_default_timeout(6500)
 errors=[];queries=[]
 t.on('pageerror',lambda exc:errors.append(exc.stack))
 t.route('**/api/library',lambda r:r.fulfill(json={'history':[],'saved':[],'prefs':{}}))
 t.route('**/api/translate',lambda r:r.fulfill(json={'text':'测试译文'}))
 t.route('**/avatar/**',lambda r:r.abort())
 t.route('**/api/preview**',lambda r:r.fulfill(json={'blocks':[['p','A tool for collaborative drawing and painting.']]}))
 def answer(route):
  body=route.request.post_data_json
  q=body['q'];queries.append(q)
  n=0 if q.startswith('zzempty') else 7 if '陶瓷' in q else 28
  label='ceramic' if '陶瓷' in q else 'digital' if 'digital-art' in q else 'other'
  route.fulfill(json={'items':[{'id':label+'/demo-'+str(i),'raw':'A '+label+' project','desc':'示例','topics':[]} for i in range(n)]})
 t.route('**/api/search',answer)
 def enter(q):
  t.fill('#search',q)
  if t.locator('#suggest .primary-area').count():t.press('#search','ArrowDown')
  t.press('#search','Enter')
 def click(sel):t.locator(sel).first.click()
 try:
  t.goto(base,wait_until='domcontentloaded')
  t.wait_for_selector('.card')
  t.wait_for_timeout(250)
  t.evaluate("stream.resume=Date.now()+60000")
  prior=len(queries)
  for q,expected in [('艺术','艺术创作'),('art','艺术创作'),('Art','艺术创作'),('yishu','艺术创作'),('摄影','摄影影像'),('照片','摄影影像'),('拍照','摄影影像'),('摄影师','摄影影像'),('photograhpy','摄影影像'),('AI','AI 专区'),('ＡＩ','AI 专区'),('大模型','AI 专区'),('人工智能','AI 专区'),('ai绘画','AI 绘画'),('我想看看艺术相关的项目','艺术创作'),('画画','绘画工具'),('英语','阅读学习'),('修图','照片后期')]:
   t.fill('#search',q)
   assert t.locator('#suggest .primary-area').get_attribute('data-v')==expected,q
   if q.lower()=='art':assert not t.locator('#suggest [data-v="AI 专区"]').count()
  assert len(queries)==prior
  for q in ['mail','article','paint','brain','github','topic:art','user/foo','AI-driven/repo','artistic/repo']:
   assert t.evaluate('q=>!findAreas(q).some(r=>r.spec.name==="AI 专区")',q),q
  assert t.evaluate("Array.from(areas.values()).every(s=>s.links.every(v=>areas.has(v)))")
  t.fill('#search','艺术')
  t.screenshot(path=root/'area-search.png')
  t.evaluate("search.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',isComposing:true,bubbles:true}))")
  assert t.evaluate('zone===null')
  t.press('#search','ArrowDown')
  t.press('#search','Enter')
  t.wait_for_selector('.zone-head')
  assert t.locator('.zone-head h1').inner_text()=='艺术创作'
  assert t.evaluate("shown.length>2&&shown.every(r=>r.group==='艺术创作')&&zone.pool.rows.some(r=>r.id==='KDE/krita')")
  assert t.evaluate("!zone.pool.rows.some(r=>['React-Proto/react-proto','BeauNouvelle/SwiftyGuitarChords'].includes(r.id))")
  t.wait_for_timeout(220)
  assert any(q.startswith('topic:digital-art') for q in queries),queries
  t.keyboard.press('r')
  first=t.evaluate('detail.id')
  assert t.evaluate("detail.group==='艺术创作'")
  t.keyboard.press('r');second=t.evaluate('detail.id')
  assert first!=second
  t.keyboard.press('q');assert t.evaluate('detail.id')==first
  t.keyboard.press('r');assert t.evaluate('detail.id')==second
  t.keyboard.press('Escape');t.wait_for_timeout(160)
  t.screenshot(path=root/'area-art.png')
  click('#toolbar [data-v="像素艺术"]')
  assert t.evaluate("field==='像素艺术'&&shown.every(r=>r.group===field)")
  t.fill('#search','摄影')
  assert t.evaluate("areaSuggestions.every(topicFocus('摄影影像','摄影'))")
  enter('摄影')
  assert t.evaluate("field==='摄影影像'&&shown.length&&shown.every(r=>r.group===field)")
  t.keyboard.press('r');assert t.evaluate("detail.group==='摄影影像'")
  t.keyboard.press('Escape');t.wait_for_timeout(180)
  t.fill('#search','ai')
  assert t.evaluate("areaSuggestions.length===3&&areaSuggestions.every(r=>r.group==='AI 专区')")
  enter('ai')
  assert t.evaluate("field==='AI 专区'&&shown.length&&shown.every(r=>r.group===field)")
  t.fill('#search','艺术')
  t.press('#search','ArrowDown');t.press('#search','ArrowDown')
  assert t.evaluate("search.getAttribute('aria-activedescendant')==='suggestion-2'")
  t.press('#search','Enter')
  assert t.evaluate("field==='绘画工具'")
  click('.zone-head [data-a=home]')
  assert t.evaluate("!field&&!zone&&!hero.hidden&&!$('#fields').hidden")
  click('[data-a=nav][data-v=words]')
  enter('摄影')
  assert t.evaluate("inMix()&&field==='摄影影像'")
  t.fill('#search','陶瓷')
  click('#suggest [data-a=keyword]')
  t.wait_for_selector('.card[data-v^="ceramic/"]')
  assert t.evaluate("shown.length===7&&shown.every(r=>r.id.startsWith('ceramic/'))")
  assert not t.evaluate("JSON.stringify(localStorage).includes('陶瓷')")
  t.fill('#search','zzempty')
  click('#suggest [data-a=keyword]')
  t.wait_for_selector('.empty [data-a=refine]')
  click('.empty [data-a=refine]')
  assert t.evaluate("document.activeElement===search&&search.value==='zzempty'")
  t.fill('#search','摄影')
  t.press('#search','Enter')
  t.wait_for_selector('.search-areas')
  assert t.evaluate("page==='search'&&query==='摄影'")
  enter('topic:pixel-art')
  assert t.evaluate("page==='search'&&query==='topic:pixel-art'")
  enter('penpot')
  assert t.evaluate("page==='search'&&query==='penpot'")
  t.fill('#search','KDE/krita')
  click('#suggest [data-a=suggest]')
  assert t.evaluate("detail.id==='KDE/krita'")
  t.keyboard.press('Escape');t.wait_for_timeout(160)
  for w in [1280,1060,900,780,536,535,420,390,360,320]:
   t.set_viewport_size({'width':w,'height':810})
   t.fill('#search','摄影')
   t.wait_for_timeout(80)
   dims=t.evaluate("[document.documentElement.scrollWidth,suggest.getBoundingClientRect().left,suggest.getBoundingClientRect().right,suggest.clientWidth,suggest.scrollWidth]")
   assert dims[0]<=w and dims[1]>=0 and dims[2]<=w and dims[3]>=dims[4],(w,dims)
   if w==390:t.screenshot(path=root/'area-mobile.png')
   click('#suggest [data-a=area]')
   assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
   assert t.evaluate("zone.title==='摄影影像'")
  print('PASS',len(queries),'requests, mobile widths, areas, aliases, IME, Enter, project links, art, photo, AI, R/Q, empty and arbitrary areas')
  assert not errors,errors
 except Exception:
  print('JS',errors,'queries',queries[-5:],'page',t.evaluate('[page,field,zone?.title,shown.length]'))
  t.screenshot(path=root/'area-error.png')
  raise
 finally:b.close()
