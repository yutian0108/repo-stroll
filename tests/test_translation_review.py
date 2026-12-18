"""Regression checks for README instructions and translations that change meaning."""
import unittest
from unittest.mock import patch

from languages import convert
from technical import protect
from translate import render, _render
from translation_quality import checked, multilingual_safe


class ReadingQuality(unittest.TestCase):
    def setUp(self):
        _render.cache_clear()
        self.addCleanup(_render.cache_clear)

    def test_common_instructions_without_inference(self):
        pairs = {
            'Self-hosted by using a Docker image': '使用 Docker 镜像即可自行部署',
            'This project is deprecated. Please use the new version instead.': '本项目已弃用。请改用新版本。',
            'Please note that this is not an official client.': '这并非官方客户端。',
            'It works offline without an internet connection.': '无需联网即可使用。',
            'Free for personal use only. Commercial use is prohibited.': '仅限个人使用时免费。禁止用于商业用途。',
            'We do not accept external pull requests.': '我们不接受外部提交的合并请求。',
            'This package requires Python 3.10 or later.': '需要 Python 3.10 或更高版本。',
            'Only use Ruby 3.2 or higher.': '请仅使用 Ruby 3.2 或更高版本。',
            'Requires Node.js 18 or higher and npm 9 or newer.': '需要 Node.js 18 或更高版本以及 npm 9 或更高版本。',
            'It supports Windows 10 but not Windows 7.': '支持 Windows 10，不支持 Windows 7。',
            'Do NOT use this version in production.': '请勿在生产环境中使用此版本。',
            'Do NOT run this as root.': '请勿以 root 身份运行。',
            'Save up to 50% of disk space.': '最多可节省 50% 的磁盘空间。',
            'Deploy with one click.': '一键部署。',
        }
        with patch('translate.sentence', side_effect=AssertionError('unexpected inference')):
            for raw, expected in pairs.items():
                with self.subTest(raw=raw):
                    self.assertEqual(render(raw),expected)

    def test_names_and_commands(self):
        phrase = 'darktable is not a free Adobe® Lightroom® replacement.'
        self.assertEqual(render(phrase), 'darktable 并非 Adobe® Lightroom® 的免费替代品。')
        commands = 'Running: gradlew desktop:run Building: gradlew desktop:dist Sprite Packing: gradlew tools:pack'
        self.assertEqual(render(commands),'运行：gradlew desktop:run，构建：gradlew desktop:dist，打包精灵图：gradlew tools:pack')
        for name in ('@user-name','@scope/package','DaVinci Resolve','Sonic Pi','Claude Code','Docker Compose'):
            with self.subTest(name=name):
                self.assertEqual(protect('See '+name+'.',[]),('See {1}.',{'{1}':name}))
        self.assertEqual(protect('Do NOT edit NOT.', ['NOT'])[1],{'{1}':'NOT','{2}':'NOT'})
        self.assertEqual(protect('Do NOT edit it.', [])[1],{})

    def test_version_direction_and_platform_scope(self):
        labels = {'{1}':'Python','{2}':'3.11'}
        source = 'Requires {1} {2} or later.'
        for bad in ['需要 {1} {2} 或稍后。','需要 {1} {2} 或更低版本。','需要 {1} {2}。']:
            self.assertIsNone(checked(source,bad,labels))
        self.assertEqual(checked(source,'需要 {1} {2} 或更高版本。',labels),'需要 Python 3.11 或更高版本。')
        platforms={'{1}':'Linux','{2}':'Windows'}
        self.assertIsNone(checked('Supports {1}, but not {2}.','不支持 {1}，但支持 {2}。',platforms))
        self.assertIsNone(checked('Only supports {1} and {2}.','支持 {1} 和 {2}。',platforms))
        self.assertIsNone(checked('Supports {1} and {2}.','不支持 {1} 和 {2}。',platforms))
        self.assertIsNone(checked('Commercial use is prohibited.','可商用。',{}))

    def test_pivot_rejects_lost_warnings(self):
        for pair, source, unsafe in [
            ('zh_en','禁止上传原图','Upload the original image.'),
            ('es_en','No subas tus fotos.','Upload your photos.'),
            ('ja_en','商用利用は禁止です。','Commercial use is allowed.'),
            ('en_es','Not supported on {1}.','Compatible con {1}.'),
            ('en_ja','For personal use only.','個人利用です。'),
            ('en_es','Copy {1} to {2}.','Copia {2} a {1}.'),
            ('en_ja','Works on {1}.','実行可能。'),
            ('en_es','Free version.','Versión gratuita de 10 días.')
        ]:
            with self.subTest(pair=pair,source=source):
                self.assertFalse(multilingual_safe(source,unsafe,*pair.split('_')))
        self.assertTrue(multilingual_safe('Do not upload.','No subas archivos.','en','es'))
        self.assertTrue(multilingual_safe('For personal use only.','個人利用のみ。','en','ja'))

    def test_spaces_inside_inline_code_survive(self):
        literal = 'echo "a  b"'
        with patch('languages.infer',return_value='Ejecuta {1}.'):
            self.assertEqual(convert('Run '+literal+'.',[literal],None,'en','es'),'Ejecuta '+literal+'.')
        with patch('languages.infer',return_value='Sube tu foto.'):
            self.assertEqual(convert('Do not upload your photo.',[],None,'en','es'),'Do not upload your photo.')
