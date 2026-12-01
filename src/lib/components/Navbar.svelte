<script>
	import { page } from '$app/state';

	let pfad = $derived(page.url.pathname);
</script>

<header>
	<div class="bar">
		<a class="logo" href="/">BewerbungsCockpit</a>
		<nav>
			<a href="/" class:active={pfad === '/'}>Bewerbungen</a>
			<a href="/statistik" class:active={pfad === '/statistik'}>Statistik</a>
		</nav>
		<div class="spacer"></div>
		<a class="btn primary" href="/bewerbungen/neu">+ Neue Bewerbung</a>
	</div>
</header>

<style>
	header { background: var(--card); border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 5; }
	.bar { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; gap: 16px; padding: 10px 20px; flex-wrap: wrap; }
	.logo { font-weight: 700; color: var(--accent); text-decoration: none; font-size: 17px; margin-right: 12px; }
	nav a { color: var(--muted); text-decoration: none; padding: 6px 10px; border-radius: 6px; }
	nav a.active { color: var(--accent); background: var(--accent-bg); font-weight: 600; }
	.spacer { flex: 1; }
</style>
