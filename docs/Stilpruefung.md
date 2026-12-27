# WZR 1.1 – Prüfung des vollständigen Stils

[wzr.csl](../wzr.csl) mit Zotero 10.0.11, citeproc-js 1.4.61, de-DE. Die automatisierten Proben verwenden synthetische Eingaben und die Programmmodule aus dem lokalen App-Archiv. Die [Zitierregeln](../WZR.md) beschreiben die endgültige Form.

## Gemischtes Dokument

1. <i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025) 42; <i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8 (10)
2. <i>Zinn</i>, Datentest IV/2a<sup>2</sup> 43
3. OGH 1 Ob 1/20a, <i>Licht</i>, Rz 8, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>)
4. § 3 Testgesetz (TG), BGBl I 2020/1 idStF iVm Art 2 VO (EU) 2024/1 (TV), ABl L 2024/1 idF VO (EU) 2025/2
5. § 4 TG idStF; dazu COM(2020) 1 final 7
6. <i>Test</i>, Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025)
7. <i>Test</i>, Datenschutz, example.org Rz 4; siehe auch example.org/test (abgefragt 01.01.2026)
8. [FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025)

### Literaturverzeichnis

<i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8

<i>Test</i>, Fragen zum Datenschutz, https://example.org/test (Stand 01.02.2025)

<i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025)

## Abnahmefälle und Einzelprüfungen

Abweichungen sind ausdrücklich gegen den bekannten Istwert geprüft. T13 prüft hier die Neuberechnung im Prozessor. Die Aktualisierung eines Word-Dokuments ist eine eigene Prüfung.

