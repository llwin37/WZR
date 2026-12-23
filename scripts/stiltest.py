"""Prüft die WZR-CSL lokal mit den in Zotero enthaltenen Werkzeugen."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import zipfile

from zotero_app import ROOT, find_app, resources


def validate(app, node):
    with tempfile.TemporaryDirectory() as temp:
        for path in (app / 'Contents/Resources').rglob('omni.ja'):
            with zipfile.ZipFile(path) as archive:
                prefix = 'resource/csl-validator-wasm/'
                if prefix + 'rnv.wasm' not in archive.namelist():
                    continue
                for name in ('rnv.wasm', 'rnv.mjs', 'csl-validator.mjs'):
                    (Path(temp) / name).write_bytes(archive.read(prefix + name))
                break
        else:
            raise SystemExit('Zotero-CSL-Validator fehlt')
        # Eine absichtlich ungültige Variante muss einen Fehler auslösen.
        script = """
        import {validateStyle} from './csl-validator.mjs';
        import fs from 'node:fs';
        const style = fs.readFileSync(0,'utf8');
        const result = await validateStyle(style);
        if (result.trim() || process.exitCode) throw Error(result || "Validatorfehler");
        if (!(await validateStyle(style.replace('<citation ', '<citation invalid="x" '))).trim())
          throw Error('Negativkontrolle fehlgeschlagen');
        // RNV signalisiert den absichtlichen Schemafehler auch über den Node-Exitcode.
        if (process.exitCode !== 1) throw Error('Unerwarteter Status der Negativkontrolle');
        process.exitCode = 0;
        console.log('CSL-Schema und Negativkontrolle OK');
        """
        subprocess.run([node, '--input-type=module', '-e', script], cwd=temp,
                       input=(ROOT / 'wzr.csl').read_bytes(), check=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--app', type=Path)
    parser.add_argument('--write', action='store_true', help='Erwartungsprotokolle bewusst neu erzeugen')
    parser.add_argument('--demo', action='store_true', help='Nach erfolgreichem Vergleich lokale Word-Daten erzeugen')
    args = parser.parse_args()
    node = shutil.which('node')
    if not node:
        parser.error('Node.js fehlt')
    app = args.app or find_app()
    validate(app, node)
    cmd = [node, 'tests/stil.mjs'] + (['--write'] if args.write else [])
    if args.demo:
        cmd.append('--demo')
    raise SystemExit(subprocess.run(cmd, input=json.dumps(resources(app)), text=True, cwd=ROOT).returncode)
