"""Deterministic stress, pagination, de-duplication and outage recovery for live discovery."""
from playwright.sync_api import sync_playwright
import os
base=os.getenv('TEST_URL','http://127.0.0.1:43847/')
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge',headless=True)
 t=b.new_page(viewport={'width':1330,'height':880})
 errors=[];requests=[];reads=[]
 t.on('pageerror',lambda err:errors.append(err.stack))
 t.set_default_timeout(9000)
 # Isolate all writes from the installed profile, even when pointing at the live app.
 t.route('**/api/library',lambda r:r.fulfill(json={'history':[],'saved':[],'prefs':{}}))
 t.route('**/api/translate',lambda r:r.fulfill(json={'text':'中文示例'}))
 t.route('**/avatar/**',lambda r:r.fulfill(status=404))
 def preview(r):
  reads.append(r.request.url)
  r.fulfill(json={'blocks':[['p','This is an open source design project.']]})
 t.route('**/api/preview**',preview)
 def feed(route):
  requests.append(route.request.post_data_json)
  n=len(requests)
  if n==1:
   route.fulfill(status=503,json={'error':'limit'});return
  if n==2:
   route.fulfill(status=503,json={'error':'network'});return
  rows=[{'id':f'example-{n}/work-{i}','raw':'A simple music project','desc':'A simple music project','topics':[]} for i in range(27)]
  rows.extend([dict(rows[0],id=rows[0]['id'].upper()),dict(rows[0],id='sample/bot',raw='Your GPT agent'),dict(rows[0],id='Penpot/Penpot')])
  route.fulfill(json={'items':rows})
 t.route('**/api/search',feed)
 try:
  t.goto(base,wait_until='domcontentloaded')
  t.wait_for_selector('.card')
  t.wait_for_timeout(500)
  assert t.evaluate("stream.error==='limit' && stream.resume-Date.now()>55000")
  t.keyboard.press('r');first=t.evaluate("detail.id")
  t.keyboard.press('r')
  second=t.evaluate("detail.id")
  assert second!=first
  drawn=t.evaluate("dealtIDs.size")
  t.keyboard.press('q');assert t.evaluate("detail.id")==first
  t.keyboard.press('r');assert t.evaluate("detail.id")==second
  assert t.evaluate("dealtIDs.size")==drawn, 'Returning to an item must not consume a new draw'
  t.keyboard.press('q');assert t.evaluate("detail.id")==first
  t.keyboard.press('Escape');t.wait_for_timeout(100)
  def force():
   t.evaluate("""async()=>{clearTimeout(stream.timer);stream.resume=0;localStorage.removeItem('gg.nextSearch');await fillBuffer()}""")
  force()
  assert t.evaluate("stream.error==='offline' && stream.resume>Date.now()")
  t.evaluate("localStorage.removeItem('gg.nextSearch');window.dispatchEvent(new Event('online'))")
  t.wait_for_timeout(400)
  assert t.evaluate("!stream.error && stream.added===27")
  before=t.evaluate("shown.map(r=>r.id)")
  t.evaluate("window.scrollTo(0,document.body.scrollHeight)")
  t.wait_for_timeout(500)
  after=t.evaluate("shown.map(r=>r.id)")
  assert len(after)>len(before) and before==after[:len(before)] and len(set(after))==len(after)
  print('scroll',len(before),'to',len(after),'overlap 0, recovery OK')
  t.evaluate("window.scrollTo(0,0)")
  t.click('[data-a=reshuffle]')
  assert t.evaluate("shown.filter(r=>r.online).length")>0
  assert not set(t.evaluate("shown.map(r=>r.id)")).intersection(after)
  t.click('[data-a=field][data-v="视觉设计"]')
  t.evaluate('''()=>{ openProject(shown.at(-1).id);step(1) }''')
  assert t.evaluate("followingList && detail.id===shown[18].id")
  t.keyboard.press('Escape');t.wait_for_timeout(200)
  # Drain the design feed, making a fresh request each time. Other groups are untouched.
  for i in range(18):
   t.evaluate('''()=>{for(let i=0;i<5;i++)appendCards()}''')
   force()
  assert t.evaluate("shown.length>400 && new Set(shown.map(r=>L(r.id))).size===shown.length && shown.every(r=>r.group==='视觉设计')")
  assert any(r['page']==2 for r in requests),requests
  print('design feed',t.evaluate("shown.length"),'active buffer',t.evaluate("extraByField[field].rows.length"),'page 2 OK')
  t.evaluate("window.scrollTo(0,0)")
  t.click('[data-a=field][data-v=""]')
  # Exhaust the combined pool repeatedly. Simulate elapsed cooldown entirely inside this mock.
  for i in range(75):
   t.evaluate('''()=>{let r;while((r=nextDraw(''))){if(dealtIDs.has(L(r.id)))throw Error('repeat');appendTrail(r)}writeTrail()}''')
   force()
  n=t.evaluate("dealtIDs.size")
  assert n>2000 and t.evaluate("trail.items.length===750&&trail.archives>0")
  t.reload(wait_until='domcontentloaded');t.wait_for_selector('.card')
  assert t.evaluate("dealtIDs.size")==n
  assert t.evaluate("remainingPool('').every(b=>b.rows.every(r=>!dealtIDs.has(L(r.id))))")
  print(n,'unique R, archived IDs restored, no repeats')
  assert not errors,errors
  print('PASS')
 except Exception:
  print('JS errors',errors,'state',t.evaluate("[stream.error,stream.added,field,shown.length]"))
  t.screenshot(path='work/stream-error.png');raise
 finally:b.close()