| Fall | Soll | Ist | Ergebnis |
|---|---|---|---|
| T01 Z vor A | `<i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025); <i>Ahorn</i>, Der Datentest (2025)` | `<i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025); <i>Ahorn</i>, Der Datentest (2025)` | OK |
| T02 ZK Seite 8 | `<i>Test</i>, Wer schützt Daten? ZK 2025, 8 (8)` | `<i>Test</i>, Wer schützt Daten?, ZK 2025, 8 (8)` | Abweichung |
| T03 sofort Seite 10 | `<i>Test</i>, ZK 2025, 8 (10)` | `<i>Test</i>, ZK 2025, 8 (10)` | OK |
| T04 A–B–A–B | `<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 / <i>Zinn</i>, B, in <i>Blau</i> (Hrsg), Sammeltest (2025) 11 / <i>Zinn</i> in <i>Blau</i> 1 / <i>Zinn</i> in <i>Blau</i> 11` | `<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 / <i>Zinn</i>, B, in <i>Blau</i> (Hrsg), Sammeltest (2025) 11 / <i>Zinn</i> in <i>Blau</i> 1 / <i>Zinn</i> in <i>Blau</i> 11` | OK |
| T05 Stufe 3 | `<i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 4 Rz 2 / <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 8 Rz 2 / <i>Rot</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 9 Rz 2 / <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026) Art 4 Rz 2 / <i>Test</i> in <i>Blau</i>, TR Art 4 Rz 2` | `<i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 4 Rz 2 / <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 8 Rz 2 / <i>Rot</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 9 Rz 2 / <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026) Art 4 Rz 2 / <i>Test</i> in <i>Blau</i>, TR Art 4 Rz 2` | OK |
| T05 LV vor Schlussprüfung | `<i>Blau</i> (Hrsg), Testrecht (2025) / <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026)` | `<i>Blau</i> (Hrsg), Testrecht (2025) / <i>Blau</i> (Hrsg), Testrecht (2025) / <i>Blau</i> (Hrsg), Testrecht (2025) / <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026)` | Abweichung |
| T06 Absatz 8 | `OGH 1 Ob 1/20a, Rz 8, SZ 2020/1` | `OGH 1 Ob 1/20a, Rz 8, SZ 2020/1` | OK |
| T07 T1, T3 | `RIS-Justiz RS0000001 [T1, T3]` | `RIS-Justiz RS0000001 [T1, T3]` | OK |
| T08 erstes und weiteres Zitat | `§ 3 Testgesetz (TG), BGBl I 2020/1 idStF / § 3 TG idStF` | `§ 3 Testgesetz (TG), BGBl I 2020/1 idStF / § 3 TG idStF` | OK |
| T09 Material | `COM(2020) 1 final 7` | `COM(2020) 1 final 7` | OK |
| T10 beide Nennungen | `example.org/test (abgefragt 01.01.2026) / example.org/test (abgefragt 01.01.2026)` | `example.org/test (abgefragt 01.01.2026) / example.org/test (abgefragt 01.01.2026)` | OK |
| T11 Web kurz | `<i>Test</i>, Datenschutz, example.org Rz 3` | `<i>Test</i>, Datenschutz, example.org Rz 3` | OK |
| T12 Ton | `[FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025)` | `[FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025)` | OK |
| T13 nach Entfernen im Prozessor | `<i>Ahorn</i>, Der Datentest (2025) 2` | `<i>Ahorn</i>, Der Datentest (2025) 2` | OK |
| T13 dritte Nennung | `<i>Ahorn</i>, Datentest 3` | `<i>Ahorn</i>, Datentest 3` | OK |
| T14 LV | `<i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8 / <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1` | `<i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8 / <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1` | OK |
| 1.2 verschiedene Titel | `<i>Anna Gleich</i>, Titel N1 (2025); <i>B. Gleich</i>, Titel N2 (2025); <i>Anton Gleich</i>, Titel N3 (2025)` | `<i>Anna Gleich</i>, Titel N1 (2025); <i>B. Gleich</i>, Titel N2 (2025); <i>Anton Gleich</i>, Titel N3 (2025)` | OK |
| 2.3 Nummer | `<i>Test</i>, Wer schützt Daten? ZK 2025/47` | `<i>Test</i>, Wer schützt Daten?, ZK 2025/47` | Abweichung |
| 2.6 FN | `<i>Test</i>, ZK 2025, 8 (FN 32)` | `<i>Test</i>, ZK 2025, 8 (FN 32)` | OK |
| 2.6 mehrere Seiten | `<i>Test</i>, ZK 2025, 8 (8 f, 12 ff)` | `<i>Test</i>, ZK 2025, 8 (8 f, 12 ff)` | OK |
| 3.6 Rn frei | `<i>Ahorn</i>, Der Datentest (2025) Rn 3.58 FN 32` | `<i>Ahorn</i>, Der Datentest (2025) Rn 3.58 FN 32` | OK |
| 4.3 gegliedert | `<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 Rz 42` | `<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 Rz 42` | OK |
| 5.12 Online | `<i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 4 Rz 12 (Stand 10/2018, example.org)` | `<i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 4 Rz 12 (Stand 10/2018, example.org)` | OK |
| 6.3 ohne Stelle | `OGH 1 Ob 1/20a, SZ 2020/1` | `OGH 1 Ob 1/20a, SZ 2020/1` | OK |
| 6.14 Seite mit f | `BGH I ZR 1/20, BGHZ 99, 7 (12 f)` | `BGH I ZR 1/20, BGHZ 99, 7 (12 f)` | OK |
| 8.12 Rn als Abschnitt | `BGH I ZR 1/20, Rn 8, BGHZ 99, 7` | `BGH I ZR 1/20, Rn 8, BGHZ 99, 7` | OK |
| 7.1 kein Fallname | `EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8` | `EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8` | OK |
| 7.8 Pflichtfelder | `[FEHLER – Gericht fehlt] [FEHLER – Geschäftszahl fehlt], ECLI:EU:C:2020:1` | `[FEHLER – Gericht fehlt] [FEHLER – Geschäftszahl fehlt], ECLI:EU:C:2020:1` | OK |
| 8.11 freie Stelle | `TestGH, <i>Fall</i> [2020], Rn 5` | `TestGH, <i>Fall</i> [2020], Rn 5` | OK |
| 13.2 fehlende URL | `[FEHLER – URL fehlt] (abgefragt 01.01.2026)` | `[FEHLER – URL fehlt] (abgefragt 01.01.2026)` | OK |
| 13.2 fehlende Abfrage | `example.org/test ([FEHLER – Abfragedatum fehlt])` | `example.org/test ([FEHLER – Abfragedatum fehlt])` | OK |
| 15.5 ohne Metadaten | `[FEHLER – Dokumenttyp prüfen]` | `[FEHLER – Dokumenttyp prüfen]` | OK |
| 1.6 Präfix und Suffix | `Vgl <i>Ahorn</i>, Der Datentest (2025) 8 mwN` | `Vgl <i>Ahorn</i>, Der Datentest (2025) 8 mwN` | OK |

