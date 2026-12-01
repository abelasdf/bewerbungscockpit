import db from '#lib/server/db.js';
import { statistik } from '#lib/bewerbungen.js';

export async function load() {
	return { stats: statistik(await db.getBewerbungen()) };
}
