<script>
	import BewerbungForm from '#lib/components/BewerbungForm.svelte';

	/** @type {{ data: { bewerbung: any }, form: any }} */
	let { data, form } = $props();

	let werte = $derived(form?.werte ?? data.bewerbung);
</script>

<svelte:head><title>Bearbeiten – {data.bewerbung.firma}</title></svelte:head>

<p><a href="/bewerbungen/{data.bewerbung._id}" class="btn small">← Zurück zur Bewerbung</a></p>
<h1>Bewerbung bearbeiten</h1>
<p class="sub">{data.bewerbung.firma} · {data.bewerbung.stelle}</p>

<BewerbungForm {werte} fehler={form?.fehler} abbrechenHref="/bewerbungen/{data.bewerbung._id}" submitText="Änderungen speichern" />
