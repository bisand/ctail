<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/site';
	let { title, description = site.description }: { title?: string; description?: string } = $props();
	const full = $derived(title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}`);
	// Canonical URLs always point at the public Pages site, whatever BASE_PATH this build used.
	const url = $derived(site.url + page.url.pathname.replace(/^\/ctail(?=\/)/, ''));
	const jsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: site.name,
		description:
			'ctail is a native log tailer for macOS: tail -f with regex colours, tabs, search and an AI assistant. It opens gigabyte files instantly. Built in Rust and Swift.',
		url: `${site.url}/`,
		image: `${site.url}/og.png`,
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'macOS',
		softwareVersion: site.version,
		codeRepository: site.github,
		downloadUrl: site.latestRelease,
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
		author: { '@id': 'https://www.bogentech.no/#org' },
		publisher: {
			'@type': 'Organization',
			'@id': 'https://www.bogentech.no/#org',
			name: 'BogenTech AS',
			url: 'https://www.bogentech.no'
		}
	});
</script>

<svelte:head>
	<title>{full}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:title" content={full} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:image" content="{site.url}/og.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="ctail, the log viewer that keeps up, showing a colour-highlighted log" />
	<meta name="twitter:card" content="summary_large_image" />
	{#if !title}
		{@html `<script type="application/ld+json">${jsonLd}</script>`}
	{/if}
</svelte:head>
