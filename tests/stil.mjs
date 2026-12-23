import fs from 'node:fs';
import assert from 'node:assert/strict';
import {render, integration, version, processor} from './zotero.mjs';
import {sonderfaelle, gegenproben} from './sonderfaelle.mjs';
import {cases} from './faelle.mjs';
import {beispiele} from './regeln.mjs';

const xml = fs.readFileSync('wzr.csl','utf8');
const items = Object.fromEntries(Object.entries(cases).map(([id,c])=>[id,{...integration(c.input),id}]));
const run = (format='html')=>render(items,xml,format);
const at = (id,locator,label='page')=>({id,locator,label});
const bib = r=>r.bibliography().map(row=>row.trim().replace(/^<div class="csl-entry">|<\/div>$/g,''));
beispiele(xml, bib);
const write = process.argv.includes('--write');
const paragraph = (id,n='8')=>at(id,n,'paragraph');
const tests = [];
function check(key,actual,expected,known=expected) {
  assert.deepEqual(actual,known,key);
  const show=x=>'\u0060'+(Array.isArray(x)?x.join(' / '):x)+'\u0060';
  tests.push('| '+[key,show(expected),show(actual),expected===known?'OK':'Abweichung'].join(' | ')+' |');
}
const single=(...args)=>run().cite(...args);
const changed=(id,change)=>render({bad:{...integration({...cases[id].input,...change}),id:'bad'}},xml).cite('bad');

check('T01 Z vor A',single('Z','A'),'<i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025); <i>Ahorn</i>, Der Datentest (2025)');
const journal=run();
check('T02 ZK Seite 8',journal.cite(at('ZK','8')),'<i>Test</i>, Wer schützt Daten? ZK 2025, 8 (8)','<i>Test</i>, Wer schützt Daten?, ZK 2025, 8 (8)');
check('T03 sofort Seite 10',journal.cite(at('ZK','10')),'<i>Test</i>, ZK 2025, 8 (10)');
const chapters=run();
const ka='<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1';
check('T04 A–B–A–B',['KA','KB','KA','KB'].map(id=>chapters.cite(id)),[
  ka,'<i>Zinn</i>, B, in <i>Blau</i> (Hrsg), Sammeltest (2025) 11',
  '<i>Zinn</i> in <i>Blau</i> 1','<i>Zinn</i> in <i>Blau</i> 11']);
const comments=run();
const w1='<i>Blau</i> (Hrsg), Testrecht (2025)', w2='<i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026)';
check('T05 Stufe 3', ['K4','K8','K9','K2','K4'].map(id=>comments.cite(at(id,'Rz 2'))),
  ['<i>Test</i> in '+w1+' Art 4 Rz 2','<i>Test</i> in '+w1+' Art 8 Rz 2','<i>Rot</i> in '+w1+' Art 9 Rz 2',
   '<i>Test</i> in '+w2+' Art 4 Rz 2','<i>Test</i> in <i>Blau</i>, TR Art 4 Rz 2']);
