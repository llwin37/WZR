// Eingaben in Zotero-Feldern und unabhängige Erwartungen an die Word-Integration.
import assert from 'node:assert/strict';
import {cases, person} from './faelle.mjs';
import {exported, integration, probe, render} from './zotero.mjs';

export function sonderfaelle(xml, items, bib, at) {
  const rows = [];
  function sample(rule, id, base, changes, locator, first, next=first, lv=null, label='page') {
    const data = {...cases[base].input,...changes,uri:'urn:example:'+id};
    assert(!items[id],id);
    items[id]={...integration(data),id};
    const r=render(items,xml);
    const cite=()=>r.cite(locator?at(id,locator,label):id);
    const actual=[cite(),cite(),bib(r)];
    r.cite('AT');
    actual.push(cite());
    assert.deepEqual(actual,[first,next,lv===null?[]:[lv],next],id);
    rows.push([rule,id,locator?label+' '+locator:'–',first,next,lv??'–']);
  }
  const t='<i>Test</i>', b='<i>Blau</i>', z='<i>Zinn</i>';
  const article=t+', Probe, IRT 2025, 8';
  for(const [id,n,label,out] of [['Bereich','8–12','page','8–12'],['SeiteFN','9 FN 32','page','9 FN 32'],
    ['RzFN','15 FN 32','paragraph','Rz 15 FN 32'],['Start','','page','']]) {
    const suffix=out?' ('+out+')':'';
    sample('2.1–6',id,'ZK',{title:'Probe',journalAbbreviation:'IRT'},n,article+suffix,t+', IRT 2025, 8'+suffix,article,label);
  }
  const fest=z+', A, in FS 100 Jahre Probe (2025) 1';
  sample('4.4–6','Jub','KA',{shortTitle:'FS 100 Jahre Probe',creators:[person('Zinn'),{name:'Institut',creatorType:'editor'}]},'5',
    fest+' (5)',z+' in FS 100 Jahre Probe 1 (5)',z+', A, in <i>Institut</i> (Hrsg), Sammeltest (2025) 1');
  sample('4.6','FsOhneHrsg','FS',{creators:[person('Zinn')]},'',z+', A, in FS Probe II (2025) 1',
    z+' in FS Probe II 1',z+', A, in [FEHLER – Herausgeber fehlt] (Hrsg), Sammeltest (2025) 1');
  for(const [id,part,n,v,stand] of [['Einl','Einl','','1.10','2018'],['Vorbem','Vorbem zu Art 4 bis 8','Anm 3','1.11','01.10.2018'],
    ['Fassung','Art 4','Abs 2 Rz 15','1.11','2020'],['Stand','Art 8','Rz 42 FN 17','1.10','2020']]) {
    const tail='<sup>'+v+'</sup> '+part+(n?' '+n:'');
    sample('5.10–18',id,'ON',{title:'Testrecht – '+part,extra:['container-title: Testrecht','part-title: '+part,
      'medium: example.org','version: '+v,'status: '+stand].join('\n')},n,
      t+' in '+b+' (Hrsg), Testrecht'+tail+' (Stand '+stand+', example.org)',t+' in '+b+', TR'+tail+' (Stand '+stand+')',b+' (Hrsg), Testrecht (example.org)');
  }
  // 5.6 und 5.19–22. Dieselben Daten durch beide echten Zotero-Exportwege schicken.
  const autor={type:'Autorenkommentar',creators:[person('Zinn')]};
  const werk={title:'Testrecht – § 15',extra:'container-title: Testrecht\npart-title: § 15\nedition: 3'};
  const lfg='\nsupplement-number: 42', stand='\nstatus: 10/2026';
  for (const get of [exported,integration]) {
    const d={...get({...cases.K4.input,...autor,...werk,extra:werk.extra+lfg+stand}),id:'X'};
    assert.equal(d.genre,'Autorenkommentar');
    const vars=['genre','container-title','part-title','edition','supplement-number','status'];
    const p=probe({X:d},'<group delimiter=" | ">'+vars.map(v=>'<text variable="'+v+'"/>').join('')+'</group>');
    assert.equal(p.cite('X'),'Autorenkommentar | Testrecht | § 15 | 3 | 42 | 10/2026');
  }
  const hoch='<sup>3</sup>', lang=z+', Testrecht'+hoch, kurz=z+', TR'+hoch;
  const pos=' § 15 Rz 2', kl=' (42. Lfg, Stand 10/2026)', lvL=lang+' (Loseblattwerk)';
  const hg=t+' in '+b, hgL=hg+' (Hrsg), Testrecht'+hoch, hgK=hg+', TR'+hoch;
  sample('5.6','AutorDruck','K4',{...werk,...autor},'Rz 2',lang+' (2025)'+pos,kurz+pos,lang+' (2025)');
  sample('5.2','AutorBekannt','K4',{...werk,...autor,shortTitle:''},'Rz 2',lang+' (2025)'+pos,z+hoch+pos,lang+' (2025)');
  const team=['Zinn','Blau','Grün','Weiß'];
  const alle=team.map(n=>'<i>'+n+'</i>').join('/')+', Testrecht'+hoch+' (2025)';
  sample('1.1, 5.6','AutorTeam','K4',{...werk,...autor,creators:team.map(n=>person(n))},'Rz 2',
    alle+pos,'<i>'+z+' <span style="font-style:normal;">et al</span></i>, TR'+hoch+pos,alle);
  const on=werk.extra+'\nmedium: example.org\nversion: 1.10'+stand;
  sample('5.11','AutorOnline','ON',{...werk,...autor,extra:on},'Rz 2',
    z+', Testrecht<sup>1.10</sup>'+pos+' (Stand 10/2026, example.org)',
    z+', TR<sup>1.10</sup>'+pos+' (Stand 10/2026)',z+', Testrecht (example.org)');
  sample('5.11','OnlineOhneVersion','ON0',{extra:cases.ON0.input.extra+stand},'',
    hg+' (Hrsg), Testrecht Art 4 (Stand 10/2026, example.org)',hg+', TR Art 4 (Stand 10/2026)',b+' (Hrsg), Testrecht (example.org)');
  sample('5.12','AutorOnlineAuflage','K4',{...werk,...autor,extra:werk.extra+'\nmedium: example.net'},'',
    lang+' § 15 (example.net)',kurz+' § 15',z+', Testrecht (example.net)');
  const loose={...werk,...autor,extra:werk.extra+lfg+stand,date:''};
  for (const [id,extra,end] of [['AutorLfg',lfg+stand,kl],['NurLfg',lfg,' (42. Lfg)'],['NurStand',stand,' (Stand 10/2026)']])
    sample('5.19–22',id,'K4',{...loose,extra:werk.extra+extra},'Rz 2',lang+pos+end,kurz+pos+end,lvL);
  sample('5.9, 5.21','DigitalLfg','K4',{...werk,extra:loose.extra,url:'https://example.org/scan'},'',
    hgL+' § 15'+kl,hgK+' § 15'+kl,b+' (Hrsg), Testrecht'+hoch+' (Loseblattwerk)');
  sample('5.19','BuchLfg','Z',{title:'Testrecht',shortTitle:'TR',volume:'',edition:'3',extra:loose.extra.split('edition: 3')[1]},
    '42',lang+' 42'+kl,kurz+' 42'+kl,lvL);
  sample('5.19','BeitragLfg','KA',{extra:lfg.trim()+stand},'5',z+', A, in '+b+' (Hrsg), Sammeltest 1 (5)'+kl,
    z+' in '+b+' 1 (5)'+kl,b+' (Hrsg), Sammeltest (Loseblattwerk)');
  const mischform=render({x:{...integration({...cases.K4.input,...loose,extra:on+lfg}),id:'x'}},xml);
  assert.match(mischform.cite('x'),/FEHLER – Publikationsform prüfen/);
  const konflikt=render({x:{...integration({...cases.K4.input,type:'Autorenkommentar'}),id:'x'}},xml);
  for(const s of [konflikt.cite('x'),konflikt.cite('x'),...bib(konflikt)])assert.match(s,/FEHLER – Art und Herausgeber prüfen/);
  const sort=render(items,xml);
  sort.cite('AutorLfg','DigitalLfg');
  assert.deepEqual(bib(sort),[b+' (Hrsg), Testrecht'+hoch+' (Loseblattwerk)',lvL]);
  const rich=render(items,xml,'rtf');
  for(const out of [rich.cite('AutorLfg'),rich.cite('AutorLfg')])assert(out.endsWith(kl),out);
  const ogh='OGH 1 Ob 1/20a';
  for(const [id,chain] of [['Band','SZ 74/21 = SSt 72/2'],['Sammlung','VfSlg 19.001 = VwSlg 12.345 A'],
    ['Viele','SZ 2020/1 = ZK 2020/2 (<i>Rot/Blau/Grau/Gelb</i>) = ZT 2021, 7 (abl <i>Test</i>)']])
    sample('6.9–20',id,'AT',{abstractNote:chain},'Pkt 3',ogh+', Pkt 3, '+chain,undefined,null,'section');
  sample('6.14','Kettenseite','Kette',{},'9 f',ogh+', <i>Licht</i>, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) (9 f)');
  sample('6.16','NurDatum','AT',{abstractNote:'',shortTitle:'Licht'},'2','OGH 04.03.2020, 1 Ob 1/20a, <i>Licht</i>, Rz 2',undefined,null,'paragraph');
  for(const [id,gz,name,n] of [['AltEU','12/70','','42'],['Gutachten','Gutachten 2/20','Probe','42 f'],
    ['Eil','C-1/20 P(R)','A.B. (Probe)','42–47, 53 und 58'],['PPU','C-1/20 PPU','A/B','42, 47'],
    ['NichtFolgend','C-1/20, C-3/20 und C-5/20','Probe ua','42 und 47']])
    sample('7.1–16',id,'EU',{docketNumber:gz,shortTitle:name},n,'EuGH '+gz+(name?', <i>'+name+'</i>':'')+
      ', ECLI:EU:C:2020:1, '+(name?'Rn ':'')+n,undefined,null,name?'paragraph':'page');
  sample('7.14','Offen','Anhang',{shortTitle:'Muster'},'','EuG T-8/25, <i>Muster</i> (anhängig)');
  sample('7.17–21','Zweite','GA',{extra:'collection-title: EU\npart-title: Zweite',creators:[person('von Test')]},'7 ff',
    'Zweite SA GA <i>von Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 7 ff',undefined,null,'paragraph');
  sample('8.1–8','Beschwerden','EGMR',{docketNumber:'11/20, 12/20 und 14/20',abstractNote:'ZK 2021/1 (<i>Rot</i>)'},'42',
    'EGMR 04.03.2020 (GK), 11/20, 12/20 und 14/20, <i>Probe/AT</i>, Rn 42, ZK 2021/1 (<i>Rot</i>)',undefined,null,'paragraph');
  sample('8.9','GutEGMR','Adv',{extra:'genre: EGMR\nmedium: Adv Op\nsection: GK',shortTitle:'Probe',docketNumber:'P16-2020-001'},'',
    'EGMR Adv Op 04.03.2020 (GK), P16-2020-001, <i>Probe</i>');
  sample('8.11','Frei','Manuell',{},'12','TestGH, <i>Fall</i> [2020], 12');
  for(const [id,court] of [['US','USSC'],['GB','UKSC'],['FR','Cass'],['DE0','BGH']])
    sample(id==='DE0'?'8.10, 8.12':'8.10',id,'AT',{court,abstractNote:'',docketNumber:'A-1',shortTitle:'Probe'},'Rn 4',court+' 04.03.2020, A-1, <i>Probe</i>, Rn 4',undefined,null,'section');
  for(const [id,n] of [['OhneT',''],['Tbis','T1–T3'],['Tund','T1 und T3']])
    sample('9',id,'RIS',{},n,'RIS-Justiz RS0000001'+(n?' ['+n+']':''));
  for(const [id,title,short,ref,n='',history=''] of [
    ['JGS','Testordnung','','JGS 1811/1'],['Land','Wiener Testgesetz (Wr TG)','Wr TG','LGBl 2020/1','§§ 2 und 3'],
    ['Nov','Testnovelle (TGNov 2021)','TGNov 2021','BGBl I 2021/2','Art 2 Z 1'],
    ['Ausland','Testgesetz (dTG)','dTG','dRGBl I 1927, 42','§ 42f','idF vom 01.01.1930'],
    ['RL','RL (EU) 2019/1 (Test – T-RL)','T-RL','ABl L 2019/1, 3','ErwGr 60','idF RL (EU) 2023/2'],
    ['Protokoll','Protokoll (Nr 2) über Tests','Testprotokoll','ABl C 2016/1, 3','Art 1'],
    ['Del','Delegierte VO (EU) 2024/2','DelVO (EU) 2024/2','ABl L 2024/2','Art 2 Z 9 iii)','berichtigt ABl L 2024/3'],
    ['DVO','DurchführungsVO (EU) 2024/3','DVO (EU) 2024/3','ABl L 2024/3','Anhang I'],
    ['Beschluss','Delegierter Beschluss (EU) 2025/8','Testbeschluss','ABl L 2025/8','Art 3 Abs 2 UAbs 1 lit a'],
    ['Zusatz','Zusatzprotokoll (ZP)','ZP','BGBl III 2020/2','Art 3','idStF']]){
    const pos=n?n+' ':'', end=history?' '+history:'';
    sample(({RL:'11.8',Del:'11.9'})[id] || '10–11',id,'TG',{nameOfAct:title,shortTitle:short,publicLawNumber:ref,history,url:'https://example.org/norm'},n,
      pos+title+', '+ref+end,pos+(short||title)+end);
  }
  for(const [id,short] of Object.entries({Entwurf:'RV 1 BlgNR 27. GP',AB:'AB 2 BlgBR 27. GP',ME:'ME Test 2021, 3/ME 27. GP',
    Erl:'3/ME 27. GP Erläut',IA:'IA Test 2021, 4/A 27. GP',Begr:'4/A 27. GP Begr',Anfrage:'1/J 27. GP',
    Antwort:'1/AB 27. GP',Steno:'StenProtNR 3. Sitzung 27. GP',Hist:'Testprot 1848 Bd I',Rat:'Ratsdok 123/20',
    EP:'EP A9-0001/2020',Online:'Leitfaden example.org/leitfaden'}))
    sample('12.1–23',id,'RV',{shortTitle:short,title:'Probe – '+short},'7 f',short+' 7 f');
  sample('12.21','Mitteilung','COM',{creators:[{name:'Testkommission',creatorType:'author'}]},'Pkt 3','<i>Testkommission</i>, COM(2020) 1 final Pkt 3');
  sample('13.2–11, 14.2','NurAutor','Web',{creators:[person('Test')]},'8',t+', example.org/test (8, abgefragt 01.01.2026)',undefined,t+', https://example.org/test (abgefragt 01.01.2026)');
  sample('13.12','Habil','Diss',{thesisType:'Habil'},'8',t+', Der Datentest (Habil Testuniversität 2025) 8',t+', Datentest 8',t+', Der Datentest (Habil Testuniversität 2025)');
  // Neue Fälle anhängen, damit die positionsabhängigen Kennungen der Word-Probe stabil bleiben.
  sample('6.3','Direkt','AT',{},'',ogh+', SZ 2020/1');
  sample('6.3, 6.11','Parallel','Kette',{shortTitle:''},'',ogh+', SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>)');
  sample('6.3, 6.14','Druckseite','AT',{abstractNote:'ZK 2020, 7'},'9',ogh+', ZK 2020, 7 (9)');
  sample('6.3, 6.10','VfGH','AT',{court:'VfGH',docketNumber:'G 1/20',abstractNote:'VfSlg 19.001'},'','VfGH G 1/20, VfSlg 19.001');
  sample('6.15','OhneSammlung','AT',{abstractNote:''},'','OGH 04.03.2020, 1 Ob 1/20a');
  sample('8.10, 8.12','BGHZ','DE',{},'','BGH I ZR 1/20, BGHZ 99, 7');
  return rows;
}

