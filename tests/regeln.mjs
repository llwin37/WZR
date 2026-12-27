// Vergleich der gesetzten Beispiele mit der Ausgabe für isolierte Testquellen.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {cases, person} from './faelle.mjs';
import {integration, render} from './zotero.mjs';

export function beispiele(xml, bib) {
  const clean = s => s.replaceAll('**','').replaceAll('\u00a0',' ').replace(/\*([^*\n]+)\*/g,'<i>$1</i>').replaceAll('²','<sup>2</sup>').replaceAll('³','<sup>3</sup>');
  const rules = clean(fs.readFileSync('WZR.md','utf8'));
  const intro = clean(fs.readFileSync(fs.existsSync('EINSTIEG.md')?'EINSTIEG.md':'README.md','utf8'));
  const guide = clean(fs.readFileSync('WZR-Zotero.md','utf8'));
  const seen = new Set();
  function example(s, both=false) {
    assert(s && rules.includes(s), 'In WZR.md fehlt: '+s);
    if(both) assert(guide.includes(s), 'In WZR-Zotero.md fehlt: '+s);
    seen.add(s);
  }
  function probe(key, loc='', label='page', changes={}, next=loc) {
    const input={...cases[key].input,...changes};
    const r=render({x:{...integration(input),id:'x'}},xml);
    const cite=n=>r.cite(n?{id:'x',locator:n,label}:'x');
    const first=cite(loc), second=cite(next);
    const lv=bib(r);
    assert.equal(lv.length,Number(cases[key].bib),key+' LV');
    return [first,second,lv[0]];
  }
  const both=(...a)=>probe(...a).slice(0,2).forEach(s=>example(s,true));
  const all=(...a)=>probe(...a).filter(Boolean).forEach(s=>example(s));
  // 2.2 ist ein Satzschritt. Die unveränderte Prozessorausgabe wird separat geprüft.
  for(const s of probe('ZK','8','page',{},'10')) example(s.replace('?,','?'),true);
  both('Z','42'); all('Z','42');
  const [book,short,entry]=probe('Z','42','page',{},'43');
  for(const s of [book,short,entry,probe('Z','43')[0]]) assert(intro.includes(s),s);
  both('KA','5'); both('Par','42','paragraph'); both('FS','5');
  for(const s of probe('K4','Rz 12','page',{extra:cases.K4.input.extra+'\nedition: 2'}))
    example(s,!s.startsWith('<i>Blau'));
  example(probe('K4','Rz 12','page',{shortTitle:'',extra:cases.K4.input.extra+'\nedition: 2'})[1]);
  const online={extra:cases.ON.input.extra.replace('status: 10/2018','status: 10/2026')};
  all('ON','Rz 12','page',online); both('ON','Rz 12','page',online);
  const ak={type:'Autorenkommentar',creators:[person('Zinn')],extra:'container-title: Testrecht\npart-title: § 15\nedition: 3'};
  const akProbe=(extra='',loc='Rz 2')=>probe('K4',loc,'page',{...ak,extra:ak.extra+extra},'Rz 5');
  for(const s of akProbe().slice(0,2)) example(s,true);
  example(probe('K4','Rz 5','page',{...ak,shortTitle:''})[1],true);
  for(const s of akProbe('\nsupplement-number: 42\nstatus: 10/2026')) example(s,true);
  for(const extra of ['\nsupplement-number: 42','\nstatus: 10/2026'])
    example(probe('K4','Rz 2','page',{...ak,extra:ak.extra+extra})[1]);
  example(probe('K4','Rz 3','page',{...ak,extra:ak.extra.replace('§ 15','§ 16')+'\nsupplement-number: 38\nstatus: 05/2024'})[1]);
  const [erst,,eintrag]=probe('K4','Rz 2'); example(erst); example(eintrag); example(probe('K8','Rz 2')[1]);
  both('AT');
  all('AT','','page',{shortTitle:'Testfall'});
  both('AT','','page',{abstractNote:''});
  all('AT','8','paragraph');
  const chain=probe('Kette','8','paragraph',{shortTitle:''})[0];
  example(chain.replace('7 (krit','7 (9 f) (krit'));
  example(probe('RisNotiz')[0]+', zuletzt '+probe('AT','8','paragraph')[0]);
  example(probe('Z','42')[1]+'; anders '+probe('ZK','10')[1]);
  all('Glosse','10','page',{creators:[person('Test')]});
  all('EU','8','paragraph',{shortTitle:'Probe'});
  all('GA','8','paragraph',{shortTitle:'Probe',extra:'collection-title: EU'});
  for(const key of ['EGMR','SV','Adv']) all(key,'8','paragraph');
  all('DE','Rn 8','section'); all('DE','Rn 8','section',{abstractNote:''});
  for(const t of ['','T1, T3','T1–T3']) all('RisNotiz',t);
  for(const history of ['','idStF','idF BGBl I 2022/2']) all('TG','§ 3','page',{history});
  // 11.8–11.9: Die vollständige Stelle kommt aus dem Zitierdialog.
  for (const [locator,shortTitle] of [['ErwGr 60','DSM-RL'],['Art 2 Z 9 iii)','TV']]) {
    const [,next]=probe('VO',locator,'page',{shortTitle,history:''});
    assert.equal(next,locator+' '+shortTitle);
    example(next);
    assert(guide.includes(locator));
  }
  both('VO','Art 2'); both('RV','7'); both('SN','7','page',{creators:[person('Blau')]});
  assert(guide.includes(probe('SN','7')[0]));
  both('COM','7'); both('SWD','7');
  for(const [shortTitle,n] of [['RV 1 BlgNR 27. GP','3'],['AB 2 BlgNR 27. GP','5'],
    ['ME Testgesetz, 1/ME 27. GP',''],['1/ME 27. GP Erläut','7'],['IA Testgesetz, 1/A 27. GP',''],
    ['1/A 27. GP Begr','3'],['1/J 27. GP','2'],['1/AB 27. GP','3'],['StenProtNR 1. Sitzung 27. GP','45']])
    all('RV',n,'page',{shortTitle});
  all('Web'); both('WebK','3','paragraph'); all('WebK','3','paragraph');
  for (const key of ['Diss','Reihe','Pre','MS','Rede'])
    probe(key,key==='Rede'?'':'12').slice(0,2).forEach(s=>example(s));
  console.log(seen.size+' verschiedene Muster in WZR.md mit dem Stil abgeglichen.');
}
