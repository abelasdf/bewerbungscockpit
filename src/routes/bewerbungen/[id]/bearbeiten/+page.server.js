import db from '#lib/server/db.js';
import { error, fail, redirect } from '@sveltejs/kit';
import { bewerbungAusFormular } from '#lib/bewerbungen.js';

export async function load({ params }) {
	const bewerbung = await db.getBewerbung(params.id);
	if (!bewerbung) error(404, 'Diese Bewerbung gibt es nicht (mehr).');
	return { bewerbung };
}

export const actions = {
	default: async ({ request, params }) => {
		const { werte, fehler } = bewerbungAusFormular(await request.formData());
		if (Object.keys(fehler).length) return fail(400, { werte, fehler });
		const ok = await db.updateBewerbung(params.id, werte);
		if (!ok) error(404, 'Diese Bewerbung gibt es nicht (mehr).');
		redirect(303, `/bewerbungen/${params.id}?ok=gespeichert`);
	}
};
