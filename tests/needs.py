"""Offline checks for task matching, search fallbacks and the compact comparison."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,time
base=os.getenv('TEST_URL','http://127.0.0.1:43857/')
with sync_playwright() as p:
 b=p.chromium.launch(channel='msedge')
 t=b.new_page(viewport={'width':1400,'height':922})
 t.set_default_timeout(8500)
 errors=[];calls=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.route('**/api/library',lambda r:r.fulfill(json={'history':[],'saved':[],'prefs':{}}))
 def init(r):
  data=r.fetch().json()
  data['library']={'history':[],'saved':[],'prefs':{'motion':False,'keepHistory':False}}
  r.fulfill(json=data)
 t.route('**/api/start',init)
 t.route('**/api/translate',lambda r:r.fulfill(json={'text':'示例项目简介'}))
 t.route('**/api/preview**',lambda r:r.fulfill(json={'blocks':[['p','A tool for making a nice diagram.']],'guide':{'shots':[]}}))
 def enter(q):
  t.fill('#search',q)
  t.press('#search','ArrowDown')
  t.press('#search','Enter')
 def click(sel):t.locator(sel).first.click()
 def boot():
  t.goto(base,wait_until='domcontentloaded')
  t.wait_for_selector('.card')
  t.evaluate("stream.resume=Date.now()+60000")

 t.route('**/avatar/**',lambda r:r.abort())
 def answer(r):
  q=r.request.post_data_json['q']
  calls.append(q)
  if q.startswith('topic:video-editing'):
   r.fulfill(json={'items':[
    {'id':'Studio/editor','raw':'Simple timeline video editor','topics':['video-editing']},
    {'id':'studio/EDITOR','raw':'Duplicate project','topics':['video-editing']},
    {'id':'other/clock','raw':'An unrelated clock','topics':['clock']}]})
  elif q.startswith('topic:budgeting'):
   r.abort()
  else:r.fulfill(json={'items':[]})
 t.route('**/api/search',answer)
 def ids():return t.evaluate('shown.map(r=>r.id)')
 def fits():
  return t.evaluate("document.documentElement.scrollWidth<=innerWidth && ['#comparison','#suggest'].every(q=>{const n=document.querySelector(q);return n.scrollWidth<=n.clientWidth+2})")
 try:
  boot()
  assert t.evaluate("tasks.length===48 && tasks.every(task=>task.ids.every(id=>fullList().some(r=>L(r.id)===id)))")
  t.wait_for_timeout(200)
  before=len(calls)
  for text,task,first in [
   ('我想找个不用装软件就能画流程图的工具','画流程图','jgraph/drawio'),
   ('我想找个类似 Notion 的笔记软件','做笔记','toeverything/AFFiNE'),
   ('不想写代码，帮我记录每天的开支','记账预算','actualbudget/actual'),
   ('把手机照片传到电脑','跨设备传文件','localsend/localsend'),
   ('把这段会议录音转成文字','语音转文字','openai/whisper'),
   ('想把一张照片的体积压缩一下','压缩图片','GoogleChromeLabs/squoosh'),
   ('合并几个 PDF','处理 PDF','alam00000/bentopdf'),
   ('我想在浏览器里修图','照片调色','viliusle/miniPaint'),
   ('有类似 Photoshop 的软件吗','照片调色','viliusle/miniPaint'),
   ('新手想剪视频','视频剪辑','OpenShot/openshot-qt'),
   ('open source alternative to Figma','设计界面','penpot/penpot')]:
   t.fill('#search',text)
   assert t.locator('#suggest .primary-area .title').inner_text()==task,text
   assert t.evaluate('areaSuggestions[0]?.id')==first,(text,t.evaluate('areaSuggestions?.map(x=>x.id)'))
  assert len(calls)==before
  for text in ['topic:flowchart','jgraph/drawio','user:openai','penpot','vscode','photoshop','录音/剪辑','试试 <button>']:
   t.fill('#search',text)
   assert t.locator('#suggest [data-a=need]').count()==0,text
  enter('不用安装，在线画流程图')
  t.wait_for_selector('.try-first')
  assert ids()[0]=='jgraph/drawio'
  assert 'BeauNouvelle/SwiftyGuitarChords' not in ids()
  assert not t.evaluate("needMatch({id:'demo/chords',raw:'A chord diagram generator'},zone.need)")
  assert t.evaluate("!!needMatch({id:'demo/draw',raw:'Browser-based flowchart editor'},zone.need)")
  assert t.locator('#toolbar').is_hidden() and not t.locator('dialog[open]').count()
  assert t.locator('.try-first a.need-go').get_attribute('href')=='https://app.diagrams.net/'
  assert t.locator('.try-first .need-go').count()==1
  assert t.evaluate('shown.every(r=>!!needGuide(r).demo)')
  assert any(q.startswith('topic:flowchart ') for q in calls),calls
  assert not any('不用安装' in q for q in calls)
  assert not t.evaluate("JSON.stringify(localStorage).includes('不用安装')")
  click('[data-a=compare-view]')
  assert t.locator('.compared-item').count()==3
  assert 'draw.io' in t.locator('.compare-name').first.inner_text()
  click('.compare-swap')
  assert 'mermaid' in t.locator('.compare-name').first.inner_text().lower()
  t.keyboard.press('r')
  assert not t.evaluate('panel.open')
  t.keyboard.press('Escape')
  assert not t.evaluate('comparison.open')
  click('[data-a=need-options]')
  click('[data-a=need-filter][data-v=easy]')
  assert len(ids())==3
  click('[data-a=need-filter][data-v=desktop]')
  t.wait_for_selector('.empty [data-a=need-filter]')
  click('.empty [data-a=need-filter]')
  assert ids()[0]=='jgraph/drawio'
  t.keyboard.press('r')
  first=t.evaluate('detail.id')
  assert first in ids()
  t.keyboard.press('r')
  assert t.evaluate('detail.id')!=first
  t.keyboard.press('q')
  assert t.evaluate('detail.id')==first
  t.keyboard.press('Escape')
  enter('我要剪视频')
  t.wait_for_selector('.card[data-v="Studio/editor"]')
  assert len([s for s in ids() if s.lower()=='studio/editor'])==1 and 'other/clock' not in ids()
  assert ids()[0]=='KDE/kdenlive'
  assert t.locator('.try-first .need-go').get_attribute('href')=='https://kdenlive.org/download/'
  enter('我想每天记账')
  assert 'actualbudget/actual' in ids()
  enter('不要 AI 的语音转文字')
  assert 'openai/whisper' not in ids()
  for width in (1150,768,420,375,320):
   t.set_viewport_size({'width':width,'height':810})
   t.fill('#search','想找一个 Notion 的替代品')
   assert fits(),width
   t.press('#search','ArrowDown')
   t.press('#search','Enter')
   assert fits() and t.locator('#toolbar').is_hidden()
   click('[data-a=compare-view]')
   assert fits(),width
   t.keyboard.press('Escape')
  t.fill('#search','画流程图')
  t.press('#search','Enter')
  assert t.evaluate("page==='search'&&query==='画流程图'")
  assert not errors,errors
  print('PASS 48 task mappings, plain speech, existing searches, no keystroke queries, scoped R/Q, filters, online merge, offline results, one-click comparison, 320px to desktop')
 except Exception:
  print('Errors',errors[:3],'calls',calls[-5:],'shown',ids()[:6])
  raise
 finally:b.close()
