<script>
	import { enhance } from '$app/forms';
	import StatusBadge from './StatusBadge.svelte';
	import { naechsteStatus, datumFormat, STATUS_LABEL } from '#lib/bewerbungen.js';

	/** @type {{ bewerbung: any }} */
	let { bewerbung } = $props();

	let naechster = $derived(naechsteStatus(bewerbung.status));
	let termin = $derived(bewerbung.termine?.[0]);
	let ergebnis = $derived(['zusage', 'absage'].includes(bewerbung.status));
</script>

<article class="card">
	<a class="link" href="/bewerbungen/{bewerbung._id}">
		<div class="firma">{bewerbung.firma}</div>
		<div class="stelle">{bewerbung.stelle}</div>
	</a>
	<div class="meta">
		<span>
			{#if termin}
				Termin {datumFormat(termin.datum)}{termin.zeit ? `, ${termin.zeit}` : ''}
			{:else}
				seit {datumFormat(bewerbung.datum)}
			{/if}
		</span>
		{#if ergebnis}<StatusBadge status={bewerbung.status} />{/if}
	</div>
	{#if naechster.length}
		<form method="POST" action="/?/status" use:enhance class="aktionen">
			<input type="hidden" name="id" value={bewerbung._id} />
			{#each naechster as s (s)}
				<button class="move" name="status" value={s} aria-label="{bewerbung.firma}: auf {STATUS_LABEL[s]} setzen">
					{STATUS_LABEL[s]} →
				</button>
			{/each}
		</form>
	{/if}
</article>

<style>
	.card { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 11px 12px; margin-bottom: 10px; }
	.card:hover { border-color: var(--accent); }
	.link { color: inherit; text-decoration: none; display: block; }
	.firma { font-weight: 700; }
	.stelle { color: var(--muted); font-size: 14px; }
	.meta { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 13px; color: var(--muted); gap: 8px; }
	.aktionen { display: flex; justify-content: flex-end; gap: 6px; margin-top: 8px; }
	.move { border: 1px solid var(--line); background: #fff; border-radius: 6px; padding: 3px 9px; cursor: pointer; font-size: 13px; font-family: inherit; }
	.move:hover { background: var(--accent-bg); }
</style>
