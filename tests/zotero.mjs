// Isolierte Testobjekte. Programmcode kommt aus der lokalen Installation.
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';

export const {schema, version, files, sha256} = JSON.parse(fs.readFileSync(0, 'utf8'));
export const types = Object.fromEntries(schema.itemTypes.map(t => [t.itemType, t]));
const fields = new Set(schema.itemTypes.flatMap(t => t.fields.flatMap(f => [f.field, f.baseField])));
const copy = value => JSON.parse(JSON.stringify(value));
const context = vm.createContext({console});
function run(file, code = files[file]) {
  return vm.runInContext(code, context, {filename: file + '.js'});
}
function fragment(file, start, end) {
  const i = files[file].indexOf(start);
  const j = files[file].indexOf(end, i);
  assert(i >= 0 && j > i, 'Quellstruktur prüfen: ' + file);
  return files[file].slice(i, j);
}

// Symbolische IDs statt interner Datenbankschlüssel, Basisfelder aus dem aktiven Schema.
class Item {
  constructor(input) {
    this.data = input;
    this.itemTypeID = input.itemType;
    this.id = 42;
    this.libraryID = 1;
  }
  toJSON() { return copy(this.data); }
  getField(key) { return this.data[key] || ''; }
}
const Z = context.Zotero = {
  locale: 'de-DE', debug() {}, Item, Cite: {},
  URI: {getItemURI: item => item.data.uri},
  Prefs: {get(key) { assert.equal(key, 'export.citePaperJournalArticleURL'); return false; }},
  ItemTypes: {getID: t => types[t] && t, getName: t => t},
  CreatorTypes: {
    getName: x => x,
    getPrimaryIDForType: t => types[t].creatorTypes.find(c => c.primary)?.creatorType
  },
  ItemFields: {
    getID: f => fields.has(f) && f, getName: f => f,
    getFieldIDFromTypeAndBase: (t,b) => types[t].fields.find(f => f.baseField === b)?.field
  }
};
for (const name of ['xregexp-all','utilities','schema','date','utilities_item']) run('utilities/' + name);
Z.Schema.init(schema);
Z.Date.init(files.formats);
Z.Utilities.Internal = run('internal', '({' + fragment('utilities_internal',
  'itemToExportFormat: function', '\n  },\n') + '\n}})');
run('system', fragment('cite', 'Zotero.Cite.System = function', 'Zotero.Cite.Locale ='));
const system = new Z.Cite.System({});
context.Z = Z;
context.ZU = Z.Utilities.Item;
run('translator', fragment('translator','function doExport()', '/** BEGIN TEST CASES'));
export function exported(data) {
  let pending = copy(data), result;
  Z.nextItem = () => { const item = pending; pending = null; return item; };
  Z.write = output => { result = JSON.parse(output)[0]; };
  context.doExport();
  return result;
}
export const integration = data => copy(system.retrieveItem(new Item(data)));

run('citeproc');
export const processor = context.CSL.PROCESSOR_VERSION;
// Unabhängige Messungen an kleinen CSL-Fragmenten, kein installierbarer WZR-Stil.
export function probe(items, layout, {bib = '', sort = '', options = '', format = 'html'} = {}) {
  const xml = `<style xmlns="http://purl.org/net/xbiblio/csl" version="1.0" class="note" default-locale="de-DE">
    <info><title>Messung</title><id>urn:example:probe</id><updated>2026-12-18T00:00:00Z</updated></info>
    <locale xml:lang="de"><terms><term name="et-al">et al</term></terms></locale>
    <citation ${options}><layout delimiter="; ">${layout}</layout></citation>
    ${bib ? '<bibliography>' + sort + '<layout>' + bib + '</layout></bibliography>' : ''}
    </style>`;
  return render(items, xml, format);
}

export function render(items, xml, format = "html") {
  const engine = new context.CSL.Engine({
    retrieveLocale: lang => files[lang] || false,
    retrieveItem: id => copy(items[id])
  }, xml);
  engine.setOutputFormat(format);
  let index = 0;
  return {
    engine,
    cite(...ids) {
      const citationItems = ids.map(x => typeof x === 'string' ? {id:x} : x);
      const changes = engine.appendCitationCluster({citationItems, properties:{noteIndex:++index}});
      return changes.find(([i]) => i === index - 1)[1];
    },
    bibliography() { return copy(engine.makeBibliography()[1]); },
    data(id) { return copy(engine.retrieveItem(id)); }
  };
}
