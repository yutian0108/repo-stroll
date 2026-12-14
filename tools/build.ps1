$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
$python = (Resolve-Path 'work\venv\Scripts\python.exe').Path
$iconPath = (Resolve-Path -LiteralPath 'tools\stroll.ico').Path
& $python tools/word_index.py
if ($LASTEXITCODE -ne 0) { throw 'Dictionary index failed' }
& $python tools/bundle.py
if ($LASTEXITCODE -ne 0) { throw 'Web bundle failed' }
& $python -m PyInstaller --log-level WARN --name '逛逛GitHub' --windowed --onedir --noupx --icon $iconPath --distpath 'work\built' --workpath 'work\build' --specpath 'work' --add-data '../web;web' --add-data '../seed;seed' --add-data '../engine;engine' --add-data 'venv/Lib/site-packages/sentencepiece.libs;sentencepiece.libs' app.py
if ($LASTEXITCODE -ne 0) { throw 'PyInstaller failed' }
