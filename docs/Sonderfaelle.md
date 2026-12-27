# WZR 1.1 – Sonderfälle

Die [Eingaben und Erwartungen](../tests/sonderfaelle.mjs) prüfen auch unmittelbare und spätere Wiederholung. 6.14 zeigt vor der Schlussprüfung die Seitenangabe am Kettenende. Die zweite Tabelle enthält beabsichtigte Fehler. Weitere Gruppenproben prüfen 1.2, 10.12 und 14.3–8.

| WZR | ID | Stelle | Erst | Sofort und später | LV |
|---|---|---|---|---|---|
| 2.1–6 | Bereich | page 8–12 | <i>Test</i>, Probe, IRT 2025, 8 (8–12) | <i>Test</i>, IRT 2025, 8 (8–12) | <i>Test</i>, Probe, IRT 2025, 8 |
| 2.1–6 | SeiteFN | page 9 FN 32 | <i>Test</i>, Probe, IRT 2025, 8 (9 FN 32) | <i>Test</i>, IRT 2025, 8 (9 FN 32) | <i>Test</i>, Probe, IRT 2025, 8 |
| 2.1–6 | RzFN | paragraph 15 FN 32 | <i>Test</i>, Probe, IRT 2025, 8 (Rz 15 FN 32) | <i>Test</i>, IRT 2025, 8 (Rz 15 FN 32) | <i>Test</i>, Probe, IRT 2025, 8 |
| 2.1–6 | Start | – | <i>Test</i>, Probe, IRT 2025, 8 | <i>Test</i>, IRT 2025, 8 | <i>Test</i>, Probe, IRT 2025, 8 |
| 4.4–6 | Jub | page 5 | <i>Zinn</i>, A, in FS 100 Jahre Probe (2025) 1 (5) | <i>Zinn</i> in FS 100 Jahre Probe 1 (5) | <i>Zinn</i>, A, in <i>Institut</i> (Hrsg), Sammeltest (2025) 1 |
| 4.6 | FsOhneHrsg | – | <i>Zinn</i>, A, in FS Probe II (2025) 1 | <i>Zinn</i> in FS Probe II 1 | <i>Zinn</i>, A, in [FEHLER – Herausgeber fehlt] (Hrsg), Sammeltest (2025) 1 |
| 5.10–18 | Einl | – | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Einl (Stand 2018, example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>1.10</sup> Einl (Stand 2018) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| 5.10–18 | Vorbem | page Anm 3 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.11</sup> Vorbem zu Art 4 bis 8 Anm 3 (Stand 01.10.2018, example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>1.11</sup> Vorbem zu Art 4 bis 8 Anm 3 (Stand 01.10.2018) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| 5.10–18 | Fassung | page Abs 2 Rz 15 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.11</sup> Art 4 Abs 2 Rz 15 (Stand 2020, example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>1.11</sup> Art 4 Abs 2 Rz 15 (Stand 2020) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| 5.10–18 | Stand | page Rz 42 FN 17 | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 8 Rz 42 FN 17 (Stand 2020, example.org) | <i>Test</i> in <i>Blau</i>, TR<sup>1.10</sup> Art 8 Rz 42 FN 17 (Stand 2020) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| 5.6 | AutorDruck | page Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> (2025) § 15 Rz 2 | <i>Zinn</i>, TR<sup>3</sup> § 15 Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> (2025) |
| 5.2 | AutorBekannt | page Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> (2025) § 15 Rz 2 | <i>Zinn</i><sup>3</sup> § 15 Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> (2025) |
| 1.1, 5.6 | AutorTeam | page Rz 2 | <i>Zinn</i>/<i>Blau</i>/<i>Grün</i>/<i>Weiß</i>, Testrecht<sup>3</sup> (2025) § 15 Rz 2 | <i><i>Zinn</i> <span style="font-style:normal;">et al</span></i>, TR<sup>3</sup> § 15 Rz 2 | <i>Zinn</i>/<i>Blau</i>/<i>Grün</i>/<i>Weiß</i>, Testrecht<sup>3</sup> (2025) |
| 5.11 | AutorOnline | page Rz 2 | <i>Zinn</i>, Testrecht<sup>1.10</sup> § 15 Rz 2 (Stand 10/2026, example.org) | <i>Zinn</i>, TR<sup>1.10</sup> § 15 Rz 2 (Stand 10/2026) | <i>Zinn</i>, Testrecht (example.org) |
| 5.11 | OnlineOhneVersion | – | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht Art 4 (Stand 10/2026, example.org) | <i>Test</i> in <i>Blau</i>, TR Art 4 (Stand 10/2026) | <i>Blau</i> (Hrsg), Testrecht (example.org) |
| 5.12 | AutorOnlineAuflage | – | <i>Zinn</i>, Testrecht<sup>3</sup> § 15 (example.net) | <i>Zinn</i>, TR<sup>3</sup> § 15 | <i>Zinn</i>, Testrecht (example.net) |
| 5.19–22 | AutorLfg | page Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> § 15 Rz 2 (42. Lfg, Stand 10/2026) | <i>Zinn</i>, TR<sup>3</sup> § 15 Rz 2 (42. Lfg, Stand 10/2026) | <i>Zinn</i>, Testrecht<sup>3</sup> (Loseblattwerk) |
| 5.19–22 | NurLfg | page Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> § 15 Rz 2 (42. Lfg) | <i>Zinn</i>, TR<sup>3</sup> § 15 Rz 2 (42. Lfg) | <i>Zinn</i>, Testrecht<sup>3</sup> (Loseblattwerk) |
| 5.19–22 | NurStand | page Rz 2 | <i>Zinn</i>, Testrecht<sup>3</sup> § 15 Rz 2 (Stand 10/2026) | <i>Zinn</i>, TR<sup>3</sup> § 15 Rz 2 (Stand 10/2026) | <i>Zinn</i>, Testrecht<sup>3</sup> (Loseblattwerk) |
| 5.9, 5.21 | DigitalLfg | – | <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>3</sup> § 15 (42. Lfg, Stand 10/2026) | <i>Test</i> in <i>Blau</i>, TR<sup>3</sup> § 15 (42. Lfg, Stand 10/2026) | <i>Blau</i> (Hrsg), Testrecht<sup>3</sup> (Loseblattwerk) |
| 5.19 | BuchLfg | page 42 | <i>Zinn</i>, Testrecht<sup>3</sup> 42 (42. Lfg, Stand 10/2026) | <i>Zinn</i>, TR<sup>3</sup> 42 (42. Lfg, Stand 10/2026) | <i>Zinn</i>, Testrecht<sup>3</sup> (Loseblattwerk) |
| 5.19 | BeitragLfg | page 5 | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest 1 (5) (42. Lfg, Stand 10/2026) | <i>Zinn</i> in <i>Blau</i> 1 (5) (42. Lfg, Stand 10/2026) | <i>Blau</i> (Hrsg), Sammeltest (Loseblattwerk) |
| 6.9–20 | Band | section Pkt 3 | OGH 1 Ob 1/20a, Pkt 3, SZ 74/21 = SSt 72/2 | OGH 1 Ob 1/20a, Pkt 3, SZ 74/21 = SSt 72/2 | – |
| 6.9–20 | Sammlung | section Pkt 3 | OGH 1 Ob 1/20a, Pkt 3, VfSlg 19.001 = VwSlg 12.345 A | OGH 1 Ob 1/20a, Pkt 3, VfSlg 19.001 = VwSlg 12.345 A | – |
| 6.9–20 | Viele | section Pkt 3 | OGH 1 Ob 1/20a, Pkt 3, SZ 2020/1 = ZK 2020/2 (<i>Rot/Blau/Grau/Gelb</i>) = ZT 2021, 7 (abl <i>Test</i>) | OGH 1 Ob 1/20a, Pkt 3, SZ 2020/1 = ZK 2020/2 (<i>Rot/Blau/Grau/Gelb</i>) = ZT 2021, 7 (abl <i>Test</i>) | – |
| 6.14 | Kettenseite | page 9 f | OGH 1 Ob 1/20a, <i>Licht</i>, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) (9 f) | OGH 1 Ob 1/20a, <i>Licht</i>, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) (9 f) | – |
| 6.16 | NurDatum | paragraph 2 | OGH 04.03.2020, 1 Ob 1/20a, <i>Licht</i>, Rz 2 | OGH 04.03.2020, 1 Ob 1/20a, <i>Licht</i>, Rz 2 | – |
| 7.1–16 | AltEU | page 42 | EuGH 12/70, ECLI:EU:C:2020:1, 42 | EuGH 12/70, ECLI:EU:C:2020:1, 42 | – |
| 7.1–16 | Gutachten | paragraph 42 f | EuGH Gutachten 2/20, <i>Probe</i>, ECLI:EU:C:2020:1, Rn 42 f | EuGH Gutachten 2/20, <i>Probe</i>, ECLI:EU:C:2020:1, Rn 42 f | – |
| 7.1–16 | Eil | paragraph 42–47, 53 und 58 | EuGH C-1/20 P(R), <i>A.B. (Probe)</i>, ECLI:EU:C:2020:1, Rn 42–47, 53 und 58 | EuGH C-1/20 P(R), <i>A.B. (Probe)</i>, ECLI:EU:C:2020:1, Rn 42–47, 53 und 58 | – |
| 7.1–16 | PPU | paragraph 42, 47 | EuGH C-1/20 PPU, <i>A/B</i>, ECLI:EU:C:2020:1, Rn 42, 47 | EuGH C-1/20 PPU, <i>A/B</i>, ECLI:EU:C:2020:1, Rn 42, 47 | – |
| 7.1–16 | NichtFolgend | paragraph 42 und 47 | EuGH C-1/20, C-3/20 und C-5/20, <i>Probe ua</i>, ECLI:EU:C:2020:1, Rn 42 und 47 | EuGH C-1/20, C-3/20 und C-5/20, <i>Probe ua</i>, ECLI:EU:C:2020:1, Rn 42 und 47 | – |
| 7.14 | Offen | – | EuG T-8/25, <i>Muster</i> (anhängig) | EuG T-8/25, <i>Muster</i> (anhängig) | – |
| 7.17–21 | Zweite | paragraph 7 ff | Zweite SA GA <i>von Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 7 ff | Zweite SA GA <i>von Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 7 ff | – |
| 8.1–8 | Beschwerden | paragraph 42 | EGMR 04.03.2020 (GK), 11/20, 12/20 und 14/20, <i>Probe/AT</i>, Rn 42, ZK 2021/1 (<i>Rot</i>) | EGMR 04.03.2020 (GK), 11/20, 12/20 und 14/20, <i>Probe/AT</i>, Rn 42, ZK 2021/1 (<i>Rot</i>) | – |
| 8.9 | GutEGMR | – | EGMR Adv Op 04.03.2020 (GK), P16-2020-001, <i>Probe</i> | EGMR Adv Op 04.03.2020 (GK), P16-2020-001, <i>Probe</i> | – |
| 8.11 | Frei | page 12 | TestGH, <i>Fall</i> [2020], 12 | TestGH, <i>Fall</i> [2020], 12 | – |
| 8.10 | US | section Rn 4 | USSC 04.03.2020, A-1, <i>Probe</i>, Rn 4 | USSC 04.03.2020, A-1, <i>Probe</i>, Rn 4 | – |
| 8.10 | GB | section Rn 4 | UKSC 04.03.2020, A-1, <i>Probe</i>, Rn 4 | UKSC 04.03.2020, A-1, <i>Probe</i>, Rn 4 | – |
| 8.10 | FR | section Rn 4 | Cass 04.03.2020, A-1, <i>Probe</i>, Rn 4 | Cass 04.03.2020, A-1, <i>Probe</i>, Rn 4 | – |
| 8.10, 8.12 | DE0 | section Rn 4 | BGH 04.03.2020, A-1, <i>Probe</i>, Rn 4 | BGH 04.03.2020, A-1, <i>Probe</i>, Rn 4 | – |
| 9 | OhneT | – | RIS-Justiz RS0000001 | RIS-Justiz RS0000001 | – |
| 9 | Tbis | page T1–T3 | RIS-Justiz RS0000001 [T1–T3] | RIS-Justiz RS0000001 [T1–T3] | – |
| 9 | Tund | page T1 und T3 | RIS-Justiz RS0000001 [T1 und T3] | RIS-Justiz RS0000001 [T1 und T3] | – |
| 10–11 | JGS | – | Testordnung, JGS 1811/1 | Testordnung | – |
| 10–11 | Land | page §§ 2 und 3 | §§ 2 und 3 Wiener Testgesetz (Wr TG), LGBl 2020/1 | §§ 2 und 3 Wr TG | – |
| 10–11 | Nov | page Art 2 Z 1 | Art 2 Z 1 Testnovelle (TGNov 2021), BGBl I 2021/2 | Art 2 Z 1 TGNov 2021 | – |
| 10–11 | Ausland | page § 42f | § 42f Testgesetz (dTG), dRGBl I 1927, 42 idF vom 01.01.1930 | § 42f dTG idF vom 01.01.1930 | – |
| 11.8 | RL | page ErwGr 60 | ErwGr 60 RL (EU) 2019/1 (Test – T-RL), ABl L 2019/1, 3 idF RL (EU) 2023/2 | ErwGr 60 T-RL idF RL (EU) 2023/2 | – |
| 10–11 | Protokoll | page Art 1 | Art 1 Protokoll (Nr 2) über Tests, ABl C 2016/1, 3 | Art 1 Testprotokoll | – |
| 11.9 | Del | page Art 2 Z 9 iii) | Art 2 Z 9 iii) Delegierte VO (EU) 2024/2, ABl L 2024/2 berichtigt ABl L 2024/3 | Art 2 Z 9 iii) DelVO (EU) 2024/2 berichtigt ABl L 2024/3 | – |
| 10–11 | DVO | page Anhang I | Anhang I DurchführungsVO (EU) 2024/3, ABl L 2024/3 | Anhang I DVO (EU) 2024/3 | – |
| 10–11 | Beschluss | page Art 3 Abs 2 UAbs 1 lit a | Art 3 Abs 2 UAbs 1 lit a Delegierter Beschluss (EU) 2025/8, ABl L 2025/8 | Art 3 Abs 2 UAbs 1 lit a Testbeschluss | – |
| 10–11 | Zusatz | page Art 3 | Art 3 Zusatzprotokoll (ZP), BGBl III 2020/2 idStF | Art 3 ZP idStF | – |
| 12.1–23 | Entwurf | page 7 f | RV 1 BlgNR 27. GP 7 f | RV 1 BlgNR 27. GP 7 f | – |
| 12.1–23 | AB | page 7 f | AB 2 BlgBR 27. GP 7 f | AB 2 BlgBR 27. GP 7 f | – |
| 12.1–23 | ME | page 7 f | ME Test 2021, 3/ME 27. GP 7 f | ME Test 2021, 3/ME 27. GP 7 f | – |
| 12.1–23 | Erl | page 7 f | 3/ME 27. GP Erläut 7 f | 3/ME 27. GP Erläut 7 f | – |
| 12.1–23 | IA | page 7 f | IA Test 2021, 4/A 27. GP 7 f | IA Test 2021, 4/A 27. GP 7 f | – |
| 12.1–23 | Begr | page 7 f | 4/A 27. GP Begr 7 f | 4/A 27. GP Begr 7 f | – |
| 12.1–23 | Anfrage | page 7 f | 1/J 27. GP 7 f | 1/J 27. GP 7 f | – |
| 12.1–23 | Antwort | page 7 f | 1/AB 27. GP 7 f | 1/AB 27. GP 7 f | – |
| 12.1–23 | Steno | page 7 f | StenProtNR 3. Sitzung 27. GP 7 f | StenProtNR 3. Sitzung 27. GP 7 f | – |
| 12.1–23 | Hist | page 7 f | Testprot 1848 Bd I 7 f | Testprot 1848 Bd I 7 f | – |
| 12.1–23 | Rat | page 7 f | Ratsdok 123/20 7 f | Ratsdok 123/20 7 f | – |
| 12.1–23 | EP | page 7 f | EP A9-0001/2020 7 f | EP A9-0001/2020 7 f | – |
| 12.1–23 | Online | page 7 f | Leitfaden example.org/leitfaden 7 f | Leitfaden example.org/leitfaden 7 f | – |
| 12.21 | Mitteilung | page Pkt 3 | <i>Testkommission</i>, COM(2020) 1 final Pkt 3 | <i>Testkommission</i>, COM(2020) 1 final Pkt 3 | – |
| 13.2–11, 14.2 | NurAutor | page 8 | <i>Test</i>, example.org/test (8, abgefragt 01.01.2026) | <i>Test</i>, example.org/test (8, abgefragt 01.01.2026) | <i>Test</i>, https://example.org/test (abgefragt 01.01.2026) |
| 13.12 | Habil | page 8 | <i>Test</i>, Der Datentest (Habil Testuniversität 2025) 8 | <i>Test</i>, Datentest 8 | <i>Test</i>, Der Datentest (Habil Testuniversität 2025) |
| 6.3 | Direkt | – | OGH 1 Ob 1/20a, SZ 2020/1 | OGH 1 Ob 1/20a, SZ 2020/1 | – |
| 6.3, 6.11 | Parallel | – | OGH 1 Ob 1/20a, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) | OGH 1 Ob 1/20a, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) | – |
| 6.3, 6.14 | Druckseite | page 9 | OGH 1 Ob 1/20a, ZK 2020, 7 (9) | OGH 1 Ob 1/20a, ZK 2020, 7 (9) | – |
| 6.3, 6.10 | VfGH | – | VfGH G 1/20, VfSlg 19.001 | VfGH G 1/20, VfSlg 19.001 | – |
| 6.15 | OhneSammlung | – | OGH 04.03.2020, 1 Ob 1/20a | OGH 04.03.2020, 1 Ob 1/20a | – |
| 8.10, 8.12 | BGHZ | – | BGH I ZR 1/20, BGHZ 99, 7 | BGH I ZR 1/20, BGHZ 99, 7 | – |

