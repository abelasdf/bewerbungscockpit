<script>
	import { STATUS, STATUS_LABEL } from '#lib/bewerbungen.js';

	/** @type {{ data: { stats: { total: number, antwortquote: number, proStatus: Record<string, number> } } }} */
	let { data } = $props();

	let s = $derived(data.stats);
	let max = $derived(Math.max(1, ...STATUS.map((k) => s.proStatus[k])));
</script>

<svelte:head><title>Statistik – BewerbungsCockpit</title></svelte:head>

<h1>Statistik</h1>
<p class="sub">Wie läuft deine Bewerbungsphase?</p>

<div class="stats">
	<div class="stat"><div class="n">{s.total}</div><div class="l">Bewerbungen total</div></div>
	<div class="stat"><div class="n">{s.antwortquote} %</div><div class="l">Antwortquote</div></div>
	<div class="stat"><div class="n">{s.proStatus.interview}</div><div class="l">Im Interview</div></div>
	<div class="stat"><div class="n">{s.proStatus.zusage}</div><div class="l">Zusagen</div></div>
</div>

<section class="box">
	<h2>Bewerbungen nach Status</h2>
	{#each STATUS as k (k)}
		<div class="barrow">
			<span>{STATUS_LABEL[k]}</span>
			<div class="track"><div class="fill f-{k}" style="width: {(s.proStatus[k] / max) * 100}%"></div></div>
			<b>{s.proStatus[k]}</b>
		</div>
	{/each}
	<p class="hint">Antwortquote = Anteil der Bewerbungen, auf die eine Antwort kam (Interview, Zusage oder Absage).</p>
</section>

<style>
	.stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
	.stat { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 14px; }
	.n { font-size: 26px; font-weight: 700; }
	.l { color: var(--muted); font-size: 13px; }
	.barrow { display: grid; grid-template-columns: 90px 1fr 30px; gap: 10px; align-items: center; margin: 8px 0; }
	.track { background: #eceef2; border-radius: 6px; height: 14px; overflow: hidden; }
	.fill { height: 100%; background: var(--accent); }
	.f-interview { background: var(--warn); }
	.f-zusage { background: var(--ok); }
	.f-absage { background: var(--bad); }
	@media (max-width: 760px) { .stats { grid-template-columns: 1fr 1fr; } }
</style>
