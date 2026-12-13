<script>
	import { enhance } from '$app/forms';
	import { STATUS, STATUS_LABEL } from '#lib/bewerbungen.js';

	/** @type {{ werte: Record<string, string>, fehler?: Record<string, string>, abbrechenHref: string, submitText: string }} */
	let { werte, fehler = {}, abbrechenHref, submitText } = $props();

	let sendet = $state(false);
	/** @type {HTMLFormElement | undefined} */
	let formEl = $state();

	// Nach einem Fehler direkt ins erste fehlerhafte Feld springen
	$effect(() => {
		if (Object.keys(fehler).length && formEl) {
			/** @type {HTMLElement | null} */ (formEl.querySelector('[aria-invalid="true"]'))?.focus();
		}
	});
</script>

<form
	bind:this={formEl}
	method="POST"
	class="box"
	novalidate
	use:enhance={() => {
		sendet = true;
		return async ({ update }) => {
			await update({ reset: false });
			sendet = false;
		};
	}}
>
	{#if Object.keys(fehler).length}
		<div class="alert error" role="alert">Bitte die markierten Felder korrigieren.</div>
	{/if}
	<div class="fields">
		<div>
			<label for="firma">Firma *</label>
			<input id="firma" name="firma" value={werte.firma} class:invalid={fehler.firma} placeholder="z. B. Helvetia Data AG" maxlength="100" required aria-invalid={!!fehler.firma} />
			{#if fehler.firma}<div class="err">{fehler.firma}</div>{/if}
		</div>
		<div>
			<label for="stelle">Stelle *</label>
			<input id="stelle" name="stelle" value={werte.stelle} class:invalid={fehler.stelle} placeholder="z. B. Praktikum Data Analytics" maxlength="100" required aria-invalid={!!fehler.stelle} />
			{#if fehler.stelle}<div class="err">{fehler.stelle}</div>{/if}
		</div>
		<div>
			<label for="status">Status</label>
			<select id="status" name="status" value={werte.status || 'beworben'}>
				{#each STATUS as s (s)}<option value={s}>{STATUS_LABEL[s]}</option>{/each}
			</select>
			{#if fehler.status}<div class="err">{fehler.status}</div>{/if}
		</div>
		<div>
			<label for="datum">Beworben am</label>
			<input id="datum" name="datum" type="date" value={werte.datum} />
			{#if fehler.datum}<div class="err">{fehler.datum}</div>{/if}
		</div>
		<div>
			<label for="kontakt">Kontaktperson</label>
			<input id="kontakt" name="kontakt" value={werte.kontakt} placeholder="z. B. Frau Meier (HR)" />
		</div>
		<div>
			<label for="cv">Verwendeter Lebenslauf</label>
			<input id="cv" name="cv" value={werte.cv} placeholder="z. B. CV_v3_Data" />
		</div>
		<div class="full">
			<label for="link">Link zum Inserat</label>
			<input id="link" name="link" value={werte.link} placeholder="jobs.ch/…" />
		</div>
		<div class="full">
			<label for="notizen">Notizen</label>
			<textarea id="notizen" name="notizen" maxlength="2000" placeholder="Was ist im Inserat wichtig? Was hast du im Anschreiben betont?">{werte.notizen}</textarea>
			{#if fehler.notizen}<div class="err">{fehler.notizen}</div>{/if}
		</div>
	</div>
	<div class="row" style="margin-top: 16px">
		<button class="btn primary" type="submit" disabled={sendet}>{sendet ? 'Speichert…' : submitText}</button>
		<a class="btn" href={abbrechenHref}>Abbrechen</a>
	</div>
</form>

<style>
	.fields { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
	.full { grid-column: 1 / -1; }
	@media (max-width: 760px) { .fields { grid-template-columns: 1fr; } }
</style>
