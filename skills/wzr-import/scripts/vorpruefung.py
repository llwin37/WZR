"""Prüft geplante Zotero-Eingaben. Keine Verbindung zu Bibliothek oder Netzwerk."""
import argparse
import json
import re
from urllib.parse import urlsplit


def check(item):
    item = {key:value for key,value in item.items() if value is not None}
    issues = []
    typ = item.get('itemType')
    roles = {c.get('creatorType') for c in item.get('creators',[]) if c.get('lastName') or c.get('name')}
    extra = {}
    for line in item.get('extra','').splitlines():
        key, sep, value = line.partition(':')
        if sep:
            key = key.strip().lower()
            if key in extra:
                issues.append('15.3 Doppelter Extra-Schlüssel '+key)
            extra[key] = value.strip()
    def need(rule,*keys):
        for key in keys:
            if key in ('author','editor','presenter'):
                has = key in roles
            elif key.startswith('extra.'):
                has = extra.get(key[6:])
            else:
                has = str(item.get(key) or '').strip()
            if not has:
                issues.append(rule+' Fehlend '+key)
    short = item.get('shortTitle')
    url = item.get('url','')
    if url and not re.match(r'^https?://[^/\s]+',url):
        issues.append('6.17/13.3 URL prüfen, möglicher Altbestand')
    if typ in ('book','bookSection','document'):
        edition = extra.get('edition') if typ=='document' else item.get('edition')
        if edition and not re.fullmatch(r'(?:[2-9]|[1-9]\d+)',str(edition)):
            issues.append('3.4 Erste Auflage leer lassen, höhere rein arabisch')
    if typ in ('journalArticle','bookSection') and re.match(
            r'(?i)^(?:S\.?\s*)?(?:[a-z]?\d+[a-z]?|[ivxlcdm]+)\s*(?:[-‐‑‒–—−,;]|bis\b|ff?\.?$)',
            str(item.get('pages') or '').strip()):
        issues.append('14.5 In „Seiten“ nur die Anfangsseite erfassen (2.3, 4.1)')
    lieferung, stand = extra.get('supplement-number'), extra.get('status')
    loseblatt = False
    if typ in ('document','book','bookSection'):
        online = typ=='document' and extra.get('medium')
        loseblatt = bool(lieferung or (stand and not online))
        if lieferung and not re.fullmatch(r'[1-9]\d*', lieferung):
            issues.append('5.20 Lieferungsnummer ohne Punkt und Lfg eingeben, Sonderzählung prüfen')
        if lieferung and (online or extra.get('version')):
            issues.append('5.9 Loseblatt und Onlineangaben nicht vermischen')
        if stand and re.match(r'(?i)^(stand\b|\d+\.\s*Lfg)',stand):
            issues.append('5.13 Stand ohne Vorsatz oder Lieferung erfassen')
        if stand and not lieferung and not online:
            issues.append('5.20 Nur Stand vorhanden. Loseblattwerk bestätigen oder fehlende Datenbank prüfen')
        if loseblatt and typ=='bookSection':
            need('5.22','editor','bookTitle')
    if typ=='journalArticle':
        need('2.1','author','title','publicationTitle','journalAbbreviation','date')
        if not item.get('pages'):
            need('2.3','extra.number')
            issues.append('2.3 Fehlende Paginierung an der Quelle bestätigen')
    elif typ=='book':
        need('3.1','title','shortTitle')
        if not loseblatt:
            need('3.1','date')
        if 'editor' not in roles:
            need('3.1','author')
    elif typ=='bookSection':
        need('4.5','author','editor','title','bookTitle','pages')
        if not loseblatt:
            need('4.5','date')
        if short:
            issues.append('4.4 Fest-, Jubiläums- oder Gedenkschrift bestätigen')
    elif typ=='document':
        need('5.4','title','author','extra.container-title','extra.part-title')
        art = item.get('type','')
        if extra.get('genre') or extra.get('type'):
            issues.append('5.6 Art im nativen Feld bestätigen, widersprechende Extra-Schlüssel prüfen')
        if art == 'Autorenkommentar':
            if 'editor' in roles:
                issues.append('5.6 Autorenkommentar und Herausgeber widersprechen einander')
            if not short:
                issues.append('5.2 Verzicht auf den Kurztitel nur bei allgemein bekanntem Werk bestätigen')
        else:
            if art:
                issues.append('5.6 Unbekannte Art. Nur Autorenkommentar oder leer zulässig')
            need('5.6','editor')
        if not online:
            if not loseblatt:
                need('5.1','date')
            if extra.get('version'):
                issues.append('5.10 Datenbank fehlt oder Onlineangaben bei Druckwerk')
        # Art 4 und Art 42 dürfen nicht als dieselbe Suchbezeichnung durchgehen.
        if any(extra.get(k) and not re.search(r'(?<!\w)'+re.escape(extra[k])+r'(?!\w)', item.get('title',''))
               for k in ('container-title','part-title')):
            issues.append('5.17 Suchbezeichnung abgleichen')
        if not short and extra.get('volume-title'):
            issues.append('5.3 Nachsatz ohne Kurztitel')
    elif typ=='case':
        need('8.10','court')
        court = item.get('court')
        number = item.get('docketNumber','')
        markers = {'source':'RIS-Justiz','collection-title':'EU','genre':'EGMR'}
        present = [k for k in markers if extra.get(k)]
        expected = {'EuGH':'EU','EuG':'EU','EGMR':'EGMR','RIS-Justiz':'RIS-Justiz'}.get(court)
        if len(present)>1 or any(extra[k]!=markers[k] for k in present) or (expected and not any(extra[k]==expected for k in present)) or (present and not expected):
            issues.append('6–9 Typ und Extra-Schlüssel abgleichen')
        if extra.get('original-title'):
            issues.append('8.11 Manuelles Grundzitat bestätigen')
        if expected=='RIS-Justiz':
            need('9.5','caseName','url')
            if not re.fullmatch('RS[0-9]{7}',number) or short or item.get('abstractNote'):
                issues.append('9.1/9.6 RS-Nummer, Stammtext und Kurztitel prüfen')
        if expected=='EU':
            need('7.8','docketNumber')
            if re.search(r'\bRs\b',number):
                issues.append('7.2 Rs weglassen')
            if extra.get('status'):
                if extra['status']!='anhängig' or item.get('reporter') or 'author' in roles:
                    issues.append('7.14 Status kollidiert mit ECLI oder SA')
            if extra.get('status')!='anhängig' or 'author' in roles:
                need('7.1','dateDecided')
                if not item.get('reporter','').startswith('ECLI:EU:'):
                    issues.append('7.8/7.18 Eigenen ECLI prüfen')
        if expected=='EGMR':
            need('8.1','dateDecided','docketNumber')
            if not extra.get('medium'):
                need('8.2','shortTitle')
            if 'author' in roles:
                need('8.7','extra.part-title')
        if 'author' in roles:
            issues.append('7.21/8.7 Rolle GA oder Sondervotum bestätigen')
        if court in ('OGH','VfGH','VwGH','BVwG','BFG'):
            need('6.1','dateDecided','docketNumber')
    elif typ=='statute':
        need('10.1','nameOfAct','publicLawNumber')
        if item.get('publicLawNumber','').startswith('ABl'):
            need('11.4','shortTitle')
    elif typ=='report':
        need('12.9','title','shortTitle')
        if 'author' in roles and re.match(r'(COM|SWD)\(',short or ''):
            issues.append('12.19–21 Vorschlag oder Mitteilung abgleichen')
    elif typ in ('webpage','blogPost','newspaperArticle'):
        need('13.2','url','accessDate','extra.source')
        if url and extra.get('source')!=re.sub('^https?://','',url):
            issues.append('13.3 Anzeigeadresse abgleichen')
        domain = {'webpage':item.get('websiteTitle'),'blogPost':item.get('blogTitle'),
                  'newspaperArticle':extra.get('container-title-short')}[typ]
        try:
            host = urlsplit(url).hostname
        except ValueError:
            host = None
            issues.append('13.3 Ungültige URL')
        if short and (not domain or domain!=host):
            issues.append('13.10 Domain prüfen')
    elif typ in ('thesis','preprint','manuscript','presentation'):
        need('13.12–15','title','shortTitle','date','presenter' if typ=='presentation' else 'author',
             {'thesis':'thesisType','preprint':'genre','manuscript':'manuscriptType','presentation':'presentationType'}[typ])
        if typ=='thesis':
            need('13.12','university')
        if typ=='preprint' and item.get('seriesNumber') and not item.get('series'):
            issues.append('13.13 Reihennummer ohne Reihe')
        if typ=='preprint' and item.get('genre')=='Preprint' and not (item.get('DOI') or url):
            issues.append('13.14 Dauerhafter Link fehlt')
    else:
        issues.append('15.5 Dokumenttyp prüfen')
    return issues


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('entwurf')
    with open(parser.parse_args().entwurf,encoding='utf-8') as f:
        batch=json.load(f)
    print(json.dumps([check(item) for item in batch],ensure_ascii=False,indent=2))
