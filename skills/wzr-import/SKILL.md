---
name: wzr-import
description: Recherchiere und erfasse juristische Quellen für Zotero nach den Wiener Zitierregeln (WZR). Für neue Einträge, Dubletten, Ablage und Verknüpfungen. Für bestehende Word-Zitate dient wzr-pruefung.
---

# WZR-Import

Arbeite im WZR-Projekt auf Deutsch. Verwende die [Ausfüllhilfe](../../WZR-Zotero.md) und die einschlägigen Abschnitte im [Regelwerk](../../WZR.md). Fehlen sie in einer Einzelinstallation, ermittle den Pfad zum WZR-Projekt. Halte persönliche Einstellungen außerhalb des Skills.

1. Kläre die gewünschten Quellen und prüfe die vorhandene lokale Konfiguration. Erfrage nur fehlende Angaben zu Zielbibliothek, Sammlungen, Ordnerstruktur und verknüpften oder gespeicherten Anhängen (16.3). Bei bloßer Recherche genügen ein Datenentwurf und die Quellenbelege.
2. Prüfe Originalpublikation, Behörde, Gericht oder Verlag und wissenschaftliche Fundstellen. Belege die konkret verwendete Ausgabe oder Fassung. Übernimm Anonymisierung und amtliche Aktenzeichen. Kennzeichne fehlenden Volltext und widersprechende Angaben. Keine Vermutung als bibliografisches Datum speichern.
3. Suche in der freigegebenen Bibliothek nach DOI, ISBN mit Auflage, ECLI, RS-Nummer, Aktenzeichen mit Datum, amtlicher Fundstelle oder stabiler URL. Zusätzlich Autor und Titel vergleichen. Unterscheide Druck- und Onlinewerk, Versionen, Bestimmungen, Urteil, SA und Sondervotum. Schlage vorhandene Treffer statt einer Dublette vor. Keine automatische Zusammenführung oder Bestandsmigration.
4. Wähle den Typ nach Publikationsform. Bereite die tatsächlichen Zotero-Felder und Personenrollen nach der Ausfüllhilfe vor. Ein optionaler lokaler Test ist `python3 scripts/vorpruefung.py Entwurf.json` aus diesem Skill-Ordner. Eingabe ist eine JSON-Liste mit je einem Zotero-Objekt, etwa `[{"itemType":"report","title":"Testvorschlag","shortTitle":"COM(2020) 1 final"}]`. Die Ausgabe enthält Hinweise je Objekt in gleicher Reihenfolge. Die Prüfung umfasst weder Quellenechtheit noch den Bibliotheksbestand.
5. Lege offene Abgrenzungen mit Beispiel und Empfehlung vor. Führe nur beauftragte Änderungen über die freigegebene Zotero-Oberfläche oder Schnittstelle aus. Tests nur mit synthetischen Daten oder isolierten Kopien durchführen. Keine Datenbankzugriffe zum Schreiben. Bestehende Werte und Anhänge bewahren. Keine Tags ohne Bestätigung. Bei fehlendem Schreibzugriff den Entwurf als solchen ausweisen.
6. Verknüpfe eindeutig zugehörige Einträge gemäß 6.22, 7.22, 8.7 und 9.7. Bei Webquellen nach Möglichkeit eine zulässige PDF-Fassung in der konfigurierten Ablage sichern und verknüpfen. Prüfe danach erneut Felder, Beziehungen, Sammlung und Öffnen des Anhangs. Berichte je Quelle über Beleg, vorhandenen oder neuen Eintrag, Ablage und offene Punkte.

## Kritische Abgrenzungen

- **2–5** Zeitschriftenkürzel verifizieren. Bei paginierten Zeitschriften- und Sammelwerkbeiträgen einschließlich Rezensionen, Entscheidungsbesprechungen und Festschriftbeiträgen in „Seiten“ nur die Anfangsseite übernehmen. Für fehlende Paginierung gilt 2.3, für Gliederungen 4.3. Erste Auflage leer lassen. Beitragskurztitel nur für 4.4–5. Kommentar je Bestimmung, Team und Fassung mit suchbarem Titel. Version als Text einschließlich Nullen. Keine konkrete Zitatstelle importieren.
- **6–9** Bei RIS-Volltext nur amtliche Sammlungen und inhaltliche Besprechungen. Sonst geeignete Publikation sichern. Entscheidungsnummer vor Anfangsseite. Kette ohne führenden Beistrich in „Zusammenfassung“, nur Namen kursiv, vorhandene Wertungen bewahren, selbst keine vergeben. Stammrechtssatz in eine untergeordnete Notiz. Keine automatische Anlage von Glossen, Urteil, SA, Sondervoten oder weiteren Entscheidungen. ECLI von SA und Urteil getrennt belegen. Fremde Extra-Schlüssel und Personenrollen vorab klären.
- **10–13** Fundstelle und Fassung trennen. Verträge und eigenständige Protokolle einzeln prüfen. Bei COM und SWD die Dokumentart klären. Studien nach 3. Webadresse mit Protokoll behalten, Anzeigefassung, Domain, Stand und Abrufdatum abgleichen. Endfassung eines Preprints gesondert nachweisen.
