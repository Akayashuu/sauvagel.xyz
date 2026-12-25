<script lang="ts">
	import { locale } from '#lib/i18n/index.ts';

	interface Props {
		title: string;
		description: string;
		path: string;
		image: string;
		type?: 'website' | 'article';
	}

	let { title, description, path, image, type = 'website' }: Props = $props();

	const SITE = 'https://sauvagel.xyz';
	let fullTitle = $derived(`${title} | Léo Sauvage`);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content="{SITE}{path}" />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:site_name" content="Léo Sauvage" />
	<meta property="og:locale" content={$locale === 'fr' ? 'fr_FR' : 'en_GB'} />
	<meta property="og:image" content="{SITE}/og/{image}.png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content="{SITE}/og/{image}.png" />
	<link rel="canonical" href="{SITE}{path}" />
</svelte:head>
