<script>
	import { STATUS_LABEL } from '#lib/bewerbungen.js';

	/** @type {{ status: string }} */
	let { status } = $props();
</script>

<span class="tag t-{status}">{STATUS_LABEL[status] ?? status}</span>

<style>
	.tag { font-size: 12px; padding: 2px 8px; border-radius: 20px; font-weight: 600; white-space: nowrap; }
	.t-beworben { background: var(--accent-bg); color: var(--accent); }
	.t-interview { background: var(--warn-bg); color: var(--warn); }
	.t-zusage { background: var(--ok-bg); color: var(--ok); }
	.t-absage { background: var(--bad-bg); color: var(--bad); }
</style>
