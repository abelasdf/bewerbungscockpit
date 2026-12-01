import { MongoClient, ObjectId } from 'mongodb';
import { DB_URI } from '$app/env/private';

const client = new MongoClient(DB_URI);
await client.connect();
const db = client.db('BewerbungsCockpitDB');
const bewerbungen = db.collection('bewerbungen');

/** @param {any} doc */
function toPlain(doc) {
	if (!doc) return null;
	return { ...doc, _id: doc._id.toString(), termine: doc.termine ?? [] };
}

/** @param {string} id */
function objectId(id) {
	return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

/** Alle Bewerbungen, neueste zuerst */
async function getBewerbungen() {
	const docs = await bewerbungen.find({}).sort({ datum: -1, _id: -1 }).toArray();
	return docs.map(toPlain);
}

/** @param {string} id */
async function getBewerbung(id) {
	const oid = objectId(id);
	if (!oid) return null;
	return toPlain(await bewerbungen.findOne({ _id: oid }));
}

/** @param {Record<string, string>} werte */
async function createBewerbung(werte) {
	const result = await bewerbungen.insertOne({ ...werte, termine: [], erstelltAm: new Date() });
	return result.insertedId.toString();
}

/**
 * @param {string} id
 * @param {Record<string, any>} werte
 */
async function updateBewerbung(id, werte) {
	const oid = objectId(id);
	if (!oid) return false;
	const result = await bewerbungen.updateOne({ _id: oid }, { $set: { ...werte, geaendertAm: new Date() } });
	return result.matchedCount === 1;
}

/**
 * @param {string} id
 * @param {string} status
 */
async function setStatus(id, status) {
	return updateBewerbung(id, { status });
}

/**
 * @param {string} id
 * @param {{ titel: string, datum: string, zeit: string }} termin
 */
async function addTermin(id, termin) {
	const oid = objectId(id);
	if (!oid) return false;
	const result = await bewerbungen.updateOne(
		{ _id: oid },
		/** @type {any} */ ({ $push: { termine: { $each: [termin], $sort: { datum: 1, zeit: 1 } } }, $set: { geaendertAm: new Date() } })
	);
	return result.matchedCount === 1;
}

/**
 * @param {string} id
 * @param {number} index
 */
async function deleteTermin(id, index) {
	const b = await getBewerbung(id);
	if (!b) return false;
	const termine = b.termine.filter((/** @type {any} */ _t, /** @type {number} */ i) => i !== index);
	return updateBewerbung(id, { termine });
}

/** @param {string} id */
async function deleteBewerbung(id) {
	const oid = objectId(id);
	if (!oid) return false;
	const result = await bewerbungen.deleteOne({ _id: oid });
	return result.deletedCount === 1;
}

export default {
	getBewerbungen,
	getBewerbung,
	createBewerbung,
	updateBewerbung,
	setStatus,
	addTermin,
	deleteTermin,
	deleteBewerbung
};