| WZR | Basis | Geändertes Feld | Prüfung | Ergebnis |
|---|---|---|---|---|
| 2.7 | ZK | journalAbbreviation | Erst | <i>Test</i>, Wer schützt Daten?, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8 |
| 2.3 | Heft | wie Vorlage | Erst | <i>Test</i>, Wer schützt Daten?, ZK 2025, [FEHLER – Fundstelle fehlt] |
| 3.1 | A | date | Erst | <i>Ahorn</i>, Der Datentest ([FEHLER – Jahr fehlt]) |
| 3.1 | A | creators | Erst | [FEHLER – Autor fehlt], Der Datentest (2025) |
| 3.1 | A | title | Erst | <i>Ahorn</i>, [FEHLER – Titel fehlt] (2025) |
| 3.2 | A | shortTitle | Folge | <i>Ahorn</i>, [FEHLER – Kurztitel fehlt] |
| 4.6 | KA | bookTitle | Erst | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), [FEHLER – Buchtitel fehlt] (2025) 1 |
| 4.6 | KA | creators | Erst | <i>Test</i>, A, in [FEHLER – Herausgeber fehlt] (Hrsg), Sammeltest (2025) 1 |
| 4.6 | FS | bookTitle | LV | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), [FEHLER – Buchtitel fehlt] (2025) 1 |
| 4.3 | KA | pages | Erst | <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest (2025) [FEHLER – Fundstelle fehlt] |
| 5.4 | K4 | extra | Erst | [FEHLER – Bestimmung fehlt] Testrecht – Art 4 |
| 5.4 | K4 | extra | Erst | [FEHLER – Kommentarwerk fehlt] Testrecht – Art 4 |
| 5.4 | K4 | creators | Erst | [FEHLER – Autor fehlt] in <i>Blau</i> (Hrsg), Testrecht (2025) Art 4 |
| 5.4 | K4 | creators | Erst | <i>Test</i> in [FEHLER – Herausgeber fehlt] (Hrsg), Testrecht (2025) Art 4 |
| 6.1 | AT | court | Erst | [FEHLER – Gericht fehlt] 1 Ob 1/20a, SZ 2020/1 |
| 7.8 | EU | docketNumber | Erst | EuGH [FEHLER – Geschäftszahl fehlt], ECLI:EU:C:2020:1 |
| 7.18 | GA0 | extra | Erst | SA GA <i>Test</i> zu EuGH C-1/20, [FEHLER – Verfahrensstand bei SA prüfen], [FEHLER – ECLI fehlt] |
| 8.1 | EGMR | dateDecided | Erst | EGMR [FEHLER – Datum fehlt] (GK), 123/20, <i>Probe/AT</i> |
| 8.7 | EGMR | creators | Erst | [FEHLER – Art des Sondervotums fehlt] <i>Test</i> zu EGMR 04.03.2020 (GK), 123/20, <i>Probe/AT</i> |
| 9.1 | RIS | docketNumber | Erst | RIS-Justiz [FEHLER – Geschäftszahl fehlt] |
| 10.2 | TG | publicLawNumber | Erst | Testgesetz (TG), [FEHLER – Kundmachungsfundstelle fehlt] idStF |
| 11.1 | VO | nameOfAct | Erst | [FEHLER – Titel fehlt], ABl L 2024/1 idF VO (EU) 2025/2 |
| 12.9 | COM | shortTitle | Erst | [FEHLER – Kurztitel fehlt] |
| 13.2 | Web | url | Erst | [FEHLER – URL fehlt] (abgefragt 01.01.2026) |
| 13.3 | Web | extra | Erst | [FEHLER – Anzeigeadresse fehlt] https://example.org/test (abgefragt 01.01.2026) |
| 13.4 | Web | accessDate | Erst | example.org/test ([FEHLER – Abfragedatum fehlt]) |
| 13.8 | WebK | websiteTitle | Folge | <i>Test</i>, Datenschutz, [FEHLER – Domain fehlt] |
| 13.10 | Zeitung | extra | Folge | <i>Test</i>, Datenschutz, [FEHLER – Domain fehlt] |
| 13.12 | Diss | university | Erst | <i>Test</i>, Der Datentest (Diss [FEHLER – Hochschule fehlt] 2025) |
| 13.12 | Diss | thesisType | Erst | <i>Test</i>, Der Datentest ([FEHLER – Dokumentart fehlt] Testuniversität 2025) |
| 13.13 | WP | genre | Erst | <i>Test</i>, Der Datentest ([FEHLER – Dokumentart fehlt] 2025) |
| 13.15 | MS | manuscriptType | Erst | <i>Test</i>, Der Datentest ([FEHLER – Dokumentart fehlt]) |
| 13.15 | Rede | presentationType | Erst | <i>Test</i>, Der Datentest ([FEHLER – Dokumentart fehlt]) |

