"""Build an indexed reader dictionary from the redistributable ECDICT shards."""
from pathlib import Path
import gzip,json,sqlite3,tempfile,os
from contextlib import closing
root=Path(__file__).resolve().parents[1]
def build():
    parts=sorted((root/'web').glob('lex-?.gz'))
    if len(parts)!=26:raise ValueError('Dictionary shards missing')
    with tempfile.TemporaryDirectory(dir=root/'seed') as tmp:
        path=Path(tmp)/'words.db'
        with closing(sqlite3.connect(path)) as db:
            db.execute('CREATE TABLE lex (word TEXT PRIMARY KEY, entry TEXT NOT NULL) WITHOUT ROWID')
            for part in parts:
                rows=json.loads(gzip.decompress(part.read_bytes()))
                db.executemany('INSERT INTO lex VALUES (?,?)',
                  ((k,json.dumps(v,ensure_ascii=False,separators=(',',':'))) for k,v in sorted(rows.items())))
            db.commit()
            print('Indexed',db.execute('SELECT count(*) FROM lex').fetchone()[0],'words')
            if db.execute('PRAGMA quick_check').fetchone()[0]!='ok':raise ValueError('dictionary integrity')
        os.replace(path,root/'seed'/'words.db')
if __name__=='__main__':build()
