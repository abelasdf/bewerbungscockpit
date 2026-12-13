# Heuristische Evaluation – BewerbungsCockpit

**Methode:** Expert Review nach den 10 Usability-Heuristiken von Jakob Nielsen (Nielsen Norman Group, «10 Usability Heuristics for User Interface Design»).
**Zeitpunkt:** 13.12.2026, vor dem Usability-Test vom 16.12.2026
**Geprüfte Version:** Commit `5ad79a7` (Stand Übung 11), Desktop (1100 px) und Smartphone (390 px)
**Ziel:** Offensichtliche Usability-Probleme vor dem Test mit echten Nutzenden beheben, damit der Test die eigentlichen Fragen beantwortet (Verständlichkeit der Workflows) statt bekannter Kleinigkeiten.

**Schweregrad** (nach Nielsen): 0 = kein Problem · 1 = kosmetisch · 2 = gering · 3 = gross · 4 = katastrophal

## Befunde

| # | Heuristik | Befund | Schwere | Massnahme | Status |
|---|---|---|---|---|---|
| 1 | H1 Sichtbarkeit des Systemstatus | Nach dem Verschieben einer Karte im Kanban (Pfeil-Button) erscheint keine Bestätigung. Auf der Detailseite dagegen schon. | 2 | Toast «Verschoben nach …» auch im Kanban | ✅ behoben |
| 2 | H1 Sichtbarkeit des Systemstatus | Beim Erfassen eines Termins wechselt der Status still von «Beworben» auf «Interview». Nutzende merken nicht, warum die Karte die Spalte gewechselt hat. | 2 | Meldung «Termin gespeichert · Status auf ‹Interview› gesetzt» | ✅ behoben |
| 3 | H3 Benutzerkontrolle und Freiheit | Die Erinnerung «Nachfassen» lässt sich nicht abhaken. Sie bleibt stehen, bis der Status ändert, auch wenn man schon nachgefragt hat. | 3 | Button «✓ Nachgefasst» in «Heute zu tun» und auf der Detailseite; Erinnerung kommt nach 7 Tagen wieder | ✅ behoben |
| 4 | H5 Fehlervermeidung | Termine werden mit einem Klick auf «×» ohne Rückfrage gelöscht (Verwechslungsgefahr mit «schliessen»). | 3 | Kurze Rückfrage «Löschen / Nein» direkt in der Zeile | ✅ behoben |
| 5 | H9 Fehler erkennen und beheben | Bei Fehlern im Formular erscheint die Meldung oben, der Fokus bleibt aber beim Button. Bei langen Formularen (Smartphone) ist das fehlerhafte Feld nicht sichtbar. | 2 | Fokus springt automatisch ins erste fehlerhafte Feld | ✅ behoben |
| 6 | H4 Konsistenz und Standards | Zurück-Links heissen unterschiedlich («← Zurück», «← Alle Bewerbungen») und führen teils an verschiedene Orte. | 1 | Einheitlich: «← Zur Übersicht» bzw. «← Zurück zur Bewerbung» | ✅ behoben |
| 7 | H8 Ästhetik und minimalistisches Design | Auf der Detailseite steht der Status doppelt (Badge und Dropdown daneben). | 1 | Badge entfernt, Dropdown mit Beschriftung «Status» | ✅ behoben |
| 8 | H8 / responsives Design | Auf dem Smartphone braucht die Kopfzeile drei Zeilen und bleibt beim Scrollen oben kleben, ein Viertel des Bildschirms geht verloren. | 2 | Kompakte Kopfzeile (Logo + «+ Neu» in einer Zeile, Navigation darunter) | ✅ behoben |
| 9 | H1 / technisch | Nach einer Erfolgsmeldung konnte die Seite in eine Endlosschleife geraten (Toast-Komponente), der Browser reagierte nicht mehr. Gefunden beim automatisierten Durchklicken. | 4 | Logik der Toast-Komponente korrigiert | ✅ behoben |
| 10 | H7 Flexibilität und Effizienz | Auf dem Smartphone muss man lange scrollen, um die Spalte «Ergebnis» zu erreichen. | 1 | Beobachten im Usability-Test, ggf. Spalten einklappbar machen | ⏳ offen |
| 11 | H10 Hilfe und Dokumentation | Es gibt keine Erklärung, wann «Nachfassen» erscheint (nach 7 Tagen ohne Antwort). | 1 | Im Usability-Test prüfen, ob die Regel verstanden wird | ⏳ offen |

Geprüft ohne Befund: H2 (Übereinstimmung mit der realen Welt: Begriffe wie «Beworben», «Interview», «Zusage» sind vertraut) und H6 (Wiedererkennen statt Erinnern: Status als Spalten, nächster Schritt als Button sichtbar).

## Ergebnis
9 von 11 Befunden wurden vor dem Usability-Test behoben (Commits vom 13.12.2026). Die zwei offenen Punkte fliessen als Beobachtungsfragen in den Usability-Test ein.