## Erwarteter Rohstand der Word-Probe

1. <i>Anna Gleich</i>, Titel N1 (2025); <i>B. Gleich</i>, Titel N2 (2025); <i>Anton Gleich</i>, Titel N3 (2025)
2. <i>Anna Gleich</i>, Datentest 2; <i>Anton Gleich</i>, Datentest 3
3. <i>Test</i>, Wer schützt Daten?, ZK 2025, 8 (8); <i>Test</i>, Rezension zu Test, Probe!, ZK 2025, 8 (10)
4. <i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12 Rn 42
5. <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 4 Abs 2 Rz 15
6. <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 8 Rz 2
7. <i>Rot</i> in <i>Blau</i> (Hrsg), Testrecht (2025) Art 9; <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026) Art 4
8. <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 4 Anm 3 (Stand 10/2018, example.org)
9. <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.10</sup> Art 8 (Stand 2020, example.org); <i>Test</i> in <i>Blau</i> (Hrsg), Testrecht<sup>1.11</sup> Art 4 (Stand 2020, example.org)
10. <i>Test</i> in <i>Blau</i>, TR<sup>1.10</sup> Art 4 E 12 (Stand 10/2018)
11. OGH 1 Ob 1/20a, <i>Licht</i>, SZ 2020/1 = ZK 2020, 7 (krit <i>Test/Blau</i>) (9 f)
12. RIS-Justiz RS0000001 [T1–T3], zuletzt OGH 1 Ob 1/20a, Rz 8, SZ 2020/1
13. EuGH C-1/20, C-3/20 und C-5/20, <i>Probe ua</i>, ECLI:EU:C:2020:1, Rn 42 und 47
14. Ergänzende SA GA <i>Test</i> zu EuGH C-1/20, ECLI:EU:C:2020:2, Rn 8; Diss Op <i>Test</i> zu EGMR 04.03.2020, 123/20, <i>Probe/AT</i>, Rn 8
15. TestGH, <i>Fall</i> [2020], Rn 5; anders BGH I ZR 1/20, Rn 4, BGHZ 99, 7
16. Vgl ErwGr 60 RL (EU) 2019/1 (Test – T-RL), ABl L 2019/1, 3 idF RL (EU) 2023/2 iVm Art 2 Z 9 iii) Delegierte VO (EU) 2024/2, ABl L 2024/2 berichtigt ABl L 2024/3
17. Testordnung, JGS 1811/1 aF; ME Test 2021, 3/ME 27. GP 7 f
18. <i>Test</i>, Fragen zum Datenschutz, example.org/test (Rz 2, Stand 01.02.2025); <i>Test</i>, Der Datentest (Habil Testuniversität 2025) 7
19. EuG T-8/25 (anhängig); <i>Test</i>, Der Datentest (Preprint 2025)
20. Siehe auch Muster, Handbuch (2024) 9
21. <i>Test</i>, Wer schützt Daten?, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8

