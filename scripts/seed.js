// Füllt die Datenbank mit Beispieldaten (fiktive Firmen) für Demo und Usability-Test.
// Aufruf: DB_URI="mongodb+srv://..." npm run seed
import { MongoClient } from 'mongodb';

const uri = process.env.DB_URI;
if (!uri) {
	console.error('Bitte DB_URI setzen, z. B.: DB_URI="mongodb+srv://..." npm run seed');
	process.exit(1);
}

/** @param {number} tage */
function vor(tage) {
	const d = new Date();
	d.setDate(d.getDate() - tage);
	return d.toISOString().slice(0, 10);
}
/** @param {number} tage */
function in_(tage) {
	return vor(-tage);
}

const beispiele = [
	{ firma: 'Helvetia Data AG', stelle: 'Praktikum Data Analytics', status: 'beworben', datum: vor(10), kontakt: 'Frau Meier (HR)', cv: 'CV_v3_Data', link: 'jobs.ch', notizen: 'Python und SQL im Anschreiben betont.', termine: [] },
	{ firma: 'Zürich Logistics', stelle: 'Werkstudent IT-Support 40 %', status: 'beworben', datum: vor(3), kontakt: 'Herr Keller', cv: 'CV_v2_allgemein', link: '', notizen: '', termine: [] },
	{ firma: 'Alpina Software', stelle: 'Nebenjob Frontend (Svelte)', status: 'beworben', datum: vor(1), kontakt: '', cv: 'CV_v3_Dev', link: '', notizen: '', termine: [] },
	{ firma: 'FinTrust Bank', stelle: 'Praktikum Business Analyst', status: 'interview', datum: vor(20), kontakt: 'Frau Rossi', cv: 'CV_v3_Data', link: '', notizen: '1. Runde per Teams. Fragen zu Prozessmodellierung vorbereiten.', termine: [{ titel: 'Interview 1. Runde (Teams)', datum: in_(2), zeit: '14:00' }] },
	{ firma: 'Stadtwerk Winterthur', stelle: 'Praktikum Digitalisierung', status: 'interview', datum: vor(25), kontakt: 'Herr Brunner', cv: 'CV_v2_allgemein', link: '', notizen: '', termine: [{ titel: 'Interview vor Ort', datum: in_(6), zeit: '09:30' }] },
	{ firma: 'Media Nord', stelle: 'Werkstudent Marketing-Analytics', status: 'absage', datum: vor(35), kontakt: '', cv: 'CV_v1', link: '', notizen: 'Absage per Mail, Stelle intern besetzt.', termine: [] }
];

const client = new MongoClient(uri);
try {
	await client.connect();
	const col = client.db('BewerbungsCockpitDB').collection('bewerbungen');
	await col.deleteMany({});
	const res = await col.insertMany(beispiele.map((b) => ({ ...b, erstelltAm: new Date() })));
	console.log(`${res.insertedCount} Beispiel-Bewerbungen gespeichert.`);
} finally {
	await client.close();
}
