# WZR in Zotero erfassen

Leonhard Winkelbauer, WZR Version 1.1 vom 27.12.2026. Geprüft mit Zotero 10.0.11, Schema 44. Lizenziert unter [CC BY 4.0](LICENSE.md).

DOI [10.5281/zenodo.25685116](https://doi.org/10.5281/zenodo.25685116)

Die [WZR](WZR.md) bestimmen die endgültige Form. Die Beispiele sind synthetisch und zeigen das Zitierziel. Der [Stil](wzr.csl) erzeugt die Nachweise. [Grundfälle](docs/Stilpruefung.md) und [Sonderfälle](docs/Sonderfaelle.md) dokumentieren die Ausgabe vor der Schlussprüfung.

## Einstieg

Den Stil in Zotero über die Zitiereinstellungen hinzufügen. In den Zotero-Dokumenteinstellungen der Textverarbeitung „Wiener Zitierregeln (WZR)“ und Fußnoten auswählen. Die umbenannte Fassung hat eine eigene Stil-ID. Bei älteren Dokumenten den Stilwechsel zuerst an einer Kopie erproben. Nach jeder Umstellung die erste Nennung, die Folgeform und das Literaturverzeichnis prüfen. Eine digitale Fassung und die gedruckte Ausgabe desselben Werks nur dann getrennt behandeln, wenn tatsächlich verschiedene Fassungen zitiert werden.

## 1 Vor der Eingabe

1. Die Publikationsform wählen. Ein als PDF bezogenes Buch bleibt ein Buch. Ein digital abgerufener Druckkommentar bleibt ein klassischer Kommentar.
2. Personen einzeln in der richtigen Rolle und Reihenfolge mit Vor- und Nachnamen erfassen. Institutionen im Einfeldmodus. Alle Beteiligten eintragen, auch ab vier Personen. Keine Formatzeichen, „Hrsg“ oder „et al“ ergänzen. Vornamen vollständig erfassen. Bei gleichem Nachnamen erscheinen Initialen, bei gleichen Initialen nur für die betroffenen Personen die Vornamen, etwa *Anna Gleich*, *Anton Gleich* und *B. Gleich* (1.2, 14.3).
3. **Extra** nur bei den unten genannten Typen ergänzen. Pro Angabe eine eigene Zeile am Anfang, Schlüssel genau wie angegeben, danach Doppelpunkt und Leerzeichen. Keine Anführungszeichen. Leere Zeilen mit Schlüsseln weglassen. Schon belegte Schlüssel vorab prüfen. Keine Tags zur Formatsteuerung.
4. Eine konkrete Seite, Rz, Rn oder andere Stelle erst beim Zitieren in Word angeben. Die folgenden Beispiele für freie Eingaben verwenden das Locator-Feld „Seite“ ohne automatisch gedruckte Bezeichnung. Im geprüften Dialog entsprechen Page, Paragraph, Note und Section den Eingaben Seite, Absatz, Fußnote und Abschnitt. Absatz erzeugt üblicherweise Rz, bei EU-Gerichten und EGMR Rn. Fußnote erzeugt bei Literatur FN. Für abweichende Bezeichnungen den vollständigen Verweis frei eingeben. Die Tabelle zum jeweiligen Typ geht vor. Bei getrennten Feldern den Strichpunkt vor dem Zusatz zum nächsten selbständigen Beleg selbst setzen, etwa „A; anders B“ oder „A; dazu B“ (1.6). Bei „A iVm B“ bilden die Normen einen gemeinsamen Verweis (10.5, 11.10). Keinen Punkt im Datensatz anhängen.

In den Tabellen stehen erforderliche Angaben vor den Ergänzungen. Ein fehlender Pflichtwert ist vor der Verwendung zu klären. Hinweise in eckigen Klammern sind Suchhilfen im Zitat. „LV“ bezeichnet das gemeinsame Literaturverzeichnis nach 14.

Vollständige Datumsangaben erscheinen als TT.MM.JJJJ (1.7). Bei Freitext wie dem Stand eines Onlinekommentars die Datumsform selbst eingeben. Fehlende Tage oder Monate nicht ergänzen. Ein Datum im amtlichen Titel bleibt unverändert (11.7).

## 2–4 Literatur

Bei allen paginierten Beiträgen im Feld „Seiten“ **nur die Anfangsseite** eintragen, auch bei Fest-, Gedenk- und Jubiläumsschriften, Entscheidungsbesprechungen und Rezensionen. Das gilt auch beim Import. Die konkrete Zitatstelle gehört in Word (2.4–6, 4.1–3).

| Eintragsart und Erkennung | Pflichtangaben und Beispiel | Ergänzungen, Fehler und Word |
|---|---|---|
| Zeitschriftenartikel (2, 6.21) | Autor, Titel, Publikation, Zeitschriften-Abkürzung, Datum, Seiten. Etwa Test, Wer schützt Daten?, Zeitschrift für Kunstfälle, ZK, 2025, 8 | Ausgabe = Heft. Ohne Paginierung nur nach Prüfung statt der Anfangsseite in Extra `number: 47`. Keine Heftnummer als Ersatz. Fehlende Abkürzung ergibt [FEHLER – Zeitschriftenabkürzung fehlt]. Automatische Zeitschriftenabkürzungen für die Prüfung ausschalten. |
| Buch (3, 12.22) | Autor oder bei reinem Herausgeberwerk Herausgeber, Titel, Kurztitel, Datum. Etwa Zinn, Der Datentest, Datentest, 2025 | Band `IV/2a`, Auflage `2`. Erste Auflage leer lassen. Verlag, Ort, ISBN und Gesamtseiten als Metadaten. Fehlende Kurzform ergibt im Folgezitat [FEHLER – Kurztitel fehlt]. Auch Studien und publizierte Dissertationen. Autorenkommentare unter 5. |
| Buchteil (4) | Autor, Titel des Beitrags, Herausgeber, Buchtitel, Datum, Seiten. Etwa Zinn, A, Blau, Sammeltest, 2025, 1 | Kurztitel **leer**. Auflage wie beim Buch. Bei Gliederung statt der Anfangsseite `§ 12` oder `Kap 2` im selben Feld. Fehlende Herausgeber bzw Buchtitel werden dort gemeldet, wo sie erscheinen müssten. |
| Buchteil mit Kurztitel (4.4–4.6) | Alle Daten wie beim Buchteil und die vollständige Kurzbezeichnung `FS Probe II`, `GedS Probe` oder Jubiläumsbezeichnung | Jeder Kurztitel aktiviert die Sonderform. Automatisch importierte Beitragskurztitel prüfen. Herausgeber und Buchtitel bleiben für das LV nötig. |

Alle vier Formen kommen ins LV, jeweils lang ohne konkrete Stelle, bei Beiträgen nur mit Anfangsseite oder Gliederung. Festschriften im LV mit Herausgebern und Buchtitel. Glossen und Rezensionen mit zitierfertigem Titel wie „Anm zu OGH 1 Ob 1/20a“ oder „Rezension zu Test, Probe“. Einen eigenen Glosseneintrag nur auf Wunsch anlegen und gegebenenfalls mit der Entscheidung verknüpfen.

| Word-Eingabe | Erstzitat → weiteres Zitat einschließlich Sofortwiederholung |
|---|---|
| Seite 8, danach 10 | *Test*, Wer schützt Daten? ZK 2025, 8 (8) → *Test*, ZK 2025, 8 (10) |
| Seite 42 | *Zinn*, Der Datentest IV/2a² (2025) 42 → *Zinn*, Datentest IV/2a² 42 |
| Seite 5 | *Zinn*, A, in *Blau* (Hrsg), Sammeltest (2025) 1 (5) → *Zinn* in *Blau* 1 (5) |
| frei `Rz 42` | *Zinn*, A, in *Blau* (Hrsg), Sammeltest² (2025) § 12 Rz 42 → *Zinn* in *Blau*² § 12 Rz 42 |
| Seite 5 | *Zinn*, A, in FS Probe II (2025) 1 (5) → *Zinn* in FS Probe II 1 (5) |

Für 2.4–2.6 mehrere Stellen gemeinsam eingeben, etwa `8 f, 12 ff`, `8–12`, `8 FN 32` oder `Rz 15 FN 32`. Bezeichnungen nur einmal. Das Komma nach Frage- oder Rufzeichen bei der Schlussprüfung beachten.

## 5 Kommentare und Loseblattwerke

**Dokument** je Bestimmung, Team und zitierter Fassung. Bei Herausgeberkommentaren die Bearbeiter als Autoren, die Herausgeber separat erfassen, auch bei Personenidentität. „Art“ bleibt leer. Titel für die Suche mit Werk und Bestimmung bilden, etwa `Testrecht – Art 4`. Damit der Bearbeiter auch bei eingebetteten Quellen sichtbar ist, kann der Titel `Prüfer – Testwerk – Art 6` lauten. Bei mehreren Fassungen Auflage, Version bzw Stand zur Unterscheidung im Suchtitel ergänzen. Der Titel wird im Nachweis aus den getrennten Angaben ersetzt. Kurztitel `TR` oder bei bekannter Kurzform bewusst leer lassen.

Klassisch (5.1–5.8) mit Datum `2025`. Für die zweite Auflage sieht Extra so aus.

```text
container-title: Testrecht
part-title: Art 4
edition: 2
```

Die ersten beiden Zeilen sind immer erforderlich. Die Bestimmung kann auch „Vor § 16“, „Einl“ oder „Vorbem zu Art 4 bis 8“ lauten. Auflage ab 2 ergänzen. Für „WK² StGB“ den Kurztitel WK und zusätzlich `volume-title: StGB` eintragen. Bei allgemein bekannten Kommentaren darf der Kurztitel nach 5.2 entfallen.

**Autorenkommentar (5.6)** Für Druck, Online und Loseblatt „Art“ exakt mit `Autorenkommentar` befüllen, alle Werkautoren als Autoren eintragen und die Herausgeber leer lassen. Ohne „Art“ erwartet der Stil Herausgeber. Bei „Art“ und Herausgebern zugleich erscheint eine Fehlermeldung. Der Stil erkennt nur die Belegung von „Art“. Fremde Werte einschließlich alter Auflagenangaben vor der Verwendung prüfen. Keine automatische Umstellung vorhandener Bücher.

*Zinn*, Testrecht³ (2025) § 15 Rz 2 → *Zinn*, TR³ § 15 Rz 5. Bei allgemein bekanntem Werk auch *Zinn*³ § 15 Rz 5.

Eigenständiger Onlinekommentar (5.4, 5.9–5.18) mit vollständiger URL, sofern vorhanden. Extra enthält zusätzlich zwingend die Datenbank in `medium`. Beispiel mit freiwilliger Version und Stand

```text
container-title: Testrecht
part-title: Art 4
medium: example.org
version: 1.10
status: 10/2026
```

Stand ohne „Stand“ in der Genauigkeit der Quelle erfassen, auch `01.10.2018` oder `2018`. Ohne Stand nur die Datenbank. Ohne Version gegebenenfalls Auflage. Kein automatisches Abfragedatum.

- Word erhält nur `Abs 2 Rz 12`, `Rn 3` oder gar keine Stelle. Art 4 bleibt in Zotero. Im Zitierdialog die Artikelnummer voranstellen, etwa `Art 4 Testrecht Test` bzw `Art 8 Testrecht Test`. Eine Zahl am Ende grenzte die Treffer im Test nicht ein. Gewählte Fassung in der Vorschau prüfen (5.17).
- Klassisch ergibt sich *Test* in *Blau* (Hrsg), Testrecht² (2025) Art 4 Rz 12 → *Test* in *Blau*, TR² Art 4 Rz 12.
- Online ergibt sich *Test* in *Blau* (Hrsg), Testrecht<sup>1.10</sup> Art 4 Rz 12 (Stand 10/2026, example.org) → *Test* in *Blau*, TR<sup>1.10</sup> Art 4 Rz 12 (Stand 10/2026).
- Im Folgezitat und bei direkter Wiederholung bleibt der Stand erhalten. Die Datenbank entfällt immer. Ohne Stand entfällt im Folgezitat die ganze Klammer.

### Loseblattwerke (5.19–5.22)

Auch bei Datenbankzugang zum Loseblattwerk die URL getrennt aufbewahren. `medium` und `version` leer lassen. Kein Jahr des Grundwerks im Nachweis. Beispiel für „Art“ = `Autorenkommentar`, Autor Zinn, Kurztitel TR und Titel `Testrecht – § 15 – 42. Lfg`

```text
container-title: Testrecht
part-title: § 15
edition: 3
supplement-number: 42
status: 10/2026
```

Die Nummer der Lieferung ohne Punkt und ohne „Lfg“ eintragen. `status` enthält den Stand des zitierten Teils wie beim Onlinekommentar. Eine fehlende Angabe weglassen. Bei alleinigem Stand ohne Datenbank die Publikationsform prüfen. Bei Büchern und Beiträgen ist `status` für diesen Bearbeitungsstand reserviert. Fehlen beide Angaben, ist eine automatische Erkennung nicht möglich. Dann das Werk anhand der Quelle prüfen und den Verzeichniseintrag bei der Schlussprüfung ergänzen. Für Loseblattwerke ohne kommentierte Norm die passende Buch- oder Beitragsform mit den beiden letzten Extra-Zeilen verwenden.

*Zinn*, Testrecht³ § 15 Rz 2 (42. Lfg, Stand 10/2026) → *Zinn*, TR³ § 15 Rz 5 (42. Lfg, Stand 10/2026). Im LV *Zinn*, Testrecht³ (Loseblattwerk).

### Schlussprüfung (5.8, 5.15, 5.18 und 5.22)

Zotero gibt zunächst je Eintrag ein Langzitat und einen LV-Eintrag aus. Je Werk und Auflage die erste Langform behalten. Online je Datenbank und Version, ersatzweise je Datenbank und Auflage, einmal lang zitieren. Ein anderer Stand oder eine andere Lieferung allein genügt dafür nicht. Auch beim Kürzen Stand und Lieferung beibehalten. Im LV je Werk und Auflage unter den Herausgebern mit „(Hrsg)“ oder unter den Werkautoren zusammenführen, online nur je Werk und Datenbank. Verschiedene Fassungen getrennt erfassen.

## 6–9 Gerichtsentscheidung

Die deutschen Feldnamen in Schema 44 lauten **Titel** (Fallname zur Suche), **Gericht**, **Aktenzeichen** (Geschäftszahl bzw Beschwerdenummer), **Entscheidungsdatum**, **Entscheidungssammlung** (vollständiger ECLI), **Kurztitel** (einziger auszugebender Name), **Zusammenfassung** (ausgewählte Fundstellenkette) und **URL** (echter Link). Gericht möglichst unverändert lassen. Datum und Link soweit verfügbar speichern. Leerer Kurztitel führt nie zum Fallnamen. Alle Nachweise werden vollständig wiederholt und bleiben außerhalb des LV.

| Fall | Eingabe einschließlich Extra | Word und Soll |
|---|---|---|
| Österreich (6) | Gericht, Datum, Geschäftszahl. OGH, 04.03.2020, 1 Ob 1/20a. Optional `section: verstSen`. Zusammenfassung etwa `SZ 2020/1` | Ohne Stelle → OGH 1 Ob 1/20a, SZ 2020/1. Absatz 8 → OGH 1 Ob 1/20a, Rz 8, SZ 2020/1. Ohne Kette OGH 04.03.2020, 1 Ob 1/20a |
| EU (7.1–7.16) | `collection-title: EU`, Gericht, Aktenzeichen ohne „Rs“, Datum, vollständiger ECLI. Optional Kurztitel und Anmerkungen. Verbundene Sachen samt „bis“ oder „und“ in einem Feld | Absatz 8 → EuGH C-1/20, ECLI:EU:C:2020:1, Rn 8. Ohne ECLI Fehlermeldung. Fehlendes Gericht oder Aktenzeichen ebenfalls melden |
| Anhängig (7.14) | EU-Zeile und zusätzlich `status: anhängig`, Gericht, Aktenzeichen, optional Name. Kein Entscheidungs-ECLI | EuG T-8/25 (anhängig). Verfahrensstand später prüfen |
| Schlussanträge (7.17–7.22) | EU-Zeile, Autor = GA, Gericht, Aktenzeichen, eigener ECLI, Datum der SA, URL. Optional `part-title: Ergänzende` | Ergänzende SA GA *Test* zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 8. Fehlender eigener ECLI ist ein Fehler |
| EGMR (8.1–8.9) | `genre: EGMR`, Gericht, Datum, Beschwerdenummer, Kurztitel mit Staat. Optional `section: GK`, Fundstellen, ECLI als Metadatum | EGMR 04.03.2020 (GK), 123/20, *Probe/AT*, Rn 8 |
| Sondervotum (8.7) | EGMR-Daten, Autor und `part-title: Diss Op` bzw passende englische Kurzform | Diss Op *Test* zu EGMR 04.03.2020, 123/20, *Probe/AT*, Rn 8. Stelle des Votums |
| Gutachten (8.9) | EGMR-Zeile und `medium: Adv Op`, Datum und Nummer. Kurztitel optional | EGMR Adv Op 04.03.2020, 123/20, Rn 8 |
| Sonstige Gerichte, EFTA, DE, US, GB (8.10–8.17) | Gebräuchliche Gerichtsbezeichnung zwingend. Datum, amtliches Aktenzeichen, Name und Kette soweit vorhanden. Kein EU- oder EGMR-Schlüssel. ECLI nur als Metadatum | BGH I ZR 1/20, Rn 8, BGHZ 99, 7. Ohne Kette mit Datum. Für Rn bei vorhandener Kette im Locator Abschnitt (section) frei `Rn 8` eingeben |
| Manuelle Ausnahme (8.11) | Strukturierte Daten behalten, zusätzlich `original-title: TestGH, <i>Fall</i> [2020]` ohne Stelle | Grundzitat ersetzt die reguläre Form. Frei `Rn 8` oder Seite 12 → TestGH, *Fall* [2020], 12 |
| RIS (9) | `source: RIS-Justiz`, Gericht RIS-Justiz, Aktenzeichen RS0000001, sprechender Titel, permanenter Link. Datum optional, Kurztitel und Zusammenfassung leer. Stammtext ohne Beisätze als untergeordnete Notiz | Frei `T1, T3` → RIS-Justiz RS0000001 [T1, T3]. Ohne Stelle keine Klammer. „, zuletzt “ beim Rechtssatz belassen und die Entscheidung gesondert einsetzen (9.3) |

Das vollständige Grundzitat bleibt bei jeder Wiederholung erhalten (1.4). Die Nachweise bleiben außerhalb des Literaturverzeichnisses (14.1). Die Extra-Schlüssel sind je Typ reserviert. Bei gewöhnlichen Entscheidungen keine Autoren für Richter oder Glossatoren verwenden. Die Entscheidungsart kann in einer zugehörigen Notiz stehen. Für SA und Sondervoten nur auf Wunsch eigene, nach Möglichkeit verknüpfte Einträge anlegen. Rechtssätze nur mit den tatsächlich verwendeten Entscheidungen verknüpfen.

**Fundstellen nach 6.9–6.20** bei RIS-Volltext nur amtliche Sammlungen und inhaltliche Besprechungen. Sonst geeignete Veröffentlichung sicherstellen. Amtliche Sammlungen zuerst, weitere Nachweise nach Relevanz. Entscheidungsnummer vor Anfangsseite. Den Beistrich vor der ersten Fundstelle setzt der Stil auch unmittelbar nach der Geschäftszahl (6.3, 8.10). Die Kette ohne führenden Beistrich eintragen, etwa `SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>)`. Nur Namen kursiv, Wertungen nur vom Nutzer. Keine Einzelstelle in der Kette speichern. Bei vorhandener Kette im allgemeinen Entscheidungszitat (6 und 8.10) setzt „Seite“ die Eingabe nach die gesamte Kette in Klammern, auch bei `12 f`. „Absatz“ liefert Rz, „Abschnitt“ übernimmt freie Gliederungen vor der Kette. Bei mehreren Publikationen oder einer Glosse die Zielpublikation nach 6.14 bestimmen. Die Seite gehört vor die Glosse, etwa ZK 2020, 7 (9 f) (krit *Test/Blau*). Bei Bezug auf die Sammlung dagegen `SZ 2020/1 (9 f) = ZK 2020, 7` vor der Glosse. In einer getrennten Schlusskopie prüfen.

## 10–12 Normen und Materialien

**Gesetz** für Bundes- und Landesrecht, Novellen, EU-Rechtsakte einschließlich Primärrecht, eigenständige Protokolle und Völkerrecht. Name des Erlasses samt gewünschter Klammer, Kurztitel und vollständige Fundstelle in „Öffentliche Gesetzesnummer“. Kein führender Beistrich. Optional „Geschichte“ für den vollständigen Fassungszusatz. Link zur benutzten Fassung separat speichern. Fehlt bei nationalem Recht eine echte Kurzbezeichnung, keine erfinden. Langtitel wiederverwenden. Bei EU-Rechtsakten nötigenfalls Typ und Nummer als Kurztitel eintragen.

| Name des Erlasses | Kurztitel | Öffentliche Gesetzesnummer | Geschichte | Word → erstes und weiteres Zitat |
|---|---|---|---|---|
| Testgesetz (TG) | TG | BGBl I 2020/1 | idStF | § 3 → § 3 Testgesetz (TG), BGBl I 2020/1 idStF → § 3 TG idStF |
| VO (EU) 2024/1 (TV) | TV | ABl L 2024/1 | idF VO (EU) 2025/2 | Art 2 → Art 2 VO (EU) 2024/1 (TV), ABl L 2024/1 idF VO (EU) 2025/2 → Art 2 TV idF VO (EU) 2025/2 |
| Testkonvention (TK) | TK | BGBl III 2020/1 | leer | Art 4 → Art 4 Testkonvention (TK), BGBl III 2020/1 → Art 4 TK |

Bei EU-Fundstellen bis 30.09.2023 die Anfangsseite einschließen. Historische Fassungen bei Bedarf getrennt anlegen, einmalig aF oder nF als Suffix. Im Zitierdialog die Stelle einschließlich „§“, „Art“ oder „ErwGr“ frei eingeben. Die CSL übernimmt die Schreibweise. Für 11.8 etwa `ErwGr 60` eingeben, für 11.9 `Art 2 Z 9 iii)` mit Leerzeichen vor „iii“ und nur einer schließenden Klammer. Die Kurzbezeichnung des Rechtsakts ergänzt der Stil. Fließtext manuell.

**Bericht** für Materialien (12). Titel für die Suche, Kurztitel als vollständiger Nachweis **ohne konkrete Seite**, Institution, Datum und permanenter Link soweit verfügbar. Fehlender Kurztitel ist zu klären. Autor nur bei tatsächlicher Urheberschaft. In Word frei `7` oder Gliederung eingeben. Jede Wiederholung bleibt gleich.

- ErläutRV 1 BlgNR 27. GP 7. RV, AB, ME und Erläuterungen, IA und Begründung jeweils nach dem zitierten Dokument trennen. Auch Anfragen, Protokolle und historische Bezeichnungen in den Kurztitel.
- *Blau*, 1/SN-1/ME 27. GP 7. Bei institutioneller Urheberschaft etwa *Institut Beispiel*, 1/SN-1/ME 27. GP 7. Eine bloße Unterzeichnung begründet keine Autorenschaft.
- COM(2020) 1 final 7 oder SWD(2020) 2 final 7. Kommission ausschließlich als Institution. Bei Rats- und Parlamentsdokumenten die Dokumentnummer in die Kurzform aufnehmen. Bei Mitteilungen und amtlichen Berichten verantwortliche Urheber nennen. Bei ausschließlich online verfügbaren Materialien ohne eindeutige Nummer die gewünschte Adresse direkt im Kurztitel ergänzen.

Normen und Materialien einschließlich Stellungnahmen sind vom LV ausgeschlossen (14.1). Studien nach 12.22 als Buch erfassen.

## 13 Internet und weitere Literatur

**Webseite, Blog-Post oder Zeitungsartikel** für eigenständige Onlinebeiträge. URL mit Protokoll und „Heruntergeladen am“ immer erfassen. Zusätzlich in Extra `source: example.org/test` für die Anzeige ohne Protokoll. Datum für den tatsächlichen Stand bzw die Veröffentlichung. Autor und Titel soweit bekannt. Kurztitel für wissenschaftliche Blogs und Zeitungen grundsätzlich ergänzen, sonst optional. Bei Kurzform Domain im Titel der Website bzw des Blogs. Bei Zeitungen Publikation erhalten und in Extra eine zweite Zeile `container-title-short: example.org` hinzufügen. Gedruckte Zeitungsartikel vor Verwendung gesondert prüfen.

- Nur URL und Abfrage → example.org/test (abgefragt 01.01.2026), auch bei Wiederholung.
- Mit Autor, Titel, Datum und Kurzform → *Test*, Fragen zum Datenschutz, example.org/test (Rz 3, Stand 01.02.2025) → *Test*, Datenschutz, example.org Rz 3.
- Ohne Kurztitel immer lang. Nur mit persönlichem oder institutionellem Autor ins LV, dort vollständige URL. Fehlende Adresse, Abfrage oder für die Kurzform erforderliche Domain nachtragen.

**13.12–13.15** erfordern jeweils Autor, Titel, Kurztitel, Datum und die Angaben der Tabelle. Im Vortrag die Rolle Vortragender wählen. Seite frei anschließen. Folgezitat jeweils etwa *Test*, Datentest 12. Alle ins LV ohne konkrete Stelle.

| Eintragsart | Ergänzung | Klammer nach dem Titel |
|---|---|---|
| Dissertation, auch sonstige Hochschulschrift | Art und Universität, Repositoriumslink optional | (Diss Testuniversität 2025) |
| Preprint für Working Paper | Genre Working Paper, ggf Reihe und Nummer der Reihe ohne Jahr. Nummer nur mit Reihe | (Working Paper 2025) oder (Test Papers 14/2025) |
| Preprint einschließlich SSRN | Genre Preprint, dauerhafter Link im LV, bevorzugt DOI. Eine veröffentlichte Endfassung gesondert prüfen | (Preprint 2025) |
| Manuskript | Art mit vollständigem Klammerinhalt ohne Klammern, Datum zusätzlich für Sortierung | (unveröffentlichtes Manuskript 2025) |
| Vortrag | Art ebenso, Ort und Datum auch als Metadaten | (Vortrag, Wien 15.05.2025) |

## 14–15 Abschluss

Nur tatsächlich in Fußnoten verwendete Literatur ins LV. Namen, Reihenfolge, manuelle Nachweise, Kommentargruppen und Abkürzungen kontrollieren. Auf `[FEHLER –`, `?,` und `!,` suchen. Geschützte Leerzeichen nach 15.1 und vollständige Bereiche mit Halbgeviertstrich prüfen. Keine dauerhaften Reparaturen in dynamischen Feldern.

**15.4** Nach dem Einfügen und ersten Aktualisieren des Verzeichnisses die integrierte Word-Formatvorlage „Literaturverzeichnis“ (Bibliography) kontrollieren. Word kann zunächst 1,27 cm hängenden Einzug und 0 pt Abstand danach anzeigen. In der integrierten Vorlage einfachen Zeilenabstand, 1 cm hängenden Einzug und 6 pt Abstand danach einstellen. Keine gleichnamige eigene Vorlage anlegen. Speichern, neu öffnen und erneut mit Zotero aktualisieren. Einzug und Abstände kontrollieren. Das Verzeichnis soll weder Nummerierung noch Leerabsätze enthalten.
