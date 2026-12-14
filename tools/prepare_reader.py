"""Prepare the Windows reader from two pinned upstream archives. No credentials."""
from pathlib import Path
import argparse, hashlib, os, subprocess, sys, tempfile, zipfile
import requests

ROOT=Path(__file__).resolve().parents[1]
RUNTIME='https://files.pythonhosted.org/packages/05/05/bb0ea7944121f9d5731958ba7ea882c0ae03c1d54e181dbeaf03b72dc7f1/ctranslate2-4.9.3-cp313-cp313-win_amd64.whl'
MODEL='https://argos-net.com/v1/translate-en_zh-1_9.argosmodel'
PACKAGES=[
 ('runtime',RUNTIME,'09aa8b2d1f910c7653496a4e1ab4b4f7ffa9b882715b3d41497db241b6389e43','ctranslate2/',
  ['_ext.cp313-win_amd64.pyd','ctranslate2.dll','cudnn64_9.dll','libiomp5md.dll']),
 ('model',MODEL,'433e7c4f034d87fbe2353161e05f18646d7999452f801a4e1f0378522b9850ab','translate-en_zh-1_9/',
  ['model/config.json','model/model.bin','model/shared_vocabulary.json','sentencepiece.model','metadata.json','README.md'])
]
def digest(path):
    with path.open('rb') as f:
        return hashlib.file_digest(f,'sha256').hexdigest()
def obtain(dest,url,expected):
    if dest.is_file() and digest(dest)==expected:
        return
    print('Downloading',dest.name,flush=True)
    with tempfile.NamedTemporaryFile(delete=False,dir=dest.parent) as stream:
        path=Path(stream.name)
    try:
        with requests.get(url,stream=True,timeout=(12,90)) as response, path.open('wb') as target:
            response.raise_for_status()
            for chunk in response.iter_content(256*1024):
                target.write(chunk)
        if digest(path)!=expected:
            raise ValueError(f'SHA-256 mismatch for {dest.name}. The downloaded file will not be installed.')
        os.replace(path,dest)
    finally:
        path.unlink(missing_ok=True)
def main():
    if os.name!='nt' or sys.version_info[:2]!=(3,13) or sys.maxsize<=2**32:
        raise SystemExit('Requires 64-bit Python 3.13 for Windows x64.')
    parser=argparse.ArgumentParser(
        description='校验并安装本地翻译引擎与英中模型，建立词典索引，打包前端并试译。')
    parser.add_argument('--cache',type=Path,default=ROOT/'work/downloads',
        help='存放 runtime.zip 和 model.zip 的目录，默认使用 work/downloads。校验通过的文件可离线复用。')
    args=parser.parse_args()
    args.cache.mkdir(exist_ok=True,parents=True)
    for name,url,expected,folder,files in PACKAGES:
        archive=args.cache/(name+'.zip')
        obtain(archive,url,expected)
        with zipfile.ZipFile(archive) as z:
            for filename in files:
                dest=ROOT/'engine'/filename
                dest.parent.mkdir(exist_ok=True,parents=True)
                dest.write_bytes(z.read(folder+filename))
    for script in ['word_index.py','bundle.py']:
        subprocess.run([sys.executable,'-X','utf8',str(ROOT/'tools'/script)],cwd=ROOT,check=True)
    import translate
    result=translate.render('A simple application to manage your photos.')
    if not any('\u4e00'<=c<='\u9fff' for c in result):
        raise RuntimeError('Local translation smoke test failed.')
    print('Ready:',result)
if __name__=='__main__':
    sys.path.insert(0,str(ROOT))
    main()