### Literaturverzeichnis vor Zusammenführung

<i>Blau</i> (Hrsg), Testrecht (2025)

<i>Blau</i> (Hrsg), Testrecht (2025)

<i>Blau</i> (Hrsg), Testrecht (2025)

<i>Blau</i> (Hrsg), Testrecht<sup>2</sup> (2026)

<i>Blau</i> (Hrsg), Testrecht (example.org)

<i>Blau</i> (Hrsg), Testrecht (example.org)

<i>Blau</i> (Hrsg), Testrecht (example.org)

<i>Gleich, Anna</i>, Titel N1 (2025)

<i>Gleich, Anton</i>, Titel N3 (2025)

<i>Gleich, B.</i>, Titel N2 (2025)

<i>Test</i>, Der Datentest (Habil Testuniversität 2025)

<i>Test</i>, Der Datentest (Preprint 2025) https://doi.org/10.0000/probe

<i>Test</i>, Fragen zum Datenschutz, https://example.org/test (Stand 01.02.2025)

<i>Test</i>, Rezension zu Test, Probe!, ZK 2025, 8

<i>Test</i>, Wer schützt Daten?, ZK 2025, 8

<i>Test</i>, Wer schützt Daten?, [FEHLER – Zeitschriftenabkürzung fehlt] 2025, 8

<i>Zinn</i>, A, in <i>Blau</i> (Hrsg), Sammeltest<sup>2</sup> (2025) § 12