check('T05 LV vor Schlussprüfung',bib(comments),[w1,w2],[w1,w1,w1,w2]);
check('T06 Absatz 8',single(paragraph('AT')),'OGH 1 Ob 1/20a, Rz 8, SZ 2020/1');
check('T07 T1, T3',single(at('RIS','T1, T3')),'RIS-Justiz RS0000001 [T1, T3]');
const norm=run();
check('T08 erstes und weiteres Zitat',[1,2].map(()=>norm.cite(at('TG','§ 3'))),['§ 3 Testgesetz (TG), BGBl I 2020/1 idStF','§ 3 TG idStF']);
check('T09 Material',single(at('COM','7')),'COM(2020) 1 final 7');
const web=run();
check('T10 beide Nennungen',[1,2].map(()=>web.cite('Web')),Array(2).fill('example.org/test (abgefragt 01.01.2026)'));
web.cite('WebK');
check('T11 Web kurz',web.cite(paragraph('WebK','3')),'<i>Test</i>, Datenschutz, example.org Rz 3');
check('T12 Ton',single('Ton'),'[FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025)');
// T13: Vorherige Zitate im selben Prozessor entfernen und neue Reihenfolge mitteilen.
const refresh=run().engine;
function cluster(n){
  return {citationID:'test'+n,citationItems:[at('A',String(n))],properties:{noteIndex:n}};
}
for(const n of [1,2,3]) refresh.appendCitationCluster(cluster(n));
const update=refresh.processCitationCluster(cluster(2),[],[['test3',3]])[1];
check('T13 nach Entfernen im Prozessor',update.find(([i])=>i===0)[1],'<i>Ahorn</i>, Der Datentest (2025) 2');
check('T13 dritte Nennung',refresh.processCitationCluster(cluster(3),[['test2',2]],[])[1].at(-1)[1],'<i>Ahorn</i>, Datentest 3');
const mixed=run();
mixed.cite('KA','Kette','Glosse','TG');
check('T14 LV',bib(mixed),['<i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8',ka]);
check('1.2 verschiedene Titel',single('N1','N2','N3'),'<i>Anna Gleich</i>, Titel N1 (2025); <i>B. Gleich</i>, Titel N2 (2025); <i>Anton Gleich</i>, Titel N3 (2025)');
check('2.3 Nummer',single('Nummer'),'<i>Test</i>, Wer schützt Daten? ZK 2025/47','<i>Test</i>, Wer schützt Daten?, ZK 2025/47');
check('2.6 FN',journal.cite(at('ZK','32','note')),'<i>Test</i>, ZK 2025, 8 (FN 32)');
check('2.6 mehrere Seiten',journal.cite(at('ZK','8 f, 12 ff')),'<i>Test</i>, ZK 2025, 8 (8 f, 12 ff)');
check('3.6 Rn frei',single(at('A','Rn 3.58 FN 32')),'<i>Ahorn</i>, Der Datentest (2025) Rn 3.58 FN 32');
check('4.3 gegliedert',single(paragraph('Par','42')),'<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 Rz 42');
check('5.12 Online',single(at('ON','Rz 12')),'<i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 4 Rz 12 (Stand 10/2018, example.org)');
check('6.3 ohne Stelle',single('AT'),'OGH 1 Ob 1/20a, SZ 2020/1');
check('6.14 Seite mit f',single(at('DE','12 f')),'BGH I ZR 1/20, BGHZ 99, 7 (12 f)');
check('8.12 Rn als Abschnitt',single(at('DE','Rn 8','section')),'BGH I ZR 1/20, Rn 8, BGHZ 99, 7');
check('7.1 kein Fallname',single(paragraph('EU')),'EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8');
check('7.8 Pflichtfelder',changed('EU',{court:'',docketNumber:''}),'[FEHLER – Gericht fehlt] [FEHLER – Geschäftszahl fehlt], ECLI:EU:C:2020:1');
check('8.11 freie Stelle',single(at('Manuell','Rn 5')),'TestGH, <i>Fall</i> [2020], Rn 5');
check('13.2 fehlende URL',changed('Web',{url:''}),'[FEHLER – URL fehlt] (abgefragt 01.01.2026)');
check('13.2 fehlende Abfrage',changed('Web',{accessDate:''}),'example.org/test ([FEHLER – Abfragedatum fehlt])');
check('15.5 ohne Metadaten',changed('Ton',{title:'',creators:[],date:''}),'[FEHLER – Dokumenttyp prüfen]');
check('1.6 Präfix und Suffix',single({...at('A','8'),prefix:'Vgl ',suffix:' mwN'}),'Vgl <i>Ahorn</i>, Der Datentest (2025) 8 mwN');

