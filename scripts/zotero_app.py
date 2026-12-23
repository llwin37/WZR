"""Liest nur das Programmpaket. Übergibt die benötigten Ressourcen im Speicher an Node."""
import hashlib
import json
from pathlib import Path
import plistlib
import zipfile

ROOT = Path(__file__).resolve().parents[1]


def find_app():
    for folder in (Path('/Applications'), Path.home() / 'Applications'):
        for app in sorted(folder.glob('Zotero*.app')):
            if (app / 'Contents/Info.plist').is_file():
                return app
    raise SystemExit('Zotero.app mit --app angeben')


def resources(app):
    base = app / 'Contents'
    info = plistlib.loads((base / 'Info.plist').read_bytes())
    version = info['CFBundleShortVersionString']
    for path in sorted((base / 'Resources').rglob('omni.ja')):
        with zipfile.ZipFile(path) as archive:
            names = archive.namelist()
            if 'translators/CSL JSON.js' not in names:
                continue
            def read(suffix):
                hits = [n for n in names if n.endswith(suffix)]
                if len(hits) != 1:
                    raise ValueError((suffix, hits))
                return archive.read(hits[0]).decode('utf-8')
            # resource://zotero/schema/... im Client, keine Connector-Testkopie
            schema_path = 'resource/schema/global/schema.json'
            schema = archive.read(schema_path)
            variants = {n: json.loads(archive.read(n))['version']
                        for n in names if n.endswith('/global/schema.json')}
            xpcom = ['utilities/' + name for name in
                     ['xregexp-all', 'utilities', 'schema', 'date', 'utilities_item']]
            xpcom += ['citeproc', 'cite', 'utilities_internal']
            files = {f: read('/xpcom/' + f + '.js') for f in xpcom}
            files['translator'] = read('translators/CSL JSON.js')
            files['formats'] = archive.read('resource/schema/dateFormats.json').decode()
            for locale in ['de-DE', 'en-US']:
                files[locale] = read('/locale/csl/locales-' + locale + '.xml')
            print(f"Zotero {version}, {path.relative_to(app)}, {variants}", flush=True)
            return dict(version=version, schema=json.loads(schema), files=files,
                        sha256=hashlib.sha256(schema).hexdigest())
    raise SystemExit('Kein Zotero-Archiv gefunden')
