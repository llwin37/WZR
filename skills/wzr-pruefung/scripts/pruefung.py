"""WZR-Vorprüfung einer DOCX-Kopie. Liest nur, liefert Fundstellen als JSON."""
from collections import defaultdict, Counter
import argparse
import json
import re
from xml.etree import ElementTree as ET
from zipfile import ZipFile

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'


def content(node):
    return ''.join(t.text or '' for t in node.iter(W+'t'))


def fields(note):
    """Feldcodes über Run-Grenzen zusammensetzen. Freitext separat erhalten."""
    depth = 0
    code, rest = [], []
    after_citation, joins = None, []
    for node in note.iter():
        if node.tag == W+'fldChar':
            kind = node.get(W+'fldCharType')
            if kind == 'begin':
                depth += 1
                if depth == 1:
                    code, shown = [], []
            elif kind == 'end':
                depth -= 1
                if not depth:
                    instruction = ''.join(code).strip()
                    if 'ZOTERO_ITEM CSL_CITATION' in instruction:
                        try:
                            obj = json.loads(instruction[instruction.index('{'):])
                            if not isinstance(obj.get('citationItems'), list):
                                raise ValueError()
                            if after_citation is not None:
                                joins.append(''.join(rest[after_citation:]).strip())
                            after_citation = len(rest)
                            obj['anzeige'] = ''.join(shown)
                            yield obj
                        except (ValueError, AttributeError):
                            after_citation = None
                            yield {'error': 'Zotero-Feld unlesbar'}
                    else:
                        after_citation = None
                        rest.append('[weiteres Feld]')
        elif node.tag == W+'instrText' and depth == 1:
            code.append(node.text or '')
        elif depth == 1 and node.tag == W+'t':
            shown.append(node.text or '')
        elif not depth and node.tag == W+'t':
            rest.append(node.text or '')
    if depth:
        yield {'error': 'Feldgrenzen prüfen'}
    if ''.join(rest).strip():
        yield {'manual': ''.join(rest).strip(), 'zwischen': joins}


def read_docx(path):
    with ZipFile(path) as z:
        body = ET.fromstring(z.read('word/document.xml'))
        notes = {}
        if 'word/footnotes.xml' in z.namelist():
            notes = {n.get(W+'id'): n for n in ET.fromstring(z.read('word/footnotes.xml'))}
    # Dokumentreihenfolge statt numerischer ID. Word kann die IDs neu vergeben.
    ordered = [notes.get(n.get(W+'id')) for n in body.iter(W+'footnoteReference')]
    lv, prose = [], []
    active = False
    for p in body.iter(W+'p'):
        code = ''.join(t.text or '' for t in p.iter(W+'instrText'))
        if 'ZOTERO_BIBL' in code:
            active = True
        if active:
            if content(p).strip():
                lv.append(content(p).strip())
            if any(t.get(W+'fldCharType') == 'end' for t in p.iter(W+'fldChar')):
                active = False
        else:
            prose.append(content(p))
    return ordered, lv, '\n'.join(prose)


def metadata(citation):
    data = dict(citation.get('itemData') or {})
    for line in (data.get('note') or '').splitlines():
        key, sep, value = line.partition(':')
        if sep and key.strip() in ('part-title','container-title','collection-title','medium',
                                   'version','edition','status','supplement-number','source','genre','original-title','volume-title'):
            data.setdefault(key.strip(), value.strip())
    return data


def names(data, role):
    return tuple((p.get('literal') or p.get('family',''), p.get('given','')) for p in data.get(role,[]))


def pages(chain, locator):
    # Ein Vorschlag je möglicher Veröffentlichung, vor der zugehörigen Glosse.
    parts = chain.split(' = ')
    for index, part in enumerate(parts):
        gloss = re.search(r' \([^()]*<i>.*?</i>\)$', part)
        at = gloss.start() if gloss else len(part)
        yield ' = '.join(parts[:index]+[part[:at]+' ('+locator+')'+part[at:]]+parts[index+1:])


def standklammer(d, lang=False):
    werte = []
    if d.get('supplement-number'):
        werte.append(str(d['supplement-number'])+'. Lfg')
    if d.get('status'):
        werte.append('Stand '+str(d['status']))
    if lang and d.get('medium'):
        werte.append(d['medium'])
    return '('+', '.join(werte)+')' if werte else ''


