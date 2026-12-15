"""Build single-request JS/CSS for the existing embedded reader."""
from pathlib import Path
import json,re
web=Path(__file__).resolve().parent.parent/'web'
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

def avatar_index():
 # A source checkout can start with no cached avatars. Only local files may
 # bypass the lazy request queue, so README and dictionary traffic stay fast.
 folder=web.parent/'seed'/'icons'
 catalog=json.loads((web/'catalog.json').read_bytes())
 owners=sorted({row['id'].split('/')[0].lower() for row in catalog})
 names=[name for name in owners if (folder/name).is_file()]
 return 'const seededAvatars=new Set('+json.dumps(names,separators=(',',':'))+')\n;\n'

def join(file,parts,sep):
 data=sep.join((web/part).read_text(encoding='utf-8-sig').strip() for part in parts)
 if file.endswith('.js'):
  guides=json.loads((web/'guides.json').read_bytes())
  tasks=json.loads((web/'tasks.json').read_bytes())
  data='const taskData='+json.dumps(tasks,ensure_ascii=False,separators=(',',':'))+';\n'+data
  data="'use strict'\n;\n"+guide_index()+avatar_index()+'const starterGuides='+json.dumps(guides,ensure_ascii=False,separators=(',',':'))+';\n'+data
 (web/file).write_text(data+'\n',encoding='utf8')
join('browse.js',['icons.js','discover.js','stream.js','scroll.js','language.js','speed.js','reader.js','phrases.js','walk.js','zones.js','interests.js','guide.js','needs.js','compare.js','app.js'],'\n;\n')
join('site.css',['style.css','study.css','zones.css','interests.css','guide.css','needs.css'],'\n')
