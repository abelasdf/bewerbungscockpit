<script>
	import '../app.css';
	import Navbar from '#lib/components/Navbar.svelte';
	import Toast from '#lib/components/Toast.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<title>BewerbungsCockpit</title>
</svelte:head>

<Navbar />
<main>
	{@render children()}
</main>
<Toast />