const rows=[];
for(const [id,{bib:include}] of Object.entries(cases)){
  const r=run(), item=r.data(id);
  let input=id;
  if(item.type==='legal_case' && !item.status) input=item.source?at(id,'T1, T3'):
    ['DE','EFTA','INT','Manuell'].includes(id)?at(id,'Rn 8','section'):paragraph(id);
  if(item.type==='legislation') input=at(id,id==='TG'?'§ 3':'Art 2');
  if(item.type==='report') input=at(id,'7');
  if(item.type==='document' && id!=='Fremd') input=at(id,'Rz 2');
  if(['book','article','thesis','manuscript','article-journal','chapter'].includes(item.type))
    input=['Par','Kap'].includes(id)?paragraph(id):at(id,id==='KB'?'12':'8');
  if(['WebK','Blog','Zeitung','Anonym'].includes(id)) input=paragraph(id,'3');
  const first=r.cite(input), immediate=r.cite(input);
  if(item.source==='RIS-Justiz') assert.equal(first,'RIS-Justiz RS0000001 [T1, T3]');
  if(item.status==='anhängig') assert.equal(input,id);
  const entries=bib(r);
  assert.equal(entries.length,Number(include),id+' LV');
  r.cite(id==='TG'?'AT':'TG');
  const later=r.cite(input);
  assert.equal(immediate,later,id+' Sofortwiederholung');
  for(const s of [first,immediate,...entries]){
    assert(s.trim() && !/CSL STYLE ERROR|STAMMTEXT|Suchtext|undefined|Ebd|\.$/.test(s),id+' '+s);
  }
  rows.push('| '+[id, input.locator?input.label+' '+input.locator:'–',first,immediate,entries[0]||'–'].join(' | ')+' |');
}
const rtf=run('rtf');
assert.equal(rtf.cite('AT'),'OGH 1 Ob 1/20a, SZ 2020/1');
assert.match(rtf.cite('Z'),/\\super 2\\nosupersub/);
assert.match(rtf.cite('ON'),/\\super 1\.10\\nosupersub/);
assert(rtf.cite('Kette').includes('{\\i{}Test/Blau}'));
const excluded=run('rtf');
excluded.cite('TG','AT','COM','Web','Ton');
assert.deepEqual(excluded.bibliography(),[]);

