"""Regression checks for README translation, independent of network access."""
from pathlib import Path
import unittest
from unittest.mock import patch

from technical import protect
from translate import _render, render
from translation_quality import checked


class OutputChecks(unittest.TestCase):
    def setUp(self):
        _render.cache_clear()
        self.addCleanup(_render.cache_clear)

    def test_keep_exact_facts(self):
        source = 'Supports {1} at {2} with {3}.'
        values = {'{1}':'4K','{2}':'60 fps','{3}':'flow2api'}
        self.assertEqual(checked(source,'使用 {3} 以 {2} 支持 {1}。',values),
                         '使用 flow2api 以 60 fps 支持 4K。')
        for invalid in ['支持 {1}。', '支持 {1} 和 {2} 和 {2} 和 {3}',
                        '支持 {1}，{2}，{3} 和 {4}。', '支持 {1} 和 {2} 及 {3}（2026 年）。',
                        'QQ 支持 {1}、{2}、{3}', '支持 {1}，{2}，{3}。原始内容存档于今天']:
            with self.subTest(candidate=invalid):
                self.assertIsNone(checked(source,invalid,values))

    def test_no_added_details_or_dropped_negations(self):
        for src,zh in [('Read the guide.','指南来自 GitHub。'),
                       ('Do not share photos.','请分享照片。'),
                       ('Never upload files.','上传文件。'),
                       ('It works without a login.','登录后即可使用。'),
                       ('The limit is 42.','上限为 43。'),
                       ('Create layers.','创建图层创建图层创建图层'),
                       ('Run the app.','运行该应用。⭐')]:
            self.assertIsNone(checked(src,zh,{}))
        self.assertEqual(checked('No login required.','无需登录。',{}),'无需登录。')

    def test_retry_and_retain_source(self):
        with patch('translate.sentence',side_effect=['QQ 管理照片。','管理照片。']) as model:
            self.assertEqual(render('Manage photographs.'),'管理照片。')
            self.assertEqual(model.call_count,2)
        text='Sort your photos.'
        with patch('translate.sentence',side_effect=['可排序 5 张照片。','照片按 2023-10-15 排序。']) as model:
            self.assertEqual(render(text),text)
            self.assertEqual(model.call_count,2)

    def test_fragment_retry_never_invents_a_name(self):
        with patch('translate.sentence',side_effect=['试用 QQ。','试用']):
            self.assertIn('demo2api',render('Try demo2api.'))
        with patch('translate.sentence',side_effect=['试用 QQ。','新增 500 个']):
            self.assertEqual(render('Try photo2api.'),'Try photo2api.')

    def test_keep_only_failed_sentence(self):
        with patch('translate.sentence',return_value='原始内容存档于 1998 年。'):
            self.assertEqual(render('Unexpected phrase. Works offline.'),'Unexpected phrase. 支持离线使用。')
            self.assertEqual(render('Check this repository. No account required.'),'Check this repository. 无需账号。')

    def test_whole_literals(self):
        cases = ['30 fps','1,280','>= 3.11','v2.0.0-beta.3','0.05%','64 MiB','60 Hz',
                 '1280 × 720','4:3','3.10+','3.12.0','8 GB','100 ms','-2.7','2.5×',
                 'C++17','C#','F#','.NET 8','Ctrl+Shift+P','--dry-run','GitHub Pages',
                 'Tailwind CSS','API_KEY','.env','./bin/tool','@scope/module','⭐','🧑‍💻',
                 'https://example.org/a?q=3&lang=en','name@example.org','\x60npm run dev\x60']
        for value in cases:
            with self.subTest(value=value):
                masked,values=protect('Keep '+value+'.',[])
                self.assertEqual(list(values.values()),[value])
                self.assertEqual(masked,'Keep {1}.')

    def test_help_phrases_with_different_values(self):
        cases = [
            ('Requires Ruby 3.2 or newer.','需要 Ruby 3.2 或更高版本。'),
            ('Press Ctrl+K to open the command palette.','按 Ctrl+K 打开命令面板。'),
            ('Install using pip install pillow.','使用 pip install pillow 安装。'),
            ('Built with Vue, Redis and PostgreSQL.','使用 Vue、Redis 和 PostgreSQL 开发。'),
            ('Sign in with your GitLab account.','使用 GitLab 账号登录。'),
            ('Run \x60pnpm test\x60 from the project root.','在项目根目录中运行 \x60pnpm test\x60。'),
            ('Works offline. No account required.','支持离线使用。无需账号。'),
            ('The project works with chat2api and sub2api.','支持 chat2api 和 sub2api。'),
            ('Use the --debug flag to show debug messages.','使用 --debug 参数显示调试信息。'),
            ('Installation · Blog · User guide','安装 · 博客 · 使用指南'),
        ]
        with patch('translate.sentence',side_effect=AssertionError('unexpected model call')):
            for source,expected in cases:
                with self.subTest(source=source):
                    self.assertEqual(render(source),expected)

    @unittest.skipUnless((Path(__file__).resolve().parents[1]/'engine/model').exists(),'requires local model')
    def test_real_model(self):
        for text,terms in [
            ('Click the ⭐ at the top of the page.', ['⭐']),
            ('Export up to 16 images at 1280×720, with 80% quality.', ['16','1280×720','80%']),
            ('Record 4K video at 60 fps.', ['4K','60 fps']),
            ('Find a match in less than 120 ms.', ['120 ms']),
            ('Use fast2api or flow2api with Python 3.10+.', ['fast2api','flow2api','Python','3.10+']),
            ('This package does not require an account.', ['不|无|免']),
        ]:
            with self.subTest(text=text):
                zh=render(text)
                self.assertRegex(zh,'[一-鿿]')
                self.assertNotIn('QQ',zh)
                for term in terms:
                    if '|' in term:self.assertRegex(zh,term)
                    else:self.assertIn(term,zh)
