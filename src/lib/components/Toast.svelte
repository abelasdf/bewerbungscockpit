<script>
	// Zeigt eine kurze Bestätigung an, wenn die URL ?ok=... enthält (nach dem Speichern).
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';

	/** @type {Record<string, string>} */
	const MELDUNGEN = {
		erstellt: 'Bewerbung gespeichert',
		gespeichert: 'Änderungen gespeichert',
		geloescht: 'Bewerbung gelöscht',
		status: 'Status geändert',
		termin: 'Termin gespeichert',
		termin_geloescht: 'Termin gelöscht'
	};

	let text = $state('');
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;

	$effect(() => {
		const ok = page.url.searchParams.get('ok');
		if (ok && MELDUNGEN[ok]) {
			text = MELDUNGEN[ok];
			const url = new URL(page.url.href);
			url.searchParams.delete('ok');
			replaceState(url, page.state);
			clearTimeout(timer);
			timer = setTimeout(() => (text = ''), 2500);
		}
	});
</script>

<div class="toast" class:show={text} role="status" aria-live="polite">{text}</div>

<style>
	.toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: #1d2330; color: #fff; padding: 10px 18px; border-radius: 8px; font-size: 14px; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
	.toast.show { opacity: 1; }
</style>
