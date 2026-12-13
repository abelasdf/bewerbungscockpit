# Usability-Test – Testskript

**Produkt:** BewerbungsCockpit (getestete Version: Tag `v0.1-usability-test`)
**Datum / Ort:** 16.12.2026, Kleinklasse ZHAW (moderiert, vor Ort)
**Dauer pro Person:** ca. 12–15 Minuten
**Methode:** Moderierter Test mit lautem Denken (Thinking Aloud), danach SUS-Fragebogen
**Gerät:** Laptop der Testperson oder des Moderators, Browser, Link zur getesteten Version

## Ziele des Tests
1. Verstehen Studierende ohne Erklärung, wie man eine Bewerbung erfasst und ihren Stand ändert?
2. Ist der Kanban (Beworben / Interview / Ergebnis) als Übersicht verständlich?
3. Wird «Heute zu tun» (Termine, Nachfassen) bemerkt und verstanden?
4. Wie gut ist die Gebrauchstauglichkeit insgesamt? (SUS-Wert, Ziel ≥ 70)

## Kennzahlen
- **Erfolgsquote** pro Aufgabe (gelöst ohne Hilfe / mit Hilfe / nicht gelöst)
- **Zeit** pro Aufgabe (Stoppuhr am Handy, ungefähr reicht)
- **Fehler / Umwege** (z. B. falscher Klick, zurück, Suche nach einem Button)
- **SUS-Wert** (0–100)
- Wichtige **Aussagen** der Testperson (wörtlich)

## Vorbereitung (vor dem Termin)
- [ ] Getestete Version öffnen und prüfen, dass die 6 Beispiel-Bewerbungen da sind
- [ ] Pro Testperson: 1 Protokollbogen + 1 SUS-Bogen ausdrucken (oder am Handy)
- [ ] Stoppuhr bereit
- [ ] Zwischen zwei Personen: Testdaten kurz zurücksetzen (Bewerbung «Limmat Solutions AG» löschen)

## Ablauf

### 1. Begrüssung (1 Min.) – vorlesen
> «Danke, dass du mitmachst. Ich teste meine App, nicht dich. Es gibt keine falschen Antworten. Wenn etwas unklar ist, liegt das an der App. Bitte sag laut, was du denkst, was du suchst und was du erwartest. Ich helfe dir während der Aufgaben möglichst nicht, damit ich sehe, wo es hakt. Ich notiere mir Beobachtungen, aber keine Namen. Ist das okay für dich?»

### 2. Kurzer Kontext (1 Min.) – vorlesen
> «Stell dir vor: Du bewirbst dich gerade für Praktika und Nebenjobs und nutzt diese App, um den Überblick zu behalten. Ein paar Bewerbungen sind schon erfasst.»

Dann: Startseite zeigen. **Erste Frage (ohne Klicken):** «Was siehst du hier? Wofür ist diese Seite da?»

### 3. Aufgaben – einzeln vorlesen, Zeit stoppen

| # | Aufgabe (vorlesen) | Erfolgskriterium |
|---|---|---|
| A1 | «Welche Termine stehen in den nächsten Tagen an?» | Nennt die Interviews aus «Heute zu tun» oder aus der Spalte «Interview» |
| A2 | «Du hast dich gerade bei **Limmat Solutions AG** für ein **Praktikum Software Engineering** beworben. Halte das in der App fest.» | Bewerbung gespeichert, erscheint in «Beworben» |
| A3 | «**FinTrust Bank** hat dich zur **2. Interview-Runde** eingeladen, am **Freitag um 10:00**. Trage das ein.» | Termin auf der Detailseite von FinTrust gespeichert |
| A4 | «**Stadtwerk Winterthur** hat dir eine **Zusage** gegeben. Halte das fest.» | Status «Zusage», Karte in «Ergebnis» |
| A5 | «Bei **Helvetia Data AG** ist ab jetzt **Herr Huber** deine Kontaktperson. Ändere das.» | Kontaktperson über «Bearbeiten» geändert und gespeichert |
| A6 | «Du hast heute bei **Helvetia Data AG** telefonisch nachgefragt, wie es aussieht. Halte das fest.» | «Nachgefasst» geklickt (Startseite oder Detailseite) |
| A7 | «Wie viel Prozent deiner Bewerbungen haben bisher eine Antwort bekommen?» | Findet die Statistik und nennt die Antwortquote |

Hinweise für die Moderation:
- Hilfe nur, wenn die Person nach ca. 2 Minuten feststeckt. Dann notieren: «mit Hilfe».
- Bei Stille nachfragen: «Was denkst du gerade?» / «Was suchst du?»
- Nicht erklären, warum etwas so ist.

### 4. Abschlussfragen (2 Min.)
1. «Was hat dir am besten gefallen?»
2. «Was war am schwierigsten oder hat dich gestört?»
3. «Würdest du so eine App für deine eigenen Bewerbungen nutzen? Warum (nicht)?»
4. «Wann erscheint deiner Meinung nach ‹Nachfassen› in ‹Heute zu tun›?» (prüft offenen Punkt H10 aus der heuristischen Evaluation)
5. Nur bei Test am Smartphone: «Wie gut hast du die Spalte ‹Ergebnis› gefunden?» (offener Punkt H7)

### 5. SUS-Fragebogen (2 Min.)
Bogen ausfüllen lassen (10 Aussagen, Skala 1–5). Nicht kommentieren.

### 6. Dank
> «Vielen Dank, das hilft mir sehr!»

## Nach dem Test
- Protokolle und SUS-Bögen ohne Namen fotografieren/scannen → `docs/usability-test/nachweise/`
- Werte in die Auswertungstabelle übertragen → Kapitel 3.5 der README
