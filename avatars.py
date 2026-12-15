"""Fast disk hits and coalesced GitHub avatar downloads for local windows."""
from concurrent.futures import ThreadPoolExecutor
from os import scandir
from threading import Lock
from time import monotonic

import requests

from source import avatar, image_type, valid


class AvatarStore:
    def __init__(self, folder, bundled, write, trim):
        self.folder, self.bundled = folder, bundled
        self.write, self.trim = write, trim
        self.workers = ThreadPoolExecutor(max_workers=5, thread_name_prefix='avatars')
        self.lock = Lock()
        self.pending = {}
        self.retry = {}
        self.writes = 0

    def known(self):
        """Hints only. A file can be evicted between startup and display."""
        names = set()
        for directory in (self.folder, self.bundled):
            try:
                with scandir(directory) as entries:
                    names.update(p.name.lower() for p in entries
                                 if valid(p.name + '/x') and p.is_file())
            except OSError:
                pass
        return sorted(names)

    def local(self, owner):
        for directory in (self.folder, self.bundled):
            try:
                with (directory / owner).open('rb') as f:
                    data = f.read(500_001)
                if len(data) <= 500_000 and image_type(data):
                    return data
            except OSError:
                pass
        return None

    def get(self, owner):
        if not valid(owner + '/x'):
            raise ValueError('owner')
        owner = owner.lower()
        cached = self.local(owner)
        if cached:
            return cached
        with self.lock:
            job = self.pending.get(owner)
            if job is None:
                if self.retry.get(owner, 0) > monotonic() or len(self.pending) >= 10:
                    return None
                job = self.pending[owner] = self.workers.submit(self._fetch, owner)
        try:
            return job.result()
        finally:
            with self.lock:
                if self.pending.get(owner) is job:
                    del self.pending[owner]

    def _fetch(self, owner):
        # Another window may have filled the cache since our original lookup.
        cached = self.local(owner)
        if cached:
            return cached
        try:
            data = avatar(owner)
        except (requests.RequestException, ValueError):
            with self.lock:
                now = monotonic()
                self.retry = {k: t for k, t in self.retry.items() if t > now}
                self.retry[owner] = now + 12
            return None
        try:
            self.write(self.folder / owner, data)
            # Scanning the whole cache after every image is expensive on Windows.
            with self.lock:
                self.writes += 1
                due = self.writes % 24 == 1
            if due:
                self.trim()
        except OSError:
            pass  # A read-only cache must not prevent displaying the image.
        return data
