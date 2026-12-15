"""Offline avatar cache, fallback, and concurrency regressions."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Event
from unittest import TestCase
from unittest.mock import patch
import requests

from avatars import AvatarStore
from source import avatar

PNG = b'\x89PNG\r\n\x1a\nimage'


class Avatars(TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        folder = Path(temp.name)
        self.local = folder / 'icons'
        self.seed = folder / 'bundled'
        self.local.mkdir()
        self.seed.mkdir()
        self.store = AvatarStore(self.local, self.seed, Path.write_bytes, lambda: None)
        self.addCleanup(self.store.workers.shutdown)

    def test_direct_then_fallback(self):
        with patch('source.get', side_effect=[b'<html>', PNG]) as get:
            self.assertEqual(avatar('test'), PNG)
            self.assertEqual(get.call_args_list[0].args[0], 'https://avatars.githubusercontent.com/test?s=96')
            self.assertEqual(get.call_args_list[1].args[0], 'https://github.com/test.png?size=96')
            self.assertIs(get.call_args_list[0].kwargs['client'], get.call_args_list[1].kwargs['client'])
        with patch('source.get', return_value=PNG) as get:
            self.assertEqual(avatar('test'), PNG)
            self.assertEqual(get.call_count, 1)

    def test_known_and_repair(self):
        (self.seed / 'starter').write_bytes(PNG)
        (self.local / 'broken').write_bytes(b'<html>')
        (self.local / 'ignored.tmp').write_bytes(b'')
        self.assertEqual(self.store.known(), ['broken', 'starter'])
        with patch('avatars.avatar', return_value=PNG) as fetch:
            self.assertEqual(self.store.get('Starter'), PNG)
            self.assertEqual(self.store.get('broken'), PNG)
            self.assertEqual(self.store.get('BROKEN'), PNG)
            fetch.assert_called_once_with('broken')
        self.assertEqual((self.local / 'broken').read_bytes(), PNG)

    def test_unavailable_and_recovery(self):
        with patch('avatars.avatar', side_effect=[requests.Timeout(), PNG]) as fetch:
            self.assertIsNone(self.store.get('broken'))
            self.assertIsNone(self.store.get('Broken'))
            self.assertFalse((self.local / 'broken').exists())
            self.store.retry['broken'] = 0
            self.assertEqual(self.store.get('broken'), PNG)
            self.assertEqual(fetch.call_count, 2)

    def test_parallel_and_shared(self):
        slow, release = Event(), Event()
        (self.local / 'cached').write_bytes(PNG)
        def download(owner):
            if owner == 'slow':
                slow.set()
                self.assertTrue(release.wait(5))
            return PNG
        with patch('avatars.avatar', side_effect=download) as fetch, ThreadPoolExecutor(6) as pool:
            waiting = [pool.submit(self.store.get, name) for name in ['slow','Slow','SLOW','slow']]
            try:
                self.assertTrue(slow.wait(2))
                self.assertEqual(pool.submit(self.store.get, 'cached').result(2), PNG)
                self.assertEqual(pool.submit(self.store.get, 'fast').result(2), PNG)
            finally:
                release.set()
            self.assertEqual([job.result() for job in waiting], [PNG] * 4)
            self.assertCountEqual([call.args[0] for call in fetch.call_args_list], ['slow','fast'])

    def test_bad_name_and_read_only(self):
        with patch('avatars.avatar', return_value=PNG) as fetch:
            with self.assertRaises(ValueError):
                self.store.get('../name')
            self.store.write = lambda p, data: p.with_name('folder').joinpath('missing').write_bytes(data)
            self.assertEqual(self.store.get('safe'), PNG)
            fetch.assert_called_once_with('safe')
