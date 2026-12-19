"""Domain vocabulary and meaning-preserving fallback, independent of the model."""
import unittest
from unittest.mock import patch

from technical import protect
from languages import convert
from translate import _render, render
from translation_quality import checked


class DomainReading(unittest.TestCase):
    def setUp(self):
        _render.cache_clear()
        self.addCleanup(_render.cache_clear)

    def test_context_is_local_to_each_occurrence(self):
        for source, meanings in [
            ('A public library uses a Python library.', ['图书馆', 'Python', '程序库']),
            ('This game port uses TCP port 8080.', ['移植版', 'TCP', '端口', '8080']),
            ('A font with ligatures and weights.', ['连字', '字重']),
            ('The MQTT broker stores messages.', ['MQTT', '消息代理服务器']),
            ('Body metrics and weight.', ['身体指标', '体重']),
        ]:
            with self.subTest(source=source):
                self.assertEqual(list(protect(source, [])[1].values()), meanings)

    def test_no_domain_without_a_clue(self):
        for text in ['A broker sold a house.', 'Chocolate cookies and milk.',
                     'A ship in port.', 'The weight of the characters.',
                     'Musical notes.', 'A fork in the road.', 'A wooden wheel.',
                     'The composer writes music.', 'Balance a ball.']:
            with self.subTest(text=text):
                self.assertEqual(protect(text, [])[0], text)

    def test_months_do_not_create_spurious_number_changes(self):
        sample='Updated in April 2023 for Python 3.11.'
        _, values=protect(sample, [])
        self.assertEqual(list(values.values()), ['2023 年四月', 'Python', '3.11'])
        self.assertIn('April 2023', protect(sample, ['April 2023'])[1].values())
        self.assertNotIn('2023 年四月', protect(sample, [], translate_terms=False)[1].values())
        self.assertNotIn('2023 年四月', protect('On 15 April 2023', [])[1].values())
        self.assertIsNone(checked('Released in {1}.', '2025 年发布。', {'{1}':'2023 年四月'}))

    def test_technical_phrases(self):
        examples = {
            'Use Fira Code ligatures.': '使用 Fira Code 的连字功能。',
            'A Python library for double-entry bookkeeping.': '用于复式记账的 Python 程序库。',
            'This game port uses TCP port 8080.': '此游戏移植版使用 TCP 端口 8080。',
            'The server listens on port 9000.': '服务器监听端口 9000。',
            'You need to own SuperGame to use ReloadedGame.': '使用 ReloadedGame 前，你必须拥有 SuperGame。',
            'You need to own the game for OpenMW to play Morrowind.': '要通过 OpenMW 游玩 Morrowind，你必须拥有原版游戏。',
            'To contribute, please read our contributing guide.': '参与贡献前，请先阅读我们的贡献指南。',
            'WinGet (Windows) - winget install PixelDesk': '在 Windows 上使用 WinGet 安装：winget install PixelDesk',
            'macOS and Linux: Type npm start into your command line application.':
                '在 macOS 和 Linux 上，请在命令行中输入 npm start。',
            'Free and open source since 2017 · No account · No tracking · Works offline':
                '自 2017 年起就一直是免费开源的 · 无需账号 · 不跟踪用户 · 支持离线使用',
        }
        with patch('translate.sentence', side_effect=AssertionError('unexpected inference')):
            for src, expected in examples.items():
                with self.subTest(src=src):
                    self.assertEqual(render(src), expected)

    def test_literals_override_context_in_all_languages(self):
        source = 'Use Fira Code ligatures in Qt Quick and Organic Maps.'
        for translate in (True, False):
            _, values = protect(source, ['ligatures'], translate_terms=translate)
            self.assertEqual(list(values.values()), ['Fira Code','ligatures','Qt Quick','Organic Maps'])
        self.assertNotIn('连字', protect(source, [], translate_terms=False)[1].values())
        self.assertIn('Trillium Notes', protect('Trilium Notes (sometimes misspelled "Trillium Notes")', [])[1].values())
        self.assertEqual(render('one | two | three', ['one | two | three']), 'one | two | three')

    def test_optional_packs_do_not_translate_literal_occurrences(self):
        source='Use Fira Code ligatures with Qt Quick.'
        with patch('languages.infer', return_value='Utiliza las {2} de {1} con {3}.'):
            self.assertEqual(convert(source, [], None, 'en', 'es'), 'Usa las ligaduras de Fira Code con Qt Quick.')
            self.assertEqual(convert(source, ['ligatures'], None, 'en', 'es'), 'Utiliza las ligatures de Fira Code con Qt Quick.')
        self.assertEqual(convert('Double-entry bookkeeping', [], None, 'en', 'ja'), '複式簿記')

    def test_negative_idioms_do_not_mask_other_restrictions(self):
        self.assertIsNotNone(checked('A no-frills editor.', '简洁实用的编辑器。', {}))
        self.assertIsNone(checked('A no-frills editor. Do not upload.', '简洁实用的编辑器。', {}))
        self.assertIsNone(checked('If you do not have a key, do not proceed.', '如果没有密钥，请继续。', {}))
        self.assertIsNone(checked('May not always be current.', '总是最新的。', {}))
        self.assertIsNone(checked('A useful tool.', '一款⁇工具。', {}))