export function gegenproben(xml,items,bib) {
  const tests=[
    ['2.7','ZK',{journalAbbreviation:''},'Zeitschriftenabkürzung'],
    ['2.3','Heft',{},'Fundstelle'],['3.1','A',{date:''},'Jahr'],['3.1','A',{creators:[]},'Autor'],
    ['3.1','A',{title:''},'Titel'],['3.2','A',{shortTitle:''},'Kurztitel',1],
    ['4.6','KA',{bookTitle:''},'Buchtitel'],['4.6','KA',{creators:[person('Test')]},'Herausgeber'],
    ['4.6','FS',{bookTitle:''},'Buchtitel',2],['4.3','KA',{pages:''},'Fundstelle'],
    ['5.4','K4',{extra:'container-title: Testrecht'},'Bestimmung'],
    ['5.4','K4',{extra:'part-title: Art 4'},'Kommentarwerk'],
    ['5.4','K4',{creators:[person('Blau','editor')]},'Autor'],
    ['5.4','K4',{creators:[person('Test')]},'Herausgeber'],
    ['6.1','AT',{court:''},'Gericht'],['7.8','EU',{docketNumber:''},'Geschäftszahl'],
    ['7.18','GA0',{extra:'collection-title: EU\nstatus: anhängig'},'ECLI'],
    ['8.1','EGMR',{dateDecided:''},'Datum'],['8.7','EGMR',{creators:[person('Test')]},'Art des Sondervotums'],
    ['9.1','RIS',{docketNumber:''},'Geschäftszahl'],['10.2','TG',{publicLawNumber:''},'Kundmachungsfundstelle'],
    ['11.1','VO',{nameOfAct:''},'Titel'],['12.9','COM',{shortTitle:''},'Kurztitel'],
    ['13.2','Web',{url:''},'URL'],['13.3','Web',{extra:''},'Anzeigeadresse'],
    ['13.4','Web',{accessDate:''},'Abfragedatum'],['13.8','WebK',{websiteTitle:''},'Domain',1],
    ['13.10','Zeitung',{extra:'source: example.org/test'},'Domain',1],
    ['13.12','Diss',{university:''},'Hochschule'],['13.12','Diss',{thesisType:''},'Dokumentart'],
    ['13.13','WP',{genre:''},'Dokumentart'],['13.15','MS',{manuscriptType:''},'Dokumentart'],
    ['13.15','Rede',{presentationType:''},'Dokumentart']
  ];
  const results=tests.map(([rule,id,change,error,pos=0])=>{
    const r=render({x:{...integration({...cases[id].input,...change}),id:'x'}},xml);
    const out=[r.cite('x'),r.cite('x'),bib(r)[0]];
    const expected='[FEHLER – '+error+' fehlt]';
    assert(out[pos]?.includes(expected),rule+' '+out);
    if(pos) assert(!out[0].includes(expected));
    return [rule,id,Object.keys(change).join(', ')||'wie Vorlage',['Erst','Folge','LV'][pos],out[pos]];
  });
  const sort={};
  for(const [id,date,last] of [['A','2026'],['B','2025'],['Z','2025'],['C','2020','Apfel'],['D','2019','Zinn']]){
    const creators=[person('Ahorn')];
    if(last) creators.push(person(last));
    sort[id]={...integration({...cases.A.input,date,creators,title:id}),id};
  }
  const r=render(sort,xml);
  r.cite('D','A','C','Z','B');
  assert.deepEqual(bib(r).map(x=>x.split(', ')[1]),['B (2025)','Z (2025)','A (2026)','C (2020)','D (2019)']);
  // 14.7: Suchtitel und Beitragsname laufen dem Titel des Gesamtwerks entgegen.
  for(const form of ['Druck','Online','Autorenkommentar','Loseblatt','Loseblattbeitrag','Beitrag']){
    const paar={};
    for(const [id,autor,werk] of [['Z','Ahorn','Zivilrecht'],['A','Zinn','Abgabenrecht']]){
      const beitrag=form.endsWith('beitrag') || form==='Beitrag';
      const daten={...cases[beitrag?'KA':'K4'].input,uri:'urn:example:'+id,
        title:beitrag?autor:autor+' – '+werk+' – Art 4',shortTitle:werk,
        creators:[person(form==='Beitrag'?'Test':autor),person('Blau','editor')]};
      if(beitrag) daten.bookTitle=werk;
      else daten.extra='container-title: '+werk+'\npart-title: Art 4';
      if(form==='Online') daten.extra+='\nmedium: example.org';
      if(form.startsWith('Loseblatt')) daten.extra=(daten.extra||'')+'\nsupplement-number: 4';
      if(form==='Autorenkommentar'){
        daten.type='Autorenkommentar';
        daten.creators=[person('Blau')];
      }
      paar[id]={...integration(daten),id};
    }
    const probe=render(paar,xml,'text');
    const fussnote=probe.cite('Z','A');
    assert.match(fussnote,/Zivilrecht.*Abgabenrecht/,form+' Zitierreihenfolge');
    const titel=probe.bibliography().map(row=>row.match(/Zivilrecht|Abgabenrecht/)[0]);
    assert.deepEqual(titel,form==='Beitrag'?['Zivilrecht','Abgabenrecht']:['Abgabenrecht','Zivilrecht'],form+' LV');
  }
  const names=render(items,xml);
  names.cite('N1','N2','N3');
  assert.deepEqual(bib(names),['<i>Gleich, Anna</i>, Titel N1 (2025)','<i>Gleich, Anton</i>, Titel N3 (2025)','<i>Gleich, B.</i>, Titel N2 (2025)']);
  // Bei gleicher Initiale auch ohne dritte Person nur die kollidierenden Vornamen ausschreiben.
  const twins=render(items,xml);
  assert.equal(twins.cite('N1','N3'),'<i>Anna Gleich</i>, Titel N1 (2025); <i>Anton Gleich</i>, Titel N3 (2025)');
  assert.equal(twins.cite('N1','N3'),'<i>Anna Gleich</i>, Datentest; <i>Anton Gleich</i>, Datentest');
  const editors={};
  for(const [id,given] of [['A','Anna'],['B','Berta']]){
    const creators=[person('Test'),person('Blau','editor',given)];
    editors[id]={...integration({...cases.KA.input,creators,title:id}),id};
  }
  const edited=render(editors,xml);
  assert.equal(edited.cite('A','B'),['A','B'].map(x=>'<i>Test</i>, '+x+', in <i>'+x+'. Blau</i> (Hrsg), Sammeltest (2025) 1').join('; '));
  assert.deepEqual(bib(edited),['A','B'].map(x=>'<i>Test</i>, '+x+', in <i>Blau, '+x+'.</i> (Hrsg), Sammeltest (2025) 1'));
  const rtf=render(items,xml,'rtf');
  rtf.cite('N4','H4');
  const shortened=rtf.cite('N4','H4');
  assert.equal(shortened.split('{\\i0{}et al}').length,3);
  assert(shortened.includes('ADrei') && shortened.includes('EDrei') && !shortened.includes('Vier'));
  const norm=render(items,xml);
  norm.cite('TG');
  assert.equal(norm.cite({id:'JGS',suffix:' aF'}),'Testordnung, JGS 1811/1 aF');
  return results;
}
