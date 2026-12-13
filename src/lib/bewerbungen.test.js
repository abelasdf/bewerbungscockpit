import { describe, it, expect } from 'vitest';
import {
	bewerbungAusFormular,
	terminAusFormular,
	heuteZuTun,
	naechsteStatus,
	statistik,
	filtern,
	tageSeit,
	datumFormat
} from './bewerbungen.js';

/** @param {Record<string, string>} felder */
function formular(felder) {
	const fd = new FormData();
	for (const [k, v] of Object.entries(felder)) fd.set(k, v);
	return fd;
}

describe('bewerbungAusFormular', () => {
	it('akzeptiert Firma und Stelle als einzige Pflichtfelder', () => {
		const { werte, fehler } = bewerbungAusFormular(formular({ firma: ' Helvetia ', stelle: 'Praktikum' }));
		expect(fehler).toEqual({});
		expect(werte.firma).toBe('Helvetia');
		expect(werte.status).toBe('beworben');
	});

	it('meldet fehlende Pflichtfelder', () => {
		const { fehler } = bewerbungAusFormular(formular({ firma: '', stelle: '   ' }));
		expect(fehler.firma).toBeTruthy();
		expect(fehler.stelle).toBeTruthy();
	});

	it('lehnt ungültigen Status und ungültiges Datum ab', () => {
		const { fehler } = bewerbungAusFormular(
			formular({ firma: 'A', stelle: 'B', status: 'egal', datum: '12.11.2026' })
		);
		expect(fehler.status).toBeTruthy();
		expect(fehler.datum).toBeTruthy();
	});
});

describe('terminAusFormular', () => {
	it('verlangt Titel und Datum', () => {
		const { fehler } = terminAusFormular(formular({ titel: '', datum: '' }));
		expect(Object.keys(fehler)).toEqual(['titel', 'datum']);
	});
	it('akzeptiert einen gültigen Termin', () => {
		const { termin, fehler } = terminAusFormular(formular({ titel: 'Interview', datum: '2026-12-03', zeit: '14:00' }));
		expect(fehler).toEqual({});
		expect(termin.zeit).toBe('14:00');
	});
});

describe('tageSeit', () => {
	it('zählt ganze Tage', () => {
		expect(tageSeit('2026-11-24', new Date(2026, 11, 1))).toBe(7);
	});
});

describe('heuteZuTun', () => {
	const heute = new Date(2026, 11, 1);
	const daten = [
		{ _id: '1', firma: 'A', status: 'beworben', datum: '2026-11-20', termine: [] },
		{ _id: '2', firma: 'B', status: 'beworben', datum: '2026-11-29', termine: [] },
		{ _id: '3', firma: 'C', status: 'interview', datum: '2026-11-10', termine: [
			{ titel: 'Interview', datum: '2026-12-03', zeit: '14:00' },
			{ titel: 'Alt', datum: '2026-11-15', zeit: '09:00' }
		] }
	];

	it('zeigt kommende Termine zuerst und lässt vergangene weg', () => {
		const liste = heuteZuTun(daten, heute);
		expect(liste[0]).toMatchObject({ art: 'termin', firma: 'C', titel: 'Interview' });
		expect(liste.some((e) => e.titel === 'Alt')).toBe(false);
	});

	it('startet die Wartezeit nach dem Nachfassen neu', () => {
		const liste = heuteZuTun(
			[{ _id: '9', firma: 'D', status: 'beworben', datum: '2026-11-01', nachgefasstAm: '2026-11-28', termine: [] }],
			heute
		);
		expect(liste).toHaveLength(0);
		const spaeter = heuteZuTun(
			[{ _id: '9', firma: 'D', status: 'beworben', datum: '2026-11-01', nachgefasstAm: '2026-11-20', termine: [] }],
			heute
		);
		expect(spaeter[0]).toMatchObject({ art: 'nachfassen', tage: 11, nachgefasst: true });
	});

	it('erinnert erst nach 7 Tagen ans Nachfassen', () => {
		const liste = heuteZuTun(daten, heute);
		const nachfassen = liste.filter((e) => e.art === 'nachfassen');
		expect(nachfassen.map((e) => e.firma)).toEqual(['A']);
		expect(nachfassen[0].tage).toBe(11);
	});
});

describe('naechsteStatus', () => {
	it('führt von beworben zu Interview und dann zu Zusage/Absage', () => {
		expect(naechsteStatus('beworben')).toEqual(['interview']);
		expect(naechsteStatus('interview')).toEqual(['zusage', 'absage']);
		expect(naechsteStatus('absage')).toEqual([]);
	});
});

describe('statistik', () => {
	it('berechnet Antwortquote und Anzahl pro Status', () => {
		const s = statistik([{ status: 'beworben' }, { status: 'interview' }, { status: 'absage' }, { status: 'beworben' }]);
		expect(s.total).toBe(4);
		expect(s.antwortquote).toBe(50);
		expect(s.proStatus.interview).toBe(1);
	});
	it('funktioniert ohne Bewerbungen', () => {
		expect(statistik([]).antwortquote).toBe(0);
	});
});

describe('filtern und datumFormat', () => {
	it('sucht in Firma und Stelle ohne Gross-/Kleinschreibung', () => {
		const liste = [{ firma: 'Helvetia', stelle: 'Data' }, { firma: 'Zürich', stelle: 'IT-Support' }];
		expect(filtern(liste, 'support')).toHaveLength(1);
		expect(filtern(liste, '')).toHaveLength(2);
	});
	it('formatiert Datum Schweizer Art', () => {
		expect(datumFormat('2026-12-03')).toBe('03.12.2026');
		expect(datumFormat('')).toBe('–');
	});
});
