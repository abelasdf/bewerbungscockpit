<script>
	import BewerbungKarte from '#lib/components/BewerbungKarte.svelte';
	import HeuteZuTun from '#lib/components/HeuteZuTun.svelte';
	import { SPALTEN, heuteZuTun, filtern } from '#lib/bewerbungen.js';

	/** @type {{ data: { bewerbungen: Array<any> }, form: any }} */
	let { data, form } = $props();

	let suche = $state('');
	let gefiltert = $derived(filtern(data.bewerbungen, suche));
	let todo = $derived(heuteZuTun(data.bewerbungen, new Date()));
	let imInterview = $derived(data.bewerbungen.filter((b) => b.status === 'interview').length);
</script>

<h1>Meine Bewerbungen</h1>
<p class="sub">{data.bewerbungen.length} Bewerbungen · {imInterview} im Interview</p>

{#if form?.fehler}
	<div class="alert error" role="alert">{form.fehler}</div>
{/if}

{#if data.bewerbungen.length === 0}
	<div class="box leer">
		<h2>Noch keine Bewerbungen erfasst</h2>
		<p class="hint">Erfasse deine erste Bewerbung. Firma und Stelle reichen, den Rest kannst du später ergänzen.</p>
		<a class="btn primary" href="/bewerbungen/neu">+ Erste Bewerbung erfassen</a>
	</div>
{:else}
	<HeuteZuTun eintraege={todo} />

	<div class="row suche">
		<label for="suche" class="sr-only">Suche</label>
		<input id="suche" type="search" placeholder="Firma oder Stelle suchen" bind:value={suche} />
		<span class="hint">Pfeil → verschiebt eine Bewerbung in die nächste Spalte</span>
	</div>

	<div class="board">
		{#each SPALTEN as spalte (spalte.key)}
			{@const items = gefiltert.filter((b) => spalte.status.includes(b.status))}
			<section class="col" aria-label={spalte.titel}>
				<h2>{spalte.titel} <span>({items.length})</span></h2>
				{#each items as b (b._id)}
					<BewerbungKarte bewerbung={b} />
				{:else}
					<p class="empty">{suche ? 'Keine Treffer' : 'Keine Bewerbungen'}</p>
				{/each}
			</section>
		{/each}
	</div>
{/if}

<style>
	.suche { margin-bottom: 14px; }
	.suche input { max-width: 320px; }
	.board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
	.col { background: #eceef2; border-radius: 12px; padding: 12px; min-height: 240px; }
	.col h2 span { color: var(--muted); font-weight: 400; }
	.empty { color: var(--muted); font-size: 14px; text-align: center; padding: 20px 0; margin: 0; }
	.leer { text-align: center; padding: 40px 20px; }
	.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
	@media (max-width: 760px) { .board { grid-template-columns: 1fr; } }
</style>
