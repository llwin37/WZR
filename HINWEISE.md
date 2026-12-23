# Quellen und Lizenzen

**WZR 1.0 vom 23.12.2026**

Autor der Wiener Zitierregeln ist Leonhard Winkelbauer.

DOI [10.5281/zenodo.25570007](https://doi.org/10.5281/zenodo.25570007)

| Bestandteil | Herkunft | Lizenz |
|---|---|---|
| [Regelwerk](WZR.md) und [Regelwerk als PDF](output/pdf/WZR-Regelwerk.pdf), [PDF-Ausfüllhilfe](output/pdf/WZR-Ausfuellhilfe.pdf), [Feldhinweise](WZR-Zotero.md), Einstieg, Änderungsübersicht, eigene Lizenzhinweise und Zitiermetadaten sowie diese Hinweise | Eigene Redaktion der Wiener Zitierregeln mit schematischen Beispielen | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de) |
| `wzr.csl` | Eigenständige Umsetzung in [Citation Style Language](https://citationstyles.org/) | [CC BY-SA 3.0 Unported](https://creativecommons.org/licenses/by-sa/3.0/deed.de) entsprechend den [CSL-Vorgaben](https://github.com/citation-style-language/styles/blob/master/STYLE_REQUIREMENTS.md) |
| Optionale Hilfen samt Anweisungen, Konfiguration und Skripten in `skills/` | Projektspezifische Abläufe für Erfassung und Schlussprüfung | [MIT](https://opensource.org/license/mit) |
| Prüfprogramme, synthetische Testdaten und Erwartungsprotokolle in `scripts/`, `tests/` und `docs/` | Eigene Testfälle und damit ermittelte Ergebnisse | [MIT](https://opensource.org/license/mit) |

Die [Lizenzübersicht](LICENSE.md) ordnet die vollständigen Vertragstexte den einzelnen Bestandteilen zu. Die [Zitiermetadaten](CITATION.cff) nennen das Regelwerk als bevorzugten Nachweis für die Fassung 1.0.

## Fachlicher Ausgangspunkt

Die [Abkürzungs- und Zitierregeln der österreichischen Rechtssprache und europarechtlicher Rechtsquellen](https://www.manz.at/unternehmen/autorenservice/azr) (AZR, 8. Auflage 2019, MANZ) bilden den Ausgangspunkt. Die WZR treffen eigenständige Entscheidungen, etwa für den ersten Normnachweis, die Trennung von Titel und Fundstelle sowie das gemeinsame Literaturverzeichnis. Die festgelegten Lizenzen beziehen sich nur auf die eigenen Beiträge zum Paket.

## Gestaltung der beiden PDFs

Regelwerk und Ausfüllhilfe wurden mit einer gemeinsamen eigenen Vorlage in [Typst](https://typst.app/) gesetzt. Anregungen für Randverweise, Textsatz und Beispielkästen stammen von [Tufte-LaTeX](https://github.com/Tufte-LaTeX/tufte-latex), [Minimalist LaTeX Paper](https://github.com/pmichaillat/latex-paper) und [ElegantBook](https://github.com/ElegantLaTeX/ElegantBook).

Beide PDFs enthalten eingebettete Teilmengen von [Libertinus Serif und Libertinus Sans 7.051](https://github.com/alerque/libertinus/releases/tag/v7.051). Copyright © 2012–2024 The Libertinus Project Authors. Die [Originalhinweise](LICENSES/OFL-1.1.txt) nennen die vorbehaltenen Schriftnamen. Für die Schriften gilt die [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). Die CC BY 4.0 für Regelwerk und Ausfüllhilfe umfasst nur die eigenen Beiträge. Separate Schriftdateien sind im Paket nicht enthalten.

## Abgrenzung

Für die Stilprüfung werden Bestandteile einer vorhandenen Zotero-Installation lokal geladen. Das Paket enthält weder diese Programmmodule noch den Prozessor, die Schemadateien oder die Validatorsoftware. Externe Programme und verlinkte Quellen unterliegen ihren jeweiligen Nutzungsbedingungen. Die Stil-ID dient der Identifikation. Sie belegt keine Aufnahme in ein Stilverzeichnis.
