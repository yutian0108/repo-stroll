"""Offline UI test for explicit feedback, scoped suggestions and README self-study."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
url=os.getenv('TEST_URL','http://127.0.0.1:43847/')
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge')
 t=b.new_page(viewport={'width':1400,'height':940})
 t.set_default_timeout(6500)
 errors=[];calls=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.route('**/api/search',lambda r:r.abort())
 t.route('**/avatar/**',lambda r:r.abort())
 t.route('**/api/library',lambda r:r.fulfill(json={'history':[],'saved':[],'prefs':{}}))
 def start(r):
  data=r.fetch().json()
  data['library']={'history':[],'saved':[],'prefs':{'motion':False,'keepHistory':True,'english':True}}
  r.fulfill(json=data)
 t.route('**/api/start',start)
 def preview(r):
  r.fulfill(json={'blocks':[['p','Design your own collection of colorful pictures.'],['p','Here is another sentence about reading.'],['p','这里原本就是中文。']]})
 t.route('**/api/preview**',preview)
 def zh(r):
  calls.append(r.request.post_data_json['text'])
  r.fulfill(json={'text':'为自己的彩色图片集做设计。'})
 t.route('**/api/translate',zh)
 t.add_init_script("localStorage.setItem('gg.reader','en')")
 def open_home():
  t.goto(url,wait_until='domcontentloaded')
  t.wait_for_selector('.card')
 def press(action,v=None):
  t.locator('[data-a="'+action+'"]'+('' if v is None else '[data-v="'+v+'"]')).first.click()
 open_home()
 t.evaluate("openProject('penpot/penpot',catalog)")
 t.wait_for_selector('.reveal-line')
 t.wait_for_timeout(400)
 assert not calls,calls
 assert t.locator('.reveal-line').count()==2
 press('reveal-line', '0')
 t.wait_for_selector('.revealed .zh-line:not(.waiting)')
 assert len(calls)==1 and t.locator('.zh-line:visible').count()==1,calls
 press('reveal-line','0')
 assert t.locator('.zh-line:visible').count()==0
 press('reveal-line','0')
 assert len(calls)==1
 press('reader-focus')
 t.locator('.lookup-term[data-v="Design"]').first.click()
 t.wait_for_selector('#lookup .take');press('save-word')
 t.keyboard.press('Escape')
 assert t.is_visible('#review-here')
 t.evaluate("""()=>{updateBook([...words,{key:'extra',term:'extra',source:'someone/other',meaning:'额外的',sentence:'An extra word.'}])}""")
 assert '1' in t.inner_text('#review-here')
 prior=t.evaluate("shown.map(r=>r.id)")
 press('practice-here')
 assert '1 / 1' in t.inner_text('#modal')
 press('answer');press('assess','yes')
 assert '本轮复习完成' in t.inner_text('#modal')
 press('closeModal')
 assert t.evaluate("panel.open&&panel.classList.contains('reading')&&wordIndex.get('design').known&&!wordIndex.get('extra').known")
 assert t.evaluate("shown.map(r=>r.id)")==prior
 press('read-mode','both');press('read-mode','en')
 assert not t.locator('.revealed').count()
 press('reader-focus')
 press('interest','more')
 assert t.evaluate("interests.size===1&&preferenceBonus({id:'creative/design',topics:['design']})>0&&preferenceBonus({id:'tech/db',topics:['database']})===0")
 assert t.evaluate("relatedItems.length>0 && relatedItems.length<=3 && relatedItems.every(x=>x.row.topics.includes(x.tag)&&detail.topics.includes(x.tag))")
 for width in (390,1440):
  t.set_viewport_size({'width':width,'height':920})
  assert t.evaluate("!['#panel','.panelbody','#project-feedback','.related','.read-settings'].some(s=>$(s).scrollWidth>$(s).clientWidth+1)")
 selected=t.get_attribute('.related button','data-v')
 press('related')
 t.wait_for_selector('#panel .trail-bar')
 assert t.evaluate('detail.id')==selected
 t.keyboard.press('q')
 assert t.evaluate("detail.id==='penpot/penpot'")
 press('interest','hide')
 assert t.evaluate("hiddenProject(detail)&&!features.some(hiddenProject)&&!deck.some(hiddenProject)&&!matchingTopic({id:'creative/design',topics:['design']})")
 t.keyboard.press('Escape')
 open_home()
 assert t.evaluate("hiddenProject({id:'PENPOT/PENPOT'})&&!allFor('视觉设计').filter(hiddenProject).some(r=>deck.includes(r))")
 assert t.evaluate("""()=>{
  dealtIDs.clear();plannedDraw=null
  return !remainingPool('').flatMap(b=>b.rows).some(hiddenProject)&&record('penpot/penpot').id==='penpot/penpot'
 }""")
 press('settings');press('feedback-settings');press('undo-interest')
 assert t.evaluate("interests.size===0 && !hiddenProject({id:'penpot/penpot'})")
 t.locator('.feedback-back').click()
 assert t.is_visible('#modal [data-a=feedback-settings]')
 press('closeModal')
 assert not errors,errors
 print('PASS reversible feedback, relevant projects, Q, mobile layout, individual translations and project-only practice')
 b.close()
