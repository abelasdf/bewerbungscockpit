import db from '#lib/server/db.js';
import { fail, redirect } from '@sveltejs/kit';
import { bewerbungAusFormular } from '#lib/bewerbungen.js';

export const actions = {
	default: async ({ request }) => {
		const { werte, fehler } = bewerbungAusFormular(await request.formData());
		if (Object.keys(fehler).length) {
			return fail(400, { werte, fehler });
		}
		const id = await db.createBewerbung(werte);
		redirect(303, `/bewerbungen/${id}?ok=erstellt`);
	}
};