def comment_short(d, loc):
    """Lesefassung, Initialen und Kursivsetzung im Satz gesondert prüfen."""
    def role(key):
        people = [name for name, _ in names(d,key)]
        if not people:
            return '[FEHLER – Rolle fehlt]'
        return people[0]+' et al' if len(people)>3 else '/'.join(people)
    short = d.get('title-short')
    edition = (d.get('medium') and d.get('version')) or d.get('edition')
    head = role('author')
    if d.get('genre') != 'Autorenkommentar':
        head += ' in '+role('editor')
    if short:
        head += ', '+short
    if edition:
        head += '<sup>'+str(edition)+'</sup>'
    return ' '.join(x for x in [head,short and d.get('volume-title'),d['part-title'],loc,standklammer(d)] if x)


def order_hints(citations):
    """Nur benachbarte Belege vergleichen. Argumentative Gruppen bleiben offen."""
    data = [metadata(c) for c in citations]
    for i, (a, b) in enumerate(zip(data, data[1:]), 1):
        if citations[i-1].get('suffix') or citations[i].get('prefix'):
            continue
        if a.get('type') == b.get('type') == 'legal_case':
            if not a.get('authority') or a['authority'] != b.get('authority'):
                continue
            def key(d):
                dates = (d.get('issued') or {}).get('date-parts') or [[]]
                if len(dates[0]) == 3 and all(str(v).isdigit() for v in dates[0]):
                    return tuple(map(int, dates[0])), str(d.get('number',''))
            left, right = key(a), key(b)
            criterion = 'Datum und Geschäftszahl'
        else:
            def lead(d):
                if d.get('type') in ('book','chapter','article-journal','thesis','article',
                                      'speech','manuscript','webpage','post-weblog','article-newspaper','document'):
                    people = names(d,'author') or names(d,'editor')
                    if people:
                        return people[0][0].casefold()
            left, right = lead(a), lead(b)
            criterion = 'Alphabet'
        if left and right and left > right:
            yield dict(paar=[i,i+1],kriterium=criterion)


