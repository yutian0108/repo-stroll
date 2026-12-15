"""Reuse the default requests CA bundle as PEM data on Windows."""
from functools import lru_cache
from pathlib import Path
import requests


@lru_cache(maxsize=1)
def _pem():
    try:
        return Path(requests.certs.where()).read_text(encoding='ascii')
    except (OSError, UnicodeError):
        return None


class ReaderAdapter(requests.adapters.HTTPAdapter):
    # On Windows, repeatedly parsing a PEM *file* for concurrent connections
    # dominates cold loads. urllib3 can load exactly the same roots from memory.
    # Keep requests' verification mode, client certificates and CA overrides.
    def build_connection_pool_key_attributes(self, request, verify, cert=None):
        host, options = super().build_connection_pool_key_attributes(request, verify, cert)
        if verify is True and host['scheme'] == 'https' and _pem():
            options['ca_cert_data'] = _pem()
        return host, options

    def cert_verify(self, conn, url, verify, cert):
        super().cert_verify(conn, url, verify, cert)
        if (verify is True and conn.cert_reqs == 'CERT_REQUIRED'
                and getattr(conn, 'conn_kw', {}).get('ca_cert_data')
                and conn.ca_certs == requests.certs.where()):
            conn.ca_certs = None  # The pool already supplies this bundle as ca_cert_data.


def session():
    client = requests.Session()
    client.mount('https://', ReaderAdapter())
    return client
