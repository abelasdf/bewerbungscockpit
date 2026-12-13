import db from '#lib/server/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { STATUS, terminAusFormular, isoDatum } from '#lib/bewerbungen.js';

export async function load({ params }) {
	const bewerbung = await db.getBewerbung(params.id);
	if (!bewerbung) error(404, 'Diese Bewerbung gibt es nicht (mehr).');
	return { bewerbung };
}

export const actions = {
	status: async ({ request, params }) => {
		const status = String((await request.formData()).get('status') ?? '');
		if (!STATUS.includes(status)) return fail(400, { statusFehler: 'Ungültiger Status.' });
		await db.setStatus(params.id, status);
		redirect(303, `/bewerbungen/${params.id}?ok=status_${status}`);
	},

	termin: async ({ request, params }) => {
		const { termin, fehler } = terminAusFormular(await request.formData());
		if (Object.keys(fehler).length) return fail(400, { termin, terminFehler: fehler });
		await db.addTermin(params.id, termin);
		// Ein Termin bedeutet meistens: Einladung zum Interview erhalten
		const b = await db.getBewerbung(params.id);
		if (b?.status === 'beworben') {
			await db.setStatus(params.id, 'interview');
			redirect(303, `/bewerbungen/${params.id}?ok=termin_interview`);
		}
		redirect(303, `/bewerbungen/${params.id}?ok=termin`);
	},

	terminLoeschen: async ({ request, params }) => {
		const index = Number((await request.formData()).get('index'));
		await db.deleteTermin(params.id, index);
		redirect(303, `/bewerbungen/${params.id}?ok=termin_geloescht`);
	},

	nachgefasst: async ({ params }) => {
		await db.updateBewerbung(params.id, { nachgefasstAm: isoDatum(new Date()) });
		redirect(303, `/bewerbungen/${params.id}?ok=nachgefasst`);
	},

	loeschen: async ({ params }) => {
		await db.deleteBewerbung(params.id);
		redirect(303, '/?ok=geloescht');
	}
};
