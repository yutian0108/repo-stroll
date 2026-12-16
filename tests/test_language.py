"""Identifier protection and transport configuration, without GitHub access."""
from pathlib import Path
import re
import unittest
from unittest.mock import patch

import requests

from network import ReaderAdapter
from technical import protect, recover
from translate import render, _render


class Names(unittest.TestCase):
    def test_project_and_framework_names(self):
        cases = [
            '又一个小商城。 litemall = Spring Boot后端 + Vue管理员前端 + 微信小程序用户前端 + Vue用户移动端',
            '基于springboot cloud构建的一个商城项目，包括前端，后端和H5应用，小程序，作为zscat应用实践的模板项目。',
            'litemall = Spring Boot', 'other-shop = Spring Cloud Alibaba',
            'springboot cloud', 'SpringBoot2.x', 'SpringCloudAlibaba', 'spring-boot',
        ]
        with patch('translate.sentence', side_effect=AssertionError('unexpected model call')):
            for text in cases:
                with self.subTest(text=text):
                    self.assertEqual(render(text), text)
        names = ['litemall', 'Spring Boot', 'Vue', 'springboot cloud']
        masked, values = protect('用litemall和Spring Boot、Vue以及springboot cloud开发', ['litemall'])
        self.assertEqual(list(values.values()), names)
        self.assertEqual(masked, '用{1}和{2}、{3}以及{4}开发')

    def test_identifiers(self):
        names = ['chatgpt2api', 'chat2api', 'grok2api', 'sub2api', 'flow2api',
                 'newapi', 'GPT-4o', 'Qwen2.5', 'OpenAI', 'Node.js', 'WebGL2']
        line = 'Supported tools include ' + ', '.join(names) + '.'
        masked, values = protect(line, [])
        self.assertEqual(list(values.values()), names)
        self.assertIsNone(recover(masked.replace('{2}', ''), values))
        self.assertIsNone(recover(masked + '{1}', values))
        for name in names:
            self.assertEqual(render(name), name)

    def test_emoji(self):
        _render.cache_clear()
        with patch('translate.sentence', return_value='一款绘图工具。') as model:
            self.assertEqual(render('🦭 A drawing tool.'), '🦭 一款绘图工具。')
            model.assert_called_once_with('A drawing tool.')
        _render.cache_clear()

    def test_lost_marker_fallback(self):
        _render.cache_clear()
        with patch('translate.sentence', side_effect=lambda s: '可用' if re.search('[a-z]', s) else s):
            self.assertIn('flow2api', render('Try flow2api today.'))
        _render.cache_clear()

    @unittest.skipUnless((Path(__file__).resolve().parents[1]/'engine/model').exists(), 'requires the local model')
    def test_local_model(self):
        text = '🦭 This project works with chatgpt2api, grok2api, flow2api and newapi.'
        result = render(text)
        self.assertTrue(result.startswith('🦭') and 'QQ' not in result)
        self.assertRegex(result, '[一-鿿]')
        for name in ('chatgpt2api', 'grok2api', 'flow2api', 'newapi'):
            self.assertEqual(result.count(name), 1)
        self.assertIn('QQ', render('QQ is a messaging app.'))


class ConnectionTests(unittest.TestCase):
    def test_default_and_custom_trust(self):
        request = requests.Request('GET', 'https://github.com/').prepare()
        adapter = ReaderAdapter()
        self.addCleanup(adapter.close)
        pool = adapter.get_connection_with_tls_context(request, verify=True)
        adapter.cert_verify(pool, request.url, True, None)
        self.assertEqual(pool.cert_reqs, 'CERT_REQUIRED')
        self.assertEqual(pool.conn_kw['ca_cert_data'], Path(requests.certs.where()).read_text('ascii'))
        path = requests.certs.where()
        other = adapter.get_connection_with_tls_context(request, verify=path)
        adapter.cert_verify(other, request.url, path, None)
        self.assertEqual(other.cert_reqs, 'CERT_REQUIRED')
        self.assertEqual(other.ca_certs, path)
        self.assertNotIn('ca_cert_data', other.conn_kw)
