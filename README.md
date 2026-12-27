# Wiener Zitierregeln (WZR)

**Version 1.1 vom 27.12.2026**

DOI [10.5281/zenodo.25685116](https://doi.org/10.5281/zenodo.25685116)

[Neueste archivierte Fassung](https://doi.org/10.5281/zenodo.25570006)

Die Wiener Zitierregeln (WZR) sind ein technologieneutraler Zitierstandard für die deutschsprachige Rechtswissenschaft mit Schwerpunkt auf der österreichischen Zitierpraxis. In 221 Randziffern regeln sie den Nachweis von Literatur, Judikatur, Rechtsvorschriften, Materialien und Internetquellen. Beispiele zeigen, wie sich Erstzitat, Folgezitat und Eintrag im Literaturverzeichnis unterscheiden.

Das **Regelwerk** lässt sich von Hand anwenden. Für Zotero stehen der **Zitierstil** wzr.csl und eine **Ausfüllhilfe** mit 26 Beispielen zur Verfügung. Das Gesamtpaket enthält außerdem die Textfassung des Regelwerks, Feldhinweise, optionale Hilfen für Import und Schlussprüfung sowie Testfälle. Wer eine Regel zitiert, nennt die verwendete Fassung und die einschlägige Randziffer.

| Einstieg | Inhalt |
|---|---|
| [Regelwerk als PDF](WZR-Regelwerk.pdf) oder [als Text](WZR.md) | 221 Randziffern mit Übersicht nach Werkart und Beispielen für Erst- und Folgezitate |
| [Zotero-Stil](wzr.csl) | Fußnoten und Literaturverzeichnis in Word |
| [Ausfüllhilfe als PDF](WZR-Ausfuellhilfe.pdf) | 26 Beispiele mit Zotero-Feldern, Stellenangabe in Word und Zitierform |
| [Gesamtpaket](#gesamtpaket) | Regelwerk, Stil, Ausfüllhilfe, ergänzende Anleitungen und Tests |

[Änderungen](VERSIONEN.md), [Zitierempfehlung](#zitierempfehlung), [Quellen](HINWEISE.md) und [Lizenzen](LICENSE.md)

## Installation in Zotero und Word

1. Das Gesamtpaket entpacken oder den [Zotero-Stil](wzr.csl) einzeln als `wzr.csl` speichern.
2. In Zotero unter **Einstellungen** den Bereich **Zitieren** öffnen. Über **Stil aus Datei hinzufügen** die Datei `wzr.csl` auswählen.
3. In Word im Reiter **Zotero** die **Dokumenteinstellungen** öffnen. „Wiener Zitierregeln (WZR)“ und Fußnoten auswählen. Die übliche Word-Integration von Zotero genügt.

## Gesamtpaket

Das [Gesamtpaket WZR 1.1](https://github.com/llwin37/WZR/releases/download/v1.1.0/WZR-1.1.zip) enthält alle 29 Dateien dieser Fassung. Wer diese Anleitung im entpackten Ordner liest, besitzt bereits das vollständige Paket.

Die [Feldhinweise](WZR-Zotero.md) ergänzen die Ausfüllhilfe um Sonderfälle. Beispiele für einen freiwilligen Hinweis auf die Anwendung der WZR stehen in [Rz 16.5](WZR.md#16-anwendung-und-nachweis-der-fassung).

## Optionale Skills für KI-Assistenten

Ein Skill ist eine Arbeitsanleitung für einen KI-Assistenten. Das Gesamtpaket enthält zwei solcher Anleitungen mit kleinen Prüfprogrammen. Der Zitierstil funktioniert auch ohne sie.

Das ZIP entpacken und den Projektordner im KI-Assistenten öffnen. Für den jeweiligen Auftrag die unten verlinkte `SKILL.md` als Anleitung angeben. Der Assistent braucht außerdem Zugriff auf das [Regelwerk](WZR.md) und die [Feldhinweise](WZR-Zotero.md).

### Quellen für Zotero vorbereiten

Der [Import-Skill](skills/wzr-import/SKILL.md) hilft bei der Recherche, der Wahl der Eintragsart und der Zuordnung zu den Zotero-Feldern. Mit Zugriff auf die Zielbibliothek kann der Assistent auch nach Dubletten suchen. Ohne Schreibzugriff lässt sich ein Eintragsentwurf erstellen.

> Bereite mit `wzr-import` den beigefügten Aufsatz für Zotero vor. Zeige mir die Feldbelegung, belege die bibliografischen Angaben und kennzeichne offene Fragen. Speichere noch nichts.

### Eine Arbeit vor der Abgabe prüfen

Der [Prüf-Skill](skills/wzr-pruefung/SKILL.md) leitet den Abgleich von Fußnoten, Abkürzungen und Literaturverzeichnis an. Dafür eine Kopie der Word-Datei mit intakten Zotero-Feldern verwenden. Bei einer PDF kann der Assistent nur die sichtbaren Nachweise beurteilen.

> Prüfe mit `wzr-pruefung` die beigefügte Word-Kopie. Nenne für jeden Befund die Fundstelle, die WZR-Randziffer und einen Korrekturvorschlag. Gib an, ob ich die Änderung in Zotero oder in Word vornehmen soll.

Für die optionalen Prüfprogramme ist Python 3 erforderlich. Sie lesen einen Eintragsentwurf oder eine DOCX-Kopie und verändern die Eingaben nicht. Ob eine Quelle die zitierte Aussage tatsächlich trägt, ist am Original zu prüfen.

## Zitierempfehlung

Wer eine bestimmte Regel belegt, nennt die verwendete Fassung und die einschlägige Randziffer.

> *Winkelbauer*, Wiener Zitierregeln (WZR) – Version 1.1 (2026) Rz 5.18

Im Folgezitat genügt *Winkelbauer*, WZR Version 1.1 Rz 5.18. Im Literaturverzeichnis entfällt die konkrete Randziffer. Die [Zitiermetadaten](CITATION.cff) nennen das Regelwerk als bevorzugte Quelle.

Wer lediglich die Zitierweise der eigenen Arbeit offenlegen möchte, kann nach [Rz 16.5](WZR.md#16-anwendung-und-nachweis-der-fassung) etwa „Zitiert nach WZR v1.1 (manuell)“ schreiben.

## Eine erste Probe

1. Ein Buch mit Autor Ada Zinn, Titel „Der Datentest“, Kurztitel „Datentest“, Band IV/2a, Auflage 2 und Jahr 2025 in einer Testbibliothek erfassen.
2. In einem leeren Dokument „Wiener Zitierregeln (WZR)“ und Fußnoten auswählen. Das Buch zuerst mit Seite 42, dann mit Seite 43 zitieren. Das Ergebnis lautet *Zinn*, Der Datentest IV/2a² (2025) 42 und danach *Zinn*, Datentest IV/2a² 43.
3. Das Literaturverzeichnis einfügen. Es enthält *Zinn*, Der Datentest IV/2a² (2025).
4. Die erste Fußnote entfernen und über Zotero aktualisieren. Nun muss *Zinn*, Der Datentest IV/2a² (2025) 43 erscheinen. Speichern, neu öffnen und die Absatzvorlage nach 15.4 prüfen.

## Bekannte Grenzen und Schlussprüfung

Der Stil formatiert die erfassten Einträge. Er erkennt beispielsweise zwei getrennt erfasste Kommentierungen desselben Werks als zwei Quellen. Dadurch können Langzitate und Verzeichniseinträge mehrfach erscheinen. Die Schlussprüfung nach [Rz 16.4](WZR.md#16-anwendung-und-nachweis-der-fassung) bezieht auch manuell eingefügte Nachweise ein.

| Regel | Nach der letzten Aktualisierung |
|---|---|
| 1.5–1.6 | Reihenfolge und Satzzeichen zwischen getrennten Nachweisen im Kontext prüfen. |
| 2.2 | Einen überzähligen Beistrich nach einem titelabschließenden Frage- oder Rufzeichen entfernen. |
| 5.6, 5.8, 5.15, 5.18–22 | Art „Autorenkommentar“ im Wortlaut prüfen. Die erste Langform je Werk und Auflage, online je Datenbank und Version oder ersatzweise Auflage behalten. Stand und Lieferung bei jeder Nennung erhalten. Im Verzeichnis Druck- und Loseblattwerke je Auflage, Onlinekommentare je Datenbank zusammenführen. |
| 6.14 | Bei mehreren Veröffentlichungen die Einzelstelle der richtigen Fundstelle zuordnen und vor die Glosse setzen. |
| 14.11, 15.1–4 | Manuelle Nachweise abgleichen, Leerzeichen schützen und die Verzeichnisvorlage kontrollieren. |

Zuerst die Quelldaten oder die konkrete Stelle berichtigen und die Felder aktualisieren. Die Dokumentfassung mit den aktiven Zotero-Feldern aufbewahren. Endgültige Satzkorrekturen in einer eigenen Kopie vornehmen.

## Rückmeldungen

Fragen und Fehler bitte über [GitHub Issues](https://github.com/llwin37/WZR/issues) melden. Hilfreich sind die WZR-Version, die betreffende Randziffer und ein erfundenes Beispiel mit erwarteter und tatsächlicher Ausgabe. Bei technischen Fragen auch die Versionen von Zotero und der Textverarbeitung angeben. Bitte keine persönlichen Bibliotheken oder unveröffentlichten Arbeiten hochladen.

## Nachvollziehbare Tests

Die [Testbibliothek](tests/faelle.mjs) enthält erfundene Einträge in Zotero-Feldern, darunter gezielt unvollständige Fälle. Die [Grundfälle](docs/Stilpruefung.md) stellen Soll und Ist gegenüber. Die [Sonderfälle](docs/Sonderfaelle.md) zeigen auch Fehlermeldungen und den Rohstand vor der Schlussprüfung. Die Beispiele sind keine Nachweise für reale Werke oder Entscheidungen.

Für die automatisierte Stilprüfung auf macOS mit Python 3, Node.js und einem vertrauenswürdigen lokalen Zotero-Programmpaket im entpackten Ordner ausführen.

```sh
python3 -B scripts/stiltest.py
```

Der Lauf verwendet die Programmmodule aus der installierten Anwendung. Er benötigt keine persönliche Bibliothek. Der Referenzstand ist Zotero 10.0.11, Schema 44, citeproc-js 1.4.61 und de-DE. Andere Programmversionen können andere Ergebnisse liefern. Der Test umfasst keine Aktualisierung in Word.
