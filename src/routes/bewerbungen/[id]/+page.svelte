<script>
	import { enhance } from '$app/forms';
	import { STATUS, STATUS_LABEL, datumFormat, tageSeit, isoDatum } from '#lib/bewerbungen.js';

	/** @type {{ data: { bewerbung: any }, form: any }} */
	let { data, form } = $props();

	let b = $derived(data.bewerbung);
	let terminOffen = $state(false);
	/** @type {number | null} */
	let terminLoeschenIndex = $state(null);
	let loeschenOffen = $state(false);
	let wartetSeit = $derived(b.status === 'beworben' && b.datum ? tageSeit(b.datum, new Date()) : null);

	$effect(() => {
		if (form?.terminFehler) terminOffen = true;
	});
</script>

<svelte:head><title>{b.firma} – BewerbungsCockpit</title></svelte:head>

<p><a href="/" class="btn small">← Zur Übersicht</a></p>

<div class="kopf">
	<div>
		<h1>{b.firma}</h1>
		<p class="sub">{b.stelle}</p>
	</div>
	<form method="POST" action="?/status" class="row" use:enhance>
		<label for="status" class="statuslabel">Status</label>
		<select id="status" name="status" value={b.status} onchange={(e) => e.currentTarget.form?.requestSubmit()}>
			{#each STATUS as s (s)}<option value={s}>{STATUS_LABEL[s]}</option>{/each}
		</select>
		<noscript><button class="btn small">Status speichern</button></noscript>
	</form>
</div>

<div class="grid">
	<div class="links">
		<section class="box">
			<h2>Infos</h2>
			<dl>
				<dt>Beworben am</dt>
				<dd>
					{datumFormat(b.datum)}
					{#if wartetSeit !== null}<span class="hint">(vor {wartetSeit} Tagen)</span>{/if}
				</dd>
				{#if b.status === 'beworben'}
					<dt>Nachgefasst</dt>
					<dd class="row">
						<span>{b.nachgefasstAm ? datumFormat(b.nachgefasstAm) : 'noch nicht'}</span>
						<form method="POST" action="?/nachgefasst" use:enhance>
							<button class="btn small">✓ Heute nachgefasst</button>
						</form>
					</dd>
				{/if}
				<dt>Kontaktperson</dt><dd>{b.kontakt || '–'}</dd>
				<dt>Lebenslauf</dt><dd>{b.cv || '–'}</dd>
				<dt>Inserat</dt>
				<dd>
					{#if b.link}
						<a href={b.link.startsWith('http') ? b.link : `https://${b.link}`} target="_blank" rel="noopener noreferrer">{b.link}</a>
					{:else}–{/if}
				</dd>
			</dl>
		</section>
		<section class="box">
			<h2>Notizen</h2>
			{#if b.notizen}<p class="notizen">{b.notizen}</p>{:else}<p class="hint">Noch keine Notizen.</p>{/if}
		</section>
	</div>

	<div class="rechts">
		<section class="box">
			<h2>Termine</h2>
			{#if b.termine.length === 0}
				<p class="hint">Keine Termine.</p>
			{:else}
				<ul class="termine">
					{#each b.termine as t, i (i)}
						<li>
							<span>{t.titel}</span>
							<span class="hint">{datumFormat(t.datum)}{t.zeit ? `, ${t.zeit}` : ''}</span>
							{#if terminLoeschenIndex === i}
								<form method="POST" action="?/terminLoeschen" use:enhance={() => { return async ({ update }) => { terminLoeschenIndex = null; await update(); }; }} class="row mini">
									<input type="hidden" name="index" value={i} />
									<button class="btn danger small">Löschen</button>
									<button type="button" class="btn small" onclick={() => (terminLoeschenIndex = null)}>Nein</button>
								</form>
							{:else}
								<button class="x" aria-label="Termin {t.titel} löschen" onclick={() => (terminLoeschenIndex = i)}>×</button>
							{/if}
						</li>
					{/each}
				</ul>
			{/if}

			{#if !terminOffen}
				<button class="btn small" onclick={() => (terminOffen = true)}>+ Termin hinzufügen</button>
			{:else}
				<form method="POST" action="?/termin" class="terminform" novalidate use:enhance>
					<label for="titel">Titel</label>
					<input id="titel" name="titel" value={form?.termin?.titel ?? ''} placeholder="z. B. Interview 2. Runde" class:invalid={form?.terminFehler?.titel} />
					{#if form?.terminFehler?.titel}<div class="err">{form.terminFehler.titel}</div>{/if}
					<div class="zwei">
						<div>
							<label for="tdatum">Datum</label>
							<input id="tdatum" name="datum" type="date" value={form?.termin?.datum ?? isoDatum(new Date())} />
							{#if form?.terminFehler?.datum}<div class="err">{form.terminFehler.datum}</div>{/if}
						</div>
						<div>
							<label for="tzeit">Zeit</label>
							<input id="tzeit" name="zeit" type="time" value={form?.termin?.zeit ?? '10:00'} />
						</div>
					</div>
					<div class="row" style="margin-top: 10px">
						<button class="btn primary small">Termin speichern</button>
						<button type="button" class="btn small" onclick={() => (terminOffen = false)}>Abbrechen</button>
					</div>
				</form>
			{/if}
		</section>

		<section class="box">
			<h2>Aktionen</h2>
			<div class="row">
				<a class="btn" href="/bewerbungen/{b._id}/bearbeiten">Bearbeiten</a>
				<button class="btn danger" onclick={() => (loeschenOffen = true)}>Löschen</button>
			</div>
			{#if loeschenOffen}
				<div class="confirm" role="alertdialog" aria-labelledby="del-titel">
					<b id="del-titel">Bewerbung wirklich löschen?</b>
					<p class="hint">Das kann nicht rückgängig gemacht werden.</p>
					<form method="POST" action="?/loeschen" class="row">
						<button class="btn danger small">Ja, löschen</button>
						<button type="button" class="btn small" onclick={() => (loeschenOffen = false)}>Abbrechen</button>
					</form>
				</div>
			{/if}
		</section>
	</div>
</div>

<style>
	.kopf { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; }
	.kopf select { width: auto; }
	.grid { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); gap: 16px; }
	.links, .rechts { display: flex; flex-direction: column; gap: 16px; }
	dl { display: grid; grid-template-columns: 150px 1fr; gap: 8px 12px; margin: 0; }
	dt { color: var(--muted); }
	dd { margin: 0; overflow-wrap: anywhere; }
	.notizen { white-space: pre-wrap; margin: 0; }
	.termine { list-style: none; padding: 0; margin: 0 0 10px; }
	.termine li { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; align-items: center; padding: 8px 0; border-top: 1px solid #eef0f3; }
	.termine li:first-child { border-top: 0; }
	.x { border: 0; background: none; color: var(--muted); font-size: 18px; cursor: pointer; line-height: 1; }
	.x:hover { color: var(--bad); }
	.terminform { margin-top: 8px; }
	.zwei { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
	.confirm { background: var(--bad-bg); border: 1px solid #efb7b2; border-radius: 10px; padding: 12px; margin-top: 12px; }
	.confirm p { margin: 4px 0 10px; }
	.statuslabel { margin: 0; font-size: 13px; color: var(--muted); }
	.mini { gap: 4px; flex-wrap: nowrap; }
	@media (max-width: 760px) { .grid { grid-template-columns: 1fr; } dl { grid-template-columns: 1fr; } }
</style>