## Ausgabe der [Testeinträge](../tests/faelle.mjs)

Jeder Eintrag beginnt in einem frischen Prozessor. Die unmittelbare Wiederholung und das spätere Zitat nach einem fremden Nachweis müssen übereinstimmen. Der Test prüft Einschluss bzw Ausschluss gesondert. Die Tabelle dokumentiert den gemessenen Stand für künftige Vergleiche. Weitere RTF-Proben prüfen Auflage, Version, Glossatoren und ein leeres Verzeichnis.

| ID | Stelle | Erstzitat | Sofort und später | Literaturverzeichnis |
|---|---|---|---|---|
| Z | page 8 | <i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025) 8 | <i>Zinn</i>, Datentest IV/2a<sup>2</sup> 8 | <i>Zinn</i>, Der Datentest IV/2a<sup>2</sup> (2025) |
| A | page 8 | <i>Ahorn</i>, Der Datentest (2025) 8 | <i>Ahorn</i>, Datentest 8 | <i>Ahorn</i>, Der Datentest (2025) |
| Hrsg | page 8 | <i>Blau</i> (Hrsg), Der Datentest (2025) 8 | <i>Blau</i>, Datentest 8 | <i>Blau</i> (Hrsg), Der Datentest (2025) |
| Studie | page 8 | <i>Institut Beispiel</i>, Der Datentest (2025) 8 | <i>Institut Beispiel</i>, Datentest 8 | <i>Institut Beispiel</i>, Der Datentest (2025) |
| OhneKurz | page 8 | <i>Test</i>, Der Datentest (2025) 8 | <i>Test</i>, [FEHLER – Kurztitel fehlt] 8 | <i>Test</i>, Der Datentest (2025) |
| N4 | page 8 | <i>AEins</i>/<i>AZwei</i>/<i>ADrei</i>/<i>AVier</i>, A, in <i>EEins</i>/<i>EZwei</i>/<i>EDrei</i> (Hrsg), Sammeltest (2025) 1 (8) | <i><i>AEins</i> <span style="font-style:normal;">et al</span></i> in <i>EEins</i>/<i>EZwei</i>/<i>EDrei</i> 1 (8) | <i>AEins</i>/<i>AZwei</i>/<i>ADrei</i>/<i>AVier</i>, A, in <i>EEins</i>/<i>EZwei</i>/<i>EDrei</i> (Hrsg), Sammeltest (2025) 1 |
| H4 | page 8 | <i>AEins</i>/<i>AZwei</i>/<i>ADrei</i>, A, in <i>EEins</i>/<i>EZwei</i>/<i>EDrei</i>/<i>EVier</i> (Hrsg), Sammeltest (2025) 1 (8) | <i>AEins</i>/<i>AZwei</i>/<i>ADrei</i> in <i><i>EEins</i> <span style="font-style:normal;">et al</span></i> 1 (8) | <i>AEins</i>/<i>AZwei</i>/<i>ADrei</i>, A, in <i>EEins</i>/<i>EZwei</i>/<i>EDrei</i>/<i>EVier</i> (Hrsg), Sammeltest (2025) 1 |
| N1 | page 8 | <i>Gleich</i>, Titel N1 (2025) 8 | <i>Gleich</i>, Datentest 8 | <i>Gleich</i>, Titel N1 (2025) |
| N2 | page 8 | <i>Gleich</i>, Titel N2 (2025) 8 | <i>Gleich</i>, Datentest 8 | <i>Gleich</i>, Titel N2 (2025) |
| N3 | page 8 | <i>Gleich</i>, Titel N3 (2025) 8 | <i>Gleich</i>, Datentest 8 | <i>Gleich</i>, Titel N3 (2025) |
| ZK | page 8 | <i>Test</i>, Wer schützt Daten?, ZK 2025, 8 (8) | <i>Test</i>, ZK 2025, 8 (8) | <i>Test</i>, Wer schützt Daten?, ZK 2025, 8 |
| Nummer | page 8 | <i>Test</i>, Wer schützt Daten?, ZK 2025/47 (8) | <i>Test</i>, ZK 2025/47 (8) | <i>Test</i>, Wer schützt Daten?, ZK 2025/47 |
| Vorrang | page 8 | <i>Test</i>, Wer schützt Daten?, ZK 2025, 8 (8) | <i>Test</i>, ZK 2025, 8 (8) | <i>Test</i>, Wer schützt Daten?, ZK 2025, 8 |
| Heft | page 8 | <i>Test</i>, Wer schützt Daten?, ZK 2025, [FEHLER – Fundstelle fehlt] (8) | <i>Test</i>, ZK 2025, [FEHLER – Fundstelle fehlt] (8) | <i>Test</i>, Wer schützt Daten?, ZK 2025, [FEHLER – Fundstelle fehlt] |
| Lang | page 8 | <i>Test</i>, Wer schützt Daten?, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8 (8) | <i>Test</i>, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8 (8) | <i>Test</i>, Wer schützt Daten?, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8 |
| Glosse | page 8 | <i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8 (8) | <i>Apfel</i>, ZK 2025, 8 (8) | <i>Apfel</i>, Anm zu OGH 1 Ob 1/20a, ZK 2025, 8 |
| Rez | page 8 | <i>Test</i>, Rezension zu Test, Probe!, ZK 2025, 8 (8) | <i>Test</i>, ZK 2025, 8 (8) | <i>Test</i>, Rezension zu Test, Probe!, ZK 2025, 8 |
| KA | page 8 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 (8) | <i>Zinn</i> in <i>Blau</i> 1 (8) | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 |
| KB | page 12 | <i>Zinn</i>, B, in <i>Blau</i> (Hrsg), Sammeltest (2025) 11 (12) | <i>Zinn</i> in <i>Blau</i> 11 (12) | <i>Zinn</i>, B, in <i>Blau</i> (Hrsg), Sammeltest (2025) 11 |
| FS | page 8 | <i>Zinn</i>, A, in FS Probe II (2025) 1 (8) | <i>Zinn</i> in FS Probe II 1 (8) | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 |
| GedS | page 8 | <i>Zinn</i>, A, in GedS Probe (2025) 1 (8) | <i>Zinn</i> in GedS Probe 1 (8) | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) 1 |
| Par | paragraph 8 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 Rz 8 | <i>Zinn</i> in <i>Blau</i><sup>2</sup> § 12 Rz 8 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 |
| Kap | paragraph 8 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) Kap 2 Rz 8 | <i>Zinn</i> in <i>Blau</i> Kap 2 Rz 8 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) Kap 2 |
| K4 | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 4 Rz 2 | <i>Test</i> in <i>Blau</i>, TR Art 4 Rz 2 | <i>Blau</i> (Hrsg), Testrecht (2025) |
| K8 | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 8 Rz 2 | <i>Test</i> in <i>Blau</i>, TR Art 8 Rz 2 | <i>Blau</i> (Hrsg), Testrecht (2025) |
| K9 | page Rz 2 | <i>Rot</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 9 Rz 2 | <i>Rot</i> in <i>Blau</i>, TR Art 9 Rz 2 | <i>Blau</i> (Hrsg), Testrecht (2025) |
| K2 | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026) Art 4 Rz 2 | <i>Test</i> in <i>Blau</i>, TR<sup>2</sup> StGB Art 4 Rz 2 | <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026) |
| Leer | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>4</sup> (2025) Art 4 Rz 2 | <i>Test</i> in <i>Blau</i><sup>4</sup> Art 4 Rz 2 | <i>Blau</i> (Hrsg), Testrecht<sup>4</sup> (2025) |
| ON | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 4 Rz 2 (Stand 10/2018, example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>1.10</sup> Art 4 Rz 2 (Stand 10/2018) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| ON0 | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht Art 4 Rz 2 (example.org) | <i>Test</i> in <i>Blau</i>, TR Art 4 Rz 2 | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| ON2 | page Rz 2 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> Vor § 16 Rz 2 (example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>2</sup> Vor § 16 Rz 2 | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| AT | paragraph 8 | OGH 1 Ob 1/20a, Rz 8, SZ 2020/1 | OGH 1 Ob 1/20a, Rz 8, SZ 2020/1 | – |
| Kette | paragraph 8 | OGH 1 Ob 1/20a, <i>Licht</i>, Rz 8, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) | OGH 1 Ob 1/20a, <i>Licht</i>, Rz 8, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) | – |
| Senat | paragraph 8 | OGH verstSen 04.03.2020, 1 Ob 1/20a, Rz 8 | OGH verstSen 04.03.2020, 1 Ob 1/20a, Rz 8 | – |
| Rollen | paragraph 8 | OGH 04.03.2020, 1 Ob 1/20a, Rz 8 | OGH 04.03.2020, 1 Ob 1/20a, Rz 8 | – |
| EU | paragraph 8 | EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8 | EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8 | – |
| EU0 | paragraph 8 | EuGH C-1/20, [FEHLER – ECLI fehlt], Rn 8 | EuGH C-1/20, [FEHLER – ECLI fehlt], Rn 8 | – |
| Anhang | – | EuG T-8/25 (anhängig) | EuG T-8/25 (anhängig) | – |
| Verb | paragraph 8 | EuGH C-1/20 bis C-3/20, <i>Test ua</i>, ECLI:EU:C:2020:1, Rn 8, ZK 2020, 7 (<i>Test</i>) | EuGH C-1/20 bis C-3/20, <i>Test ua</i>, ECLI:EU:C:2020:1, Rn 8, ZK 2020, 7 (<i>Test</i>) | – |
| GA | paragraph 8 | Ergänzende SA GA <i>Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 8 | Ergänzende SA GA <i>Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 8 | – |
| GA0 | paragraph 8 | SA GA <i>Test</i> zu EuGH C-1/20, [FEHLER – ECLI fehlt], Rn 8 | SA GA <i>Test</i> zu EuGH C-1/20, [FEHLER – ECLI fehlt], Rn 8 | – |
| EGMR | paragraph 8 | EGMR 04.03.2020 (GK), 123/20, <i>Probe/AT</i>, Rn 8 | EGMR 04.03.2020 (GK), 123/20, <i>Probe/AT</i>, Rn 8 | – |
| SV | paragraph 8 | Diss Op <i>Test</i> zu EGMR 04.03.2020, 123/20, <i>Probe/AT</i>, Rn 8 | Diss Op <i>Test</i> zu EGMR 04.03.2020, 123/20, <i>Probe/AT</i>, Rn 8 | – |
| Adv | paragraph 8 | EGMR Adv Op 04.03.2020, 123/20, Rn 8 | EGMR Adv Op 04.03.2020, 123/20, Rn 8 | – |
| DE | section Rn 8 | BGH I ZR 1/20, Rn 8, BGHZ 99, 7 | BGH I ZR 1/20, Rn 8, BGHZ 99, 7 | – |
| INT | section Rn 8 | TestGH, Rn 8 | TestGH, Rn 8 | – |
| EFTA | section Rn 8 | EFTA-GH 04.03.2020, E-1/20, Rn 8 | EFTA-GH 04.03.2020, E-1/20, Rn 8 | – |
| Manuell | section Rn 8 | TestGH, <i>Fall</i> [2020], Rn 8 | TestGH, <i>Fall</i> [2020], Rn 8 | – |
| RIS | page T1, T3 | RIS-Justiz RS0000001 [T1, T3] | RIS-Justiz RS0000001 [T1, T3] | – |
| TG | page § 3 | § 3 Testgesetz (TG), BGBl I 2020/1 idStF | § 3 TG idStF | – |
| VO | page Art 2 | Art 2 VO (EU) 2024/1 (TV), ABl L 2024/1 idF VO (EU) 2025/2 | Art 2 TV idF VO (EU) 2025/2 | – |
| Vertrag | page Art 2 | Art 2 Testvertrag (TV), ABl C 2016/1, 2 | Art 2 TV | – |
| VR | page Art 2 | Art 2 Testkonvention (TK), BGBl III 2020/1 | Art 2 TK | – |
| RV | page 7 | ErläutRV 1 BlgNR 27. GP 7 | ErläutRV 1 BlgNR 27. GP 7 | – |
| SN | page 7 | <i>Institut Beispiel</i>, 1/SN-1/ME 27. GP 7 | <i>Institut Beispiel</i>, 1/SN-1/ME 27. GP 7 | – |
| COM | page 7 | COM(2020) 1 final 7 | COM(2020) 1 final 7 | – |
| SWD | page 7 | SWD(2020) 2 final 7 | SWD(2020) 2 final 7 | – |
| Web | – | example.org/test (abgefragt 01.01.2026) | example.org/test (abgefragt 01.01.2026) | – |
| WebK | paragraph 3 | <i>Test</i>, Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025) | <i>Test</i>, Datenschutz, example.org Rz 3 | <i>Test</i>, Fragen zum Datenschutz, https://example.org/test (Stand 01.02.2025) |
| Anonym | paragraph 3 | Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025) | Datenschutz, example.org Rz 3 | – |
| Blog | paragraph 3 | <i>Institut Beispiel</i>, Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025) | <i>Institut Beispiel</i>, Datenschutz, example.org Rz 3 | <i>Institut Beispiel</i>, Fragen zum Datenschutz, https://example.org/test (Stand 01.02.2025) |
| Zeitung | paragraph 3 | <i>Test</i>, Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025) | <i>Test</i>, Datenschutz, example.org Rz 3 | <i>Test</i>, Fragen zum Datenschutz, https://example.org/test (Stand 01.02.2025) |
| Diss | page 8 | <i>Test</i>, Der Datentest (Diss Testuniversität 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Diss Testuniversität 2025) |
| WP | page 8 | <i>Test</i>, Der Datentest (Working Paper 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Working Paper 2025) |
| Reihe | page 8 | <i>Test</i>, Der Datentest (Test Papers 14/2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Test Papers 14/2025) |
| Pre | page 8 | <i>Test</i>, Der Datentest (Preprint 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Preprint 2025) https://doi.org/10.0000/probe |
| MS | page 8 | <i>Test</i>, Der Datentest (unveröffentlichtes Manuskript 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (unveröffentlichtes Manuskript 2025) |
| Rede | – | <i>Test</i>, Der Datentest (Vortrag, Wien 15.05.2025) | <i>Test</i>, Datentest | <i>Test</i>, Der Datentest (Vortrag, Wien 15.05.2025) |
| Ton | – | [FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025) | [FEHLER – Dokumenttyp prüfen] <i>Test</i>, Testton (2025) | – |
| RisNotiz | page T1, T3 | RIS-Justiz RS0000001 [T1, T3] | RIS-Justiz RS0000001 [T1, T3] | – |
| Fremd | – | [FEHLER – Dokumenttyp prüfen] Sonstiges Dokument | [FEHLER – Dokumenttyp prüfen] Sonstiges Dokument | – |
| Autorenlos | – | Häufige Fragen, example.org/test (abgefragt 01.01.2026) | Häufige Fragen, example.org/test (abgefragt 01.01.2026) | – |
| OhneK | – | <i>Institut Beispiel</i>, Häufige Fragen, example.org/test (abgefragt 01.01.2026) | <i>Institut Beispiel</i>, Häufige Fragen, example.org/test (abgefragt 01.01.2026) | <i>Institut Beispiel</i>, Häufige Fragen, https://example.org/test (abgefragt 01.01.2026) |
| Eigen | page Rz 2 | <i>Test</i> in <i>Test</i> (Hrsg), Testrecht (2025) Art 4 Rz 2 | <i>Test</i> in <i>Test</i>, TR Art 4 Rz 2 | <i>Test</i> (Hrsg), Testrecht (2025) |
| Reihe0 | page 8 | <i>Test</i>, Der Datentest (Test Papers 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Test Papers 2025) |
| PreURL | page 8 | <i>Test</i>, Der Datentest (Preprint 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Preprint 2025) https://example.org/pre |
