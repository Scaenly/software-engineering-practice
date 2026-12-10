"""Package only reviewed public static files. No repository/report/declaration upload."""
from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parents[1]
site = root / 'site'
files = [site / p for p in ('index.html', 'styles.css', 'app.js')]
for folder in ('assets', 'lang'):
    files.extend(sorted(p for p in (site / folder).rglob('*') if p.is_file()))
manifest = []
with zipfile.ZipFile(root / 'deploy/site-upload.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for path in files:
        data = path.read_bytes()
        name = path.relative_to(site).as_posix()
        if path.suffix not in ('.html', '.css', '.js', '.json', '.svg', '.webp'):
            raise ValueError(f'Unexpected public file: {name}')
        archive.writestr(name, data)
        manifest.append({'path': name, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()})
(root / 'deploy/manifest.json').write_text(json.dumps(manifest, indent=2) + '\n', encoding='utf-8')
print(f'Packaged {len(files)} public files; {sum(row["bytes"] for row in manifest)} bytes uncompressed.')
print('No deployment performed. Extract the archive and upload its contents into htdocs.')