// Jeder Untereintrag ist ein eigenes Feld. Verbindungstext gehört zur Fußnote.
const plan=[
  [[at('Z','42'),at('Glosse','10')]],
  [[at('Z','43')]],
  [[paragraph('Kette')]],
  [[at('TG','§ 3')], ' iVm ', [at('VO','Art 2')]],
  [[at('TG','§ 4')], '; dazu ', [at('COM','7')]],
  [[paragraph('WebK','3')]],
  [[paragraph('WebK','4')], '; siehe auch ', ['Web']],
  [['Ton']]
];
function documentData(plan){
  const demo=run();
  let field=0;
  const notes=plan.map((parts,i)=>parts.map(part=>{
    if(typeof part==='string') return part;
    const citationItems=part.map(c=>typeof c==='string'?{id:c}:c);
    const number=++field;
    const citationID='wzrTest'+number;
    const result=demo.engine.appendCitationCluster({citationID,citationItems:structuredClone(citationItems),properties:{noteIndex:i+1}});
    const html=result.find(([j])=>j===number-1)[1];
    return {html,citationID,citationItems:citationItems.map(c=>{
      const n=Object.keys(items).indexOf(c.id)+1;
      const id=80000+n;
      return {...c,id,uris:['http://zotero.org/users/local/WZRTESTX/items/WZRT'+String(n).padStart(4,'A').replaceAll('0','Z').replaceAll('1','Y')],
        itemData:{...items[c.id],id}};
    })};
  }));
  return {notes,field,bibliography:bib(demo),version,style:xml.match(/<id>(.*?)<\/id>/)[1]};
}
const {notes,field,bibliography}=documentData(plan);
assert.equal(bibliography.length,3);
assert.match(bibliography[0],/Apfel/);
assert.match(bibliography[1],/Fragen zum Datenschutz/);
assert.match(bibliography[2],/Zinn/);
const output=[
  '# WZR 1.0 – Prüfung des vollständigen Stils','',
  `[wzr.csl](../wzr.csl) mit Zotero ${version}, citeproc-js ${processor}, de-DE. Die automatisierten Proben verwenden synthetische Eingaben und die Programmmodule aus dem lokalen App-Archiv. Die [Zitierregeln](../WZR.md) beschreiben die endgültige Form.`,
  '','## Gemischtes Dokument','',
  ...notes.map((parts,i)=>(i+1)+'. '+parts.map(p=>p.html||p).join('')),
  '','### Literaturverzeichnis','',...bibliography.flatMap(s=>[s,'']),
  '## Abnahmefälle und Einzelprüfungen','',
  'Abweichungen sind ausdrücklich gegen den bekannten Istwert geprüft. T13 prüft hier die Neuberechnung im Prozessor. Die Aktualisierung eines Word-Dokuments ist eine eigene Prüfung.',
  '','| Fall | Soll | Ist | Ergebnis |','|---|---|---|---|',...tests,
  '','## Ausgabe der [Testeinträge](../tests/faelle.mjs)','',
  'Jeder Eintrag beginnt in einem frischen Prozessor. Die unmittelbare Wiederholung und das spätere Zitat nach einem fremden Nachweis müssen übereinstimmen. Der Test prüft Einschluss bzw Ausschluss gesondert. Die Tabelle dokumentiert den gemessenen Stand für künftige Vergleiche. Weitere RTF-Proben prüfen Auflage, Version, Glossatoren und ein leeres Verzeichnis.',
  '','| ID | Stelle | Erstzitat | Sofort und später | Literaturverzeichnis |','|---|---|---|---|---|',...rows,''
].join('\n');
const path='docs/Stilpruefung.md';
if(!write) assert(fs.readFileSync(path,'utf8')===output,'Stilprotokoll abweichend');
console.log(`${rows.length} Einträge, ${tests.length} Einzelprüfungen, ${tests.filter(t=>t.endsWith('Abweichung |')).length} bekannte Abweichungen. ${notes.length} Fußnoten mit ${field} Feldern und ${bibliography.length} LV-Einträgen.`);
const extraRows=sonderfaelle(xml,items,bib,at);
const missing=gegenproben(xml,items,bib);
const special=documentData([
  [['N1','N2','N3']], [[at('N1','2'),at('N3','3')]],
  [[at('ZK','8'),at('Rez','10')]],[[at('Par','Rn 42','section')]],
  [[at('K4','Abs 2 Rz 15')]],[[at('K8','Rz 2')]], [['K9','K2']],
  [[at('ON','Anm 3')]], [['Stand','Fassung']],[[at('ON','E 12')]],
  [[at('Kette','9 f')]],[[at('RisNotiz','T1–T3')],', zuletzt ',[paragraph('AT')]],
  [[paragraph('NichtFolgend','42 und 47')]], [[paragraph('GA'),paragraph('SV')]],
  [[at('Manuell','Rn 5')],'; anders ',[at('DE','Rn 4','section')]],
  [[{...at('RL','ErwGr 60'),prefix:'Vgl '}],' iVm ',[at('Del','Art 2 Z 9 iii)')]],
  [[{id:'JGS',suffix:' aF'},at('ME','7 f')]],[[paragraph('Zeitung','2'),at('Habil','7')]],
  [['Anhang','Pre']], ['Siehe auch Muster, Handbuch (2024) 9'], [['Lang']]
]);
const report=[
  '# WZR 1.0 – Sonderfälle','',
  'Die [Eingaben und Erwartungen](../tests/sonderfaelle.mjs) prüfen auch unmittelbare und spätere Wiederholung. 6.14 zeigt vor der Schlussprüfung die Seitenangabe am Kettenende. Die zweite Tabelle enthält beabsichtigte Fehler. Weitere Gruppenproben prüfen 1.2, 10.12 und 14.3–8.','',
  '| WZR | ID | Stelle | Erst | Sofort und später | LV |','|---|---|---|---|---|---|',
  ...extraRows.map(x=>'| '+x.join(' | ')+' |'),'',
  '| WZR | Basis | Geändertes Feld | Prüfung | Ergebnis |','|---|---|---|---|---|',
  ...missing.map(x=>'| '+x.join(' | ')+' |'),'',
  '## Erwarteter Rohstand der Word-Probe','',
  ...special.notes.map((parts,i)=>(i+1)+'. '+parts.map(p=>p.html||p).join('')),
  '','### Literaturverzeichnis vor Zusammenführung','',...special.bibliography.flatMap(s=>[s,''])
].join('\n');
const path02='docs/Sonderfaelle.md';
if(write){
  fs.writeFileSync(path,output);
  fs.writeFileSync(path02,report);
}else assert.equal(fs.readFileSync(path02,'utf8'),report);
if(write || process.argv.includes('--demo')){
  fs.mkdirSync('artifacts',{recursive:true});
  fs.writeFileSync('artifacts/demo.json',JSON.stringify({version,style:xml.match(/<id>(.*?)<\/id>/)[1],notes,bibliography},null,2));
  fs.writeFileSync('artifacts/sonder.json',JSON.stringify(special,null,2));
}
console.log(extraRows.length+' Sonderfälle, '+missing.length+' Fehlstellen, '+special.field+' Word-Felder.');
