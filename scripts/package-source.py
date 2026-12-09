from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
destination = root / 'public' / 'ETC-STUDY-source.zip'
include = ['src', 'server', 'scripts', 'qa', 'public', '.github']
files = [root / name for name in ['package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts', 'index.html', 'README.md', '.gitignore', 'qa-responsive.html', '.env.example', 'MIGRATION.md']]
for directory in include:
    files.extend(p for p in (root / directory).rglob('*') if p.is_file() and p.name != 'ETC-STUDY-source.zip')
with ZipFile(destination, 'w', ZIP_DEFLATED, compresslevel=9) as bundle:
    for file in sorted(set(files)):
        if file.exists() and 'screenshots' not in file.parts and (not file.name.startswith('.env') or file.name == '.env.example'):
            bundle.write(file, 'ETC-STUDY/' + str(file.relative_to(root)))
print(f'{destination}: {destination.stat().st_size:,} bytes')
