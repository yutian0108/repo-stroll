"""Offline tests for the v1.1 entry points, metadata and release parsing."""
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

import requests
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))

from guide import image_url, public_url
from pictures import picture
from readmes import get_preview, markdown_preview
from releases import artifact, fetch_latest
import releases
from source import preview


class GuideTests(unittest.TestCase):
    def test_catalog(self):
        items=json.loads((ROOT/'web/catalog.json').read_bytes())
        guides=json.loads((ROOT/'web/guides.json').read_bytes())
        self.assertEqual(set(guides),{r['id'].lower() for r in items})
        for item in guides.values():
            self.assertIn(item['level'],['web','install','config','code','pro'])
            if item['level']=='web':
                self.assertTrue(item['demo'])
            for field in ('demo','download'):
                if field in item:
                    self.assertTrue(public_url(item[field]))

    def test_readme(self):
        data=markdown_preview(b"""
# Picture editor
This project runs in your browser.

![build badge](https://img.shields.io/foo.png)
![app logo](logo.png)
![after](./demo/app.gif)
<img width="16" src="tiny.png">
[Home](https://studio.org/)
[Live demo](https://studio.org/play)
[Video](https://youtu.be/demo)
[Demo](https://example.org/path)

~~~
docker compose up
~~~
""",'user/project')
        g=data['guide']
        self.assertEqual(len(g['shots']),1)
        self.assertTrue(g['shots'][0]['gif'])
        self.assertEqual(g['shots'][0]['src'],'https://raw.githubusercontent.com/user/project/HEAD/demo/app.gif')
        self.assertEqual(g['level'],'config')
        self.assertEqual(g['demo'],'https://studio.org/play')
        self.assertEqual(g['video'],'https://youtu.be/demo')
        self.assertTrue(data['blocks'])

    def test_html(self):
        g=preview(b"""<article class="markdown-body"><p>Desktop photo browser</p>
        <a href="https://myapp.org/">Website</a>
        <table><tr><td><img src="https://github.com/org/app/blob/main/demo/shot.png?raw=true"></td></tr></table>
        <a href="https://docs.myapp.org/usage">Demo</a></article>""",'org/app')['guide']
        self.assertEqual(g['shots'][0]['src'],'https://raw.githubusercontent.com/org/app/main/demo/shot.png')
        self.assertNotIn('demo',g)

    def test_image_limits(self):
        for value in ['//domain.org/shot.png','data:text/html,hi','https://other.org/t.jpg','bad.svg']:
            self.assertFalse(image_url('org/app',value))
        with self.assertRaises(ValueError):
            picture('org/app',0,False,lambda _: {'guide':{'shots':[{'src':'https://other.org/a.png'}]}},None,None)
        for value in ['javascript:alert(1)','https://localhost/','http://foo.org','https://example.com/','https://127.0.0.1/','https://foo:pass@studio.org/']:
            self.assertFalse(public_url(value))

    def test_old_cache(self):
        old={'at':9999999999,'blocks':[['p','Previously cached text']]}
        new=dict(old,guide={'shots':[]})
        saved=[]
        with patch('readmes.fetch_preview',return_value=new):
            row=get_preview('old/project',lambda _:old,lambda p,data:saved.append(data),True)
        self.assertEqual(row,new)
        self.assertEqual(saved,[new])


class ReleaseTests(unittest.TestCase):
    prefix='https://github.com/org/app/releases/download/v2/'
    def test_artifacts(self):
        for name,platform,cpu,kind in [
            ('PowerToysUserSetup-0.8-x64.exe','windows','x64','安装包'),
            ('LocalSend-windows-arm-64.zip','windows','arm64','压缩包'),
            ('LocalSend-linux-x86-64.AppImage','linux','x64','便携版'),
            ('Gyroflow-windows64.zip','windows','x64','压缩包'),
            ('Whatever-Universal.dmg','mac','universal','磁盘映像'),
            ('CoolApp-darwin-arm64.zip','mac','arm64','压缩包'),
            ('something.msi','windows','unknown','安装包'),
            ('Win-Portable-x86.exe','windows','x86','便携版')]:
            got=artifact('Org/App',self.prefix+name)
            self.assertEqual((got['os'],got['arch'],got['kind']),(platform,cpu,kind))

    def test_ignored(self):
        for name in ['source.zip','source-windows.zip','project.zip','debug-windows.zip','ab.exe.asc','LocalSend-CLI-x64.exe','install.apk','win-armv7.zip','macos-symbols.zip','app.exe.sha256','project.tar.gz']:
            self.assertIsNone(artifact('org/app',self.prefix+name))
        self.assertIsNone(artifact('org/other',self.prefix+'App.msi'))

    def test_fallback(self):
        res=requests.Response()
        res.status_code=403
        fetch=[requests.HTTPError(response=res),'https://github.com/org/app/releases/tag/v2',
               b'<a href="/org/app/releases/download/v2/Setup-x64.exe">File</a><a href="/org/app/archive/v2.zip">Source</a>']
        with patch.object(releases,'_RETRY',0),patch.object(releases,'_fetch',side_effect=fetch):
            data=fetch_latest('org/app')
        self.assertEqual(data['version'],'v2')
        self.assertEqual([f['name'] for f in data['files']],['Setup-x64.exe'])

    def test_api(self):
        for pre in (True,False):
            res=dict(tag_name='v1',prerelease=pre,assets=[{'browser_download_url':self.prefix+'Install-x64.msi'}])
            with patch.object(releases,'_RETRY',0),patch.object(releases,'_fetch',return_value=json.dumps(res)):
                self.assertEqual(len(fetch_latest('org/app')['files']),0 if pre else 1)


if __name__=='__main__':
    unittest.main()
