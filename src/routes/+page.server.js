import db from '#lib/server/db.js';
import { fail } from '@sveltejs/kit';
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
		return { erfolg: true };
	}
};
