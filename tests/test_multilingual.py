"""Offline regression checks for model routing, names and optional downloads."""
from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib
import unittest
from unittest.mock import patch, MagicMock

import languages


class LocalLanguages(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.home = Path(tmp.name)
        self.addCleanup(languages.progress.clear)

    def test_routes(self):
        languages_ready = set(languages.PACKS) | {'en_zh'}
        for source in languages.LANGUAGES:
            for target in languages.LANGUAGES:
                steps = languages.route(source, target)
                self.assertEqual(bool(steps), source != target)
                self.assertTrue(set(steps).issubset(languages_ready))
        self.assertEqual(languages.route('ja','es'), ['ja_en','en_es'])
        with self.assertRaises(ValueError):
            languages.route('en','../../zh')
        with self.assertRaises(ValueError):
            languages.install(self.home, '../test')

    def test_no_chinese_glossary_in_foreign_model(self):
        line = 'A component library for Spring Boot and Vue.'
        with patch.object(languages, 'infer', return_value='Una biblioteca para {1} y {2}.') as run:
            result = languages.convert(line, [], None, 'en')
            self.assertEqual(run.call_args.args[0], 'A component library for {1} and {2}.')
            self.assertEqual(result, 'Una biblioteca para Spring Boot y Vue.')

    def test_mixed_stack(self):
        line = '又一个小商城。 litemall = Spring Boot后端 + Vue管理员前端 + 微信小程序用户前端 + Vue用户移动端'
        with patch.object(languages, 'model', return_value=None), patch.object(languages, 'infer', side_effect=AssertionError):
            for language in ('en','ja','es'):
                out = languages.translate(self.home,line,['litemall'],'zh',language)
                self.assertIn('litemall = Spring Boot',out)
                self.assertIn('WeChat',out)
                self.assertEqual(out.count('Vue'),2)
                self.assertNotIn('用户',out)

    def test_fallback_and_numeric_checks(self):
        text = 'Try Spring Boot today.'
        with patch.object(languages, 'infer', side_effect=['Error','Prueba','hoy.']):
            self.assertEqual(languages.convert(text,[],None,'en'), 'Prueba Spring Boot hoy.')
        with patch.object(languages, 'infer', return_value='Prueba 45 veces.'):
            self.assertEqual(languages.convert(text,[],None,'en'), text)
        self.assertEqual(languages.translate(self.home,'Installation',[],'en','ja'),'インストール')

    def test_download_and_checksum(self):
        data = b'example model data'
        pair = 'en_ja'
        meta = ('1_1',len(data),hashlib.sha256(data).hexdigest())
        client = MagicMock()
        response = client.get.return_value.__enter__.return_value
        with patch.dict(languages.PACKS, {pair:meta}), patch.object(languages.network,'session') as session:
            session.return_value.__enter__.return_value = client
            response.status_code = 200
            response.iter_content.return_value = [b'X'*len(data)]
            languages.download(self.home,pair)
            dest = languages.package(self.home,pair)
            self.assertFalse(dest.exists())
            self.assertEqual(languages.status(self.home)[pair]['state'], 'error')
            dest.with_suffix('.part').write_bytes(data[:3])
            response.status_code = 206
            response.headers = {'Content-Range':'bytes 3-17/18'}
            response.iter_content.return_value = [data[3:]]
            languages.download(self.home,pair)
            self.assertEqual(client.get.call_args.kwargs['headers'],{'Range':'bytes=3-'})
            self.assertEqual(dest.read_bytes(), data)
            self.assertEqual(languages.status(self.home)[pair]['state'], 'ready')
            self.assertFalse(dest.with_suffix('.part').exists())
