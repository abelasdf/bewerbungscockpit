<script>
	import { enhance } from '$app/forms';
	import { datumFormat } from '#lib/bewerbungen.js';

	/** @type {{ eintraege: Array<any> }} */
	let { eintraege } = $props();
</script>

<section class="box heute" aria-labelledby="heute-titel">
	<h2 id="heute-titel">Heute zu tun</h2>
	{#if eintraege.length === 0}
		<p class="hint">Keine Termine und nichts zum Nachfassen. Gut gemacht.</p>
	{:else}
		<ul>
			{#each eintraege as e, i (i)}
				<li>
					<span class="icon {e.art}" aria-hidden="true">{e.art === 'termin' ? '●' : '!'}</span>
					<a href="/bewerbungen/{e.id}">
						{#if e.art === 'termin'}
							<b>{e.titel}</b> – {e.firma} · {datumFormat(e.datum)}{e.zeit ? `, ${e.zeit}` : ''}
						{:else}
							<b>Nachfassen</b> bei {e.firma} – seit {e.tage} Tagen keine Antwort{e.nachgefasst ? ' (erneut)' : ''}
						{/if}
					</a>
					{#if e.art === 'nachfassen'}
						<form method="POST" action="/?/nachgefasst" use:enhance class="erledigt">
							<input type="hidden" name="id" value={e.id} />
							<button class="btn small" aria-label="Bei {e.firma} nachgefasst">✓ Nachgefasst</button>
						</form>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}
</section>

<style>
	.heute { margin-bottom: 18px; }
	ul { list-style: none; margin: 0; padding: 0; }
	li { display: flex; gap: 10px; align-items: baseline; padding: 7px 0; border-top: 1px solid #eef0f3; }
	li:first-child { border-top: 0; }
	li a { color: var(--text); flex: 1; }
	.erledigt { margin-left: auto; }
	.icon { font-size: 12px; width: 14px; text-align: center; font-weight: 700; }
	.icon.termin { color: var(--warn); }
	.icon.nachfassen { color: var(--accent); }
</style>
