# AGENTS.md – BewerbungsCockpit

## Projekt
BewerbungsCockpit ist ein Prototyp für Studierende, um Bewerbungen (Praktikum, Nebenjob, Berufseinstieg) zu verwalten:
erfassen, Status verfolgen (beworben → Interview → Zusage/Absage), Termine festhalten, nachfassen.
Einzelprojekt im Modul Prototyping (ZHAW, HS26). Referenz-Mockup: https://tiny-fudge-e95c14.netlify.app

Stack: SvelteKit 3 (Svelte 5, JavaScript mit JSDoc), MongoDB Atlas (Treiber `mongodb`), Vitest, Deployment auf Netlify (`@sveltejs/adapter-netlify`).

## Befehle
- `npm run dev` – Entwicklungsserver
- `npm run test` – Unit-Tests (Vitest) für die Logik in `src/lib/bewerbungen.js`
- `npm run check` – Typen prüfen (svelte-check)
- `npm run build` – Produktions-Build für Netlify
- `DB_URI="..." npm run seed` – Beispieldaten in die Datenbank schreiben (löscht vorhandene Bewerbungen!)

## Projektstruktur
- `src/routes/` – Seiten: `/` (Übersicht/Kanban), `/bewerbungen/neu`, `/bewerbungen/[id]`, `/bewerbungen/[id]/bearbeiten`, `/statistik`
- `src/lib/components/` – UI-Komponenten (Navbar, BewerbungKarte, BewerbungForm, HeuteZuTun, StatusBadge, Toast)
- `src/lib/bewerbungen.js` – reine Logik (Validierung, «Heute zu tun», Statistik, Filter), ohne Datenbank
- `src/lib/server/db.js` – einziger Zugriff auf MongoDB (DB `BewerbungsCockpitDB`, Collection `bewerbungen`)
- `src/env.js` – deklariert die Umgebungsvariable `DB_URI`

## Datenmodell (Collection `bewerbungen`)
`{ firma, stelle, status: 'beworben'|'interview'|'zusage'|'absage', datum: 'YYYY-MM-DD', kontakt, cv, link, notizen, termine: [{ titel, datum, zeit }], erstelltAm, geaendertAm }`

## Konventionen
- Svelte 5 Runes (`$state`, `$derived`, `$props`, `$effect`), keine Legacy-Syntax.
- Imports über `#lib/...` mit Dateiendung, z. B. `#lib/bewerbungen.js`.
- Formulare mit SvelteKit Form Actions (`+page.server.js`) und `use:enhance`; nach Erfolg `redirect(303, '...?ok=<code>')`, der Toast zeigt die Meldung.
- Validierung serverseitig in `bewerbungen.js`; Fehler mit `fail(400, { werte, fehler })` zurückgeben und beim Feld anzeigen.
- UI-Texte auf Deutsch (Schweizer Schreibweise, kein ß), Code-Bezeichner auf Deutsch wie im Bestand.
- Styling: globale Basis in `src/app.css`, sonst komponentenbezogenes `<style>`. Kein CSS-Framework.

## Arbeitsregeln
- Neue Logik als reine Funktion in `src/lib/bewerbungen.js` und mit Tests in `bewerbungen.test.js`.
- Vor jedem Commit: `npm run check` und `npm run test` müssen grün sein, `npm run build` muss durchlaufen.
- Keine neuen Dependencies ohne Rückfrage.
- Niemals `.env` oder Zugangsdaten committen (`DB_URI` nur lokal in `.env` und in Netlify).
- Commits: Conventional Commits auf Deutsch, z. B. `feat: Termine auf Detailseite (closes #3)`.
