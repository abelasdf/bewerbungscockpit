// Reine Logik rund um Bewerbungen (ohne Datenbank), damit sie getestet werden kann.

export const STATUS = ['beworben', 'interview', 'zusage', 'absage'];

/** @type {Record<string, string>} */
export const STATUS_LABEL = {
	beworben: 'Beworben',
	interview: 'Interview',
	zusage: 'Zusage',
	absage: 'Absage'
};

/** Nach wie vielen Tagen ohne Antwort ein Hinweis «Nachfassen» erscheint */
export const NACHFASSEN_NACH_TAGEN = 7;

/**
 * Spalten der Übersicht (Kanban). Zusage und Absage landen gemeinsam in «Ergebnis».
 */
export const SPALTEN = [
	{ key: 'beworben', titel: 'Beworben', status: ['beworben'] },
	{ key: 'interview', titel: 'Interview', status: ['interview'] },
	{ key: 'ergebnis', titel: 'Ergebnis', status: ['zusage', 'absage'] }
];

/**
 * Liest die Formularfelder einer Bewerbung aus und prüft sie.
 * @param {FormData} formData
 * @returns {{ werte: Record<string, string>, fehler: Record<string, string> }}
 */
export function bewerbungAusFormular(formData) {
	const text = (/** @type {string} */ name) => String(formData.get(name) ?? '').trim();
	const werte = {
		firma: text('firma'),
		stelle: text('stelle'),
		status: text('status') || 'beworben',
		datum: text('datum'),
		kontakt: text('kontakt'),
		cv: text('cv'),
		link: text('link'),
		notizen: text('notizen')
	};

	/** @type {Record<string, string>} */
	const fehler = {};
	if (!werte.firma) fehler.firma = 'Gib eine Firma ein.';
	if (!werte.stelle) fehler.stelle = 'Gib eine Stelle ein.';
	if (!STATUS.includes(werte.status)) fehler.status = 'Wähle einen gültigen Status.';
	if (werte.datum && !/^\d{4}-\d{2}-\d{2}$/.test(werte.datum)) fehler.datum = 'Gib ein gültiges Datum ein.';
	if (werte.firma.length > 100) fehler.firma = 'Höchstens 100 Zeichen.';
	if (werte.stelle.length > 100) fehler.stelle = 'Höchstens 100 Zeichen.';
	if (werte.notizen.length > 2000) fehler.notizen = 'Höchstens 2000 Zeichen.';

	return { werte, fehler };
}

/**
 * Liest einen Termin aus dem Formular und prüft ihn.
 * @param {FormData} formData
 */
export function terminAusFormular(formData) {
	const titel = String(formData.get('titel') ?? '').trim();
	const datum = String(formData.get('datum') ?? '').trim();
	const zeit = String(formData.get('zeit') ?? '').trim();
	/** @type {Record<string, string>} */
	const fehler = {};
	if (!titel) fehler.titel = 'Gib einen Titel ein.';
	if (!/^\d{4}-\d{2}-\d{2}$/.test(datum)) fehler.datum = 'Gib ein gültiges Datum ein.';
	if (zeit && !/^\d{2}:\d{2}$/.test(zeit)) fehler.zeit = 'Gib eine gültige Zeit ein.';
	return { termin: { titel, datum, zeit }, fehler };
}

/**
 * Ganze Tage zwischen zwei Daten (YYYY-MM-DD bzw. Date).
 * @param {string} datum
 * @param {Date} heute
 */
export function tageSeit(datum, heute) {
	if (!datum) return 0;
	const start = new Date(datum + 'T00:00:00');
	const ende = new Date(heute.getFullYear(), heute.getMonth(), heute.getDate());
	return Math.floor((ende.getTime() - start.getTime()) / 86400000);
}

/** @param {Date} d */
export function isoDatum(d) {
	const m = String(d.getMonth() + 1).padStart(2, '0');
	const t = String(d.getDate()).padStart(2, '0');
	return `${d.getFullYear()}-${m}-${t}`;
}

/**
 * Liste «Heute zu tun»: kommende Termine und Bewerbungen zum Nachfassen.
 * @param {Array<any>} bewerbungen
 * @param {Date} heute
 */
export function heuteZuTun(bewerbungen, heute) {
	const heuteIso = isoDatum(heute);
	/** @type {Array<{ id: string, art: 'termin' | 'nachfassen', titel: string, firma: string, datum: string, zeit?: string, tage?: number, nachgefasst?: boolean }>} */
	const liste = [];

	for (const b of bewerbungen) {
		for (const t of b.termine ?? []) {
			if (t.datum >= heuteIso) {
				liste.push({ id: b._id, art: 'termin', titel: t.titel, firma: b.firma, datum: t.datum, zeit: t.zeit });
			}
		}
		if (b.status === 'beworben' && b.datum) {
			// Nach dem Nachfassen beginnt die Wartezeit von vorne
			const seit = b.nachgefasstAm && b.nachgefasstAm > b.datum ? b.nachgefasstAm : b.datum;
			const tage = tageSeit(seit, heute);
			if (tage >= NACHFASSEN_NACH_TAGEN) {
				liste.push({ id: b._id, art: 'nachfassen', titel: 'Nachfassen', firma: b.firma, datum: '', tage, nachgefasst: !!b.nachgefasstAm });
			}
		}
	}

	return liste.sort((a, b) => {
		if (a.art !== b.art) return a.art === 'termin' ? -1 : 1;
		if (a.art === 'termin') return (a.datum + (a.zeit ?? '')).localeCompare(b.datum + (b.zeit ?? ''));
		return (b.tage ?? 0) - (a.tage ?? 0);
	});
}

/**
 * Nächster sinnvoller Status für die Pfeil-Buttons im Kanban.
 * @param {string} status
 * @returns {string[]}
 */
export function naechsteStatus(status) {
	if (status === 'beworben') return ['interview'];
	if (status === 'interview') return ['zusage', 'absage'];
	return [];
}

/**
 * Kennzahlen für die Statistik-Seite.
 * @param {Array<any>} bewerbungen
 */
export function statistik(bewerbungen) {
	const total = bewerbungen.length;
	/** @type {Record<string, number>} */
	const proStatus = Object.fromEntries(STATUS.map((s) => [s, 0]));
	for (const b of bewerbungen) {
		if (proStatus[b.status] !== undefined) proStatus[b.status]++;
	}
	const mitAntwort = total - proStatus.beworben;
	const antwortquote = total === 0 ? 0 : Math.round((mitAntwort / total) * 100);
	return { total, proStatus, antwortquote };
}

/**
 * Filtert nach Suchbegriff (Firma oder Stelle).
 * @param {Array<any>} bewerbungen
 * @param {string} suche
 */
export function filtern(bewerbungen, suche) {
	const q = suche.trim().toLowerCase();
	if (!q) return bewerbungen;
	return bewerbungen.filter((b) => `${b.firma} ${b.stelle}`.toLowerCase().includes(q));
}

/** @param {string} datum */
export function datumFormat(datum) {
	if (!datum) return '–';
	const [j, m, t] = datum.split('-');
	return `${t}.${m}.${j}`;
}
