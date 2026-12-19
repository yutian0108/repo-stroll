"""Build single-request JS/CSS for the existing embedded reader."""
from pathlib import Path
import json,re,sys
web=Path(__file__).resolve().parent.parent/'web'
sys.path.insert(0,str(web.parent))
from domain_terms import RULES, TERMINOLOGY


def guide_index():
 # Index existing previews locally. The picker never needs to download a
 # README to decide whether to show a candidate.
 names=[]
 for path in sorted((web.parent/'seed'/'readme').glob('*.json')):
  rows=json.loads(path.read_bytes()).get('blocks',[])
  body=' '.join(row[1] for row in rows)
  if len(body)>=360 and re.search(r'\b(?:install\w*|how to|tutorials?|getting started|quick ?start|usage|examples?|documentation|demo|guide|download)\b|安装|教程|示例|文档|快速开始',body,re.I):
   names.append(path.stem.lower())
 return 'const seededGuides=new Set('+json.dumps(names,separators=(',',':'))+')\n;\n'

def join(file,parts,sep):
 data=sep.join((web/part).read_text(encoding='utf-8-sig').strip() for part in parts)
 if file.endswith('.js'):
  # The word popover and the local engine share the same contextual cues.
  glossary=json.dumps([TERMINOLOGY,RULES],ensure_ascii=False,separators=(',',':'))
  data='const [domainTerms,domainRules]='+glossary+';\n'+data
  strings={}
  for row in Path(__file__).with_name('ui.tsv').read_text(encoding='utf8').splitlines():
   zh,en,ja,es=row.split('\t')
   if zh in strings or not all((zh,en,ja,es)):raise ValueError('Bad UI entry: '+zh)
   strings[zh]=[en,ja,es]
  data='const uiStrings='+json.dumps(strings,ensure_ascii=False,separators=(',',':'))+';\n'+data
  guides=json.loads((web/'guides.json').read_bytes())
  tasks=json.loads((web/'tasks.json').read_bytes())
  data='const taskData='+json.dumps(tasks,ensure_ascii=False,separators=(',',':'))+';\n'+data
  data="'use strict'\n;\n"+guide_index()+'const starterGuides='+json.dumps(guides,ensure_ascii=False,separators=(',',':'))+';\n'+data
 (web/file).write_text(data+'\n',encoding='utf8')
join('browse.js',['icons.js','discover.js','stream.js','scroll.js','language.js','locale.js','avatars.js','speed.js','reader.js','phrases.js','walk.js','zones.js','interests.js','guide.js','needs.js','compare.js','app.js'],'\n;\n')
join('site.css',['style.css','study.css','zones.css','interests.css','guide.css','needs.css','locale.css'],'\n')
