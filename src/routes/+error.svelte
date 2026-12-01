<script>
	import { page } from '$app/state';
</script>

<div class="box">
	<h1>{page.status === 404 ? 'Nicht gefunden' : 'Etwas ist schiefgelaufen'}</h1>
	<p>{page.error?.message}</p>
	<a class="btn" href="/">Zur Übersicht</a>
</div>
