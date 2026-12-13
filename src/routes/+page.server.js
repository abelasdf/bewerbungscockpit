import db from '#lib/server/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { isoDatum } from '#lib/bewerbungen.js';
import { STATUS } from '#lib/bewerbungen.js';

export async function load() {
	return {
		bewerbungen: await db.getBewerbungen()
	};
}

export const actions = {
	// Status direkt aus der Übersicht ändern (Pfeil-Buttons im Kanban)
	status: async ({ request }) => {
		const data = await request.formData();
		const id = String(data.get('id') ?? '');
		const status = String(data.get('status') ?? '');
		if (!STATUS.includes(status)) return fail(400, { fehler: 'Ungültiger Status.' });
		const ok = await db.setStatus(id, status);
		if (!ok) return fail(404, { fehler: 'Bewerbung nicht gefunden.' });
		redirect(303, `/?ok=status_${status}`);
	},

	// Erinnerung «Nachfassen» abhaken: Wartezeit beginnt neu
	nachgefasst: async ({ request }) => {
		const id = String((await request.formData()).get('id') ?? '');
		const ok = await db.updateBewerbung(id, { nachgefasstAm: isoDatum(new Date()) });
		if (!ok) return fail(404, { fehler: 'Bewerbung nicht gefunden.' });
		redirect(303, '/?ok=nachgefasst');
	}
};