def audit(path):
    notes, lv, prose = read_docx(path)
    findings = []
    def mark(rule, pos, message, **details):
        findings.append(dict(regel=rule, ort=pos, hinweis=message, **details))

    journals = set()
    def typography(text, pos):
        if re.search(r'[?!],', text):
            mark('2.2',pos,'Titelende prüfen',vorschlag=re.sub(r'([?!]),',r'\1',text))
        if '[FEHLER' in text:
            mark('15.3',pos,'Sichtbarer Fehlerhinweis',text=text)
        tokens = re.findall(r'(?:§§?|\b(?:Art|Abs|Z|lit|Satz|Rz|Rn|FN|Pkt|OGH|EuGH|EuG|EGMR|BGH)|=) (?=\w)|\bet al\b|\d+\. GP\b|\d+ (?:ff?\b|\[T)', text)
        tokens.extend(j+' ' for j in sorted(journals) if re.search(r'(?<!\w)'+re.escape(j)+r' \d{4}\b', text))
        if tokens:
            mark('15.1',pos,'Leerzeichen schützen',treffer=tokens)
        if re.search(r'\b\d+ (?:– ?|- ?|— ?)[0-9]|(?<![\w-])\d+-(?=\d+\b(?!/))|\d+– \d',text) or any(
                len(a)>len(b) for a,b in re.findall(r'(?<![\w/-])(\d+)–(\d+)\b(?!/)',text)):
            mark('15.2',pos,'Zahlenbereich prüfen, Aktenzeichen ausnehmen')

    people, short, eclis = defaultdict(dict), defaultdict(dict), defaultdict(dict)
    works, entries, counts = {}, {}, Counter()
    printed, legislation, cited = defaultdict(list), set(), set()
    if not notes:
        mark('14.11','Dokument','Keine lesbaren Fußnotenverweise')
    for num, note in enumerate(notes,1):
        pos = 'FN '+str(num)
        if note is None:
            mark('14.11',pos,'Fußnotentext fehlt')
            continue
        text = content(note).strip()
        for field in fields(note):
            if 'error' in field:
                mark('15.3',pos,field['error'])
                continue
            if 'manual' in field:
                mark('1.6/14.11',pos,'Freitext und manuelle Belege abgleichen',text=field['manual'])
                for join in field['zwischen']:
                    if re.fullmatch(r',?\s*(anders|siehe\s+auch|dazu|vgl)',join,re.I):
                        mark('1.6',pos,'Bei Einleitung des nächsten selbständigen Belegs Strichpunkt setzen',
                             text=join,vorschlag='; '+join.lstrip(',').strip())
                continue
            citations = field['citationItems']
            if len(citations)>1:
                mark('1.5/6.8',pos,'Reihenfolge innerhalb der Sachgruppe prüfen',text=text,
                     auffaellig=list(order_hints(citations)))
            for c in citations:
                d = metadata(c)
                typ = d.get('type')
                if not typ:
                    mark('15.3',pos,'Eingebettete Daten fehlen, Quelle separat prüfen')
                    continue
                uid = (c.get('uris') or [str(c.get('id'))])[0]
                counts[uid] += 1
                if counts[uid]==1 and typ in ('article-journal','chapter') and re.match(
                        r'(?i)^(?:S\.?\s*)?(?:[a-z]?\d+[a-z]?|[ivxlcdm]+)\s*(?:[-‐‑‒–—−,;]|bis\b|ff?\.?$)',
                        str(d.get('page') or '').strip()):
                    mark('14.5',pos,'In Zotero nur die Anfangsseite erfassen (2.3, 4.1)',wert=d['page'])
                authors, editors = names(d,'author'), names(d,'editor')
                title, abr = d.get('title',''), d.get('title-short','')
                loc = c.get('locator','')
                for family,given in authors+editors:
                    if family and given:
                        people[family].setdefault(given,pos)
                if typ in ('book','article','thesis','speech','manuscript','chapter','article-journal') or (
                    typ in ('webpage','post-weblog','article-newspaper') and authors):
                    cited.add(uid)
                if typ in ('book','article','thesis','speech','manuscript'):
                    if not abr:
                        mark('3.2',pos,'Kurztitel fehlt',titel=title)
                    else:
                        short[(authors or editors,abr,d.get('volume'),d.get('edition'))][uid]=pos
                if typ == 'chapter':
                    short[(authors,abr or editors,d.get('edition'),d.get('page','').split('–')[0].split('-')[0])][uid]=pos
                if typ == 'article-journal':
                    journal = d.get('container-title-short') or d.get('journalAbbreviation')
                    if journal:
                        journals.add(journal)
                    else:
                        mark('2.7',pos,'Zeitschriftenabkürzung kontrollieren')
                if typ == 'article' and counts[uid]==1:
                    mark('13.14',pos,'Publikationsstand und dauerhaften Link prüfen',titel=title)
                if typ in ('document','book','chapter'):
                    db = d.get('medium') if typ=='document' else None
                    delivery, stand = d.get('supplement-number'), d.get('status')
                    loose = bool(delivery or (stand and not db))
                    edition = str(d.get('edition') or '1')
                    if delivery and not re.fullmatch(r'[1-9]\d*',str(delivery)):
                        mark('5.20',pos,'Lieferungsnummer prüfen',wert=delivery)
                    if delivery and (db or d.get('version')):
                        mark('5.9',pos,'Loseblatt und Onlineangaben trennen')
                        continue
                    if stand and re.match(r'(?i)^(stand\b|\d+\.\s*Lfg)',str(stand)):
                        mark('5.13',pos,'Stand ohne Vorsatz oder Lieferung erfassen')
                    if stand and not delivery and not db and counts[uid]==1:
                        mark('5.20',pos,'Loseblattwerk ohne Lieferungsnummer oder fehlende Datenbank prüfen')
                    if typ == 'document':
                        art = d.get('genre')
                        if re.search(r'(?im)^\s*(genre|type)\s*:', d.get('note') or ''):
                            mark('5.6',pos,'Art im nativen Feld statt in Extra prüfen')
                            cited.add(uid)
                            continue
                        if (not authors or art not in (None,'','Autorenkommentar') or
                                bool(art)==bool(editors)):
                            mark('5.6',pos,'Art, Autoren und Herausgeber abgleichen',art=art)
                            cited.add(uid)
                            continue
                        if not d.get('container-title') or not d.get('part-title'):
                            mark('5.4',pos,'Werk und Bestimmung prüfen')
                            cited.add(uid)
                            continue
                        if not db and d.get('version'):
                            mark('5.10',pos,'Version ohne Datenbank prüfen')
                        if not abr and counts[uid]==1:
                            mark('5.2',pos,'Allgemein bekannte Kurzform ohne Titel bestätigen')
                        if re.search(r'(?<!\w)'+re.escape(d['part-title'])+r'(?!\w)',loc):
                            mark('5.17',pos,'Bestimmung im Locator prüfen')
                    if typ=='document' or loose:
                        team = ('Hrsg',editors) if editors and (typ!='book' or not authors) else ('Autor',authors)
                        werk = title if typ=='book' else d.get('container-title')
                        if not team[1] or not werk:
                            mark('5.22',pos,'Gesamtwerk manuell zuordnen')
                            continue
                        cited.discard(uid)
                        work = (team,werk,db,None if db else edition,loose,d.get('volume'))
                        version = d.get('version') if db else None
                        key = (work,('Version',str(version)) if version else ('Auflage',edition))
                        first_work = key not in works
                        if counts[uid]==1:
                            if not first_work and typ=='document':
                                mark('5.18',pos,'Weitere erste Nennung in Kurzform prüfen',erste=works[key],
                                     bestimmung=d['part-title'],version=version,stelle=loc,vorschlag=comment_short(d,loc))
                            works.setdefault(key,pos)
                            if work in entries:
                                mark('5.15' if db else '5.22' if loose else '5.8',pos,'Im LV zusammenführen',
                                     erste=entries[work],werk=werk,datenbank=db,auflage=work[3])
                            entries.setdefault(work,pos)
                        if db or loose:
                            # Weitere Erstnennungen liegen vor der Schlussprüfung oft noch
                            # in Langform vor. Den Stand in beiden Fassungen prüfen.
                            raw = ' '.join(field['anzeige'].split())
                            expected = standklammer(d, lang=first_work)
                            auto_long = counts[uid]==1 and standklammer(d, lang=True) in raw
                            if expected and expected not in raw and not auto_long:
                                mark('5.11' if db else '5.21',pos,'Klammer im Zitat prüfen',erwartet=expected)
                            if db and counts[uid]>1 and standklammer(d, lang=True) in raw and len(citations)==1:
                                mark('5.11',pos,'Datenbank im Folgezitat streichen',datenbank=db)
                if typ=='legal_case':
                    if d.get('collection-title')=='EU':
                        if not abr:
                            mark('7.8',pos,'Gebräuchlichen Entscheidungsnamen prüfen')
                        if d.get('status'):
                            mark('7.14',pos,'Verfahrensstand und Schlussanträge prüfen')
                        if d.get('container-title'):
                            eclis[d['container-title']]['GA' if authors else 'Urteil']=pos
                    chain=d.get('abstract','')
                    if loc and c.get('label','page')=='page' and chain and not any(d.get(k) for k in ('collection-title','genre','source','original-title')):
                        if ' = ' in chain or '<i>' in chain:
                            mark('6.14',pos,'Zielpublikation festlegen',varianten=list(pages(chain,loc)))
                if typ=='legislation' and abr:
                    legislation.add(abr)
                if typ in ('webpage','article-newspaper','post-weblog') and not abr and title and counts[uid]==2:
                    mark('13.9',pos,'Wiederholt vollständig zitiert, Kurzform erwägen',titel=title)
        typography(text,pos)
    for family, persons in people.items():
        if len(persons)>1:
            initials = Counter(g[0] for g in persons)
            forms = [g if initials[g[0]]>1 else g[0]+'.' for g in persons]
            mark('1.2/14.3',family,'Gleiche Initialen' if len(initials)<len(persons) else 'Initialen prüfen',
                 personen=persons, fussnote=[g+' '+family for g in forms], lv=[family+', '+g for g in forms])
    for values in short.values():
        if len(values)>1:
            mark('3.2/4.7','Fußnoten','Kurzform mehrdeutig',stellen=list(values.values()))
    for ecli,roles in eclis.items():
        if len(roles)>1:
            mark('7.18',ecli,'ECLI von Urteil und SA identisch',stellen=roles)
    for i,line in enumerate(lv,1):
        typography(line,'LV '+str(i))
        printed[line].append(i)
    for line,indices in printed.items():
        if len(indices)>1:
            mark('14.11','LV','Identischer Wortlaut, Werk und Auflage abgleichen',text=line,zeilen=indices)
    if len(cited)+len(entries)!=len(lv):
        mark('14.11','LV','Anzahl vor manuellem Abgleich',erwartet=len(cited)+len(entries),vorhanden=len(lv))
    candidates=set(re.findall(r'\b[A-Za-zÄÖÜäöü]{1,}(?:G|VO|RL|GB)\b',prose))
    return dict(fussnoten=len(notes),lv=len(lv),normen=sorted(legislation),
                im_text_abzugleichen=sorted(candidates-legislation),befunde=findings)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('kopie')
    print(json.dumps(audit(parser.parse_args().kopie),ensure_ascii=False,indent=2))
