<script>
	import BewerbungForm from '#lib/components/BewerbungForm.svelte';
	import { isoDatum } from '#lib/bewerbungen.js';

	/** @type {{ form: any }} */
	let { form } = $props();

	const leer = { firma: '', stelle: '', status: 'beworben', datum: isoDatum(new Date()), kontakt: '', cv: '', link: '', notizen: '' };
	let werte = $derived(form?.werte ?? leer);
</script>

<svelte:head><title>Neue Bewerbung – BewerbungsCockpit</title></svelte:head>

<p><a href="/" class="btn small">← Zur Übersicht</a></p>
<h1>Neue Bewerbung</h1>
<p class="sub">Pflichtfelder: Firma und Stelle. Alles andere kannst du später ergänzen.</p>

<BewerbungForm {werte} fehler={form?.fehler} abbrechenHref="/" submitText="Speichern" />
