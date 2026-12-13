<script>
	// Zeigt eine kurze Bestätigung an, wenn die URL ?ok=... enthält (nach dem Speichern).
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import { untrack } from 'svelte';

	/** @type {Record<string, string>} */
	const MELDUNGEN = {
		erstellt: 'Bewerbung gespeichert',
		gespeichert: 'Änderungen gespeichert',
		geloescht: 'Bewerbung gelöscht',
		status: 'Status geändert',
		termin: 'Termin gespeichert',
		termin_geloescht: 'Termin gelöscht',
		termin_interview: 'Termin gespeichert · Status auf «Interview» gesetzt',
		status_beworben: 'Status: Beworben',
		status_interview: 'Verschoben nach «Interview»',
		status_zusage: 'Verschoben nach «Ergebnis» (Zusage)',
		status_absage: 'Verschoben nach «Ergebnis» (Absage)',
		nachgefasst: 'Als nachgefasst markiert · Erinnerung in 7 Tagen wieder'
	};

	let text = $state('');
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;
	let zuletzt = '';

	$effect(() => {
		const href = page.url.href;
		const ok = page.url.searchParams.get('ok');
		if (!ok || href === zuletzt) return;
		zuletzt = href;
		untrack(() => {
			if (MELDUNGEN[ok]) {
				text = MELDUNGEN[ok];
				clearTimeout(timer);
				timer = setTimeout(() => (text = ''), 2800);
			}
			// ?ok=... aus der Adresszeile entfernen, ohne neu zu laden
			const url = new URL(href);
			url.searchParams.delete('ok');
			replaceState(url, {});
		});
	});
</script>

<div class="toast" class:show={text} role="status" aria-live="polite">{text}</div>

<style>
	.toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); max-width: calc(100vw - 32px); text-align: center; background: #1d2330; color: #fff; padding: 10px 18px; border-radius: 8px; font-size: 14px; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
	.toast.show { opacity: 1; }
</style>
