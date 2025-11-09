<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	let { children } = $props();
	const currentPath = $derived(page.url.pathname);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="container mx-auto px-4 py-12">
	<h1 class="text-2xl font-bold">Remote Functions and Cookies</h1>
	<nav>
		<ul class="flex gap-4">
			{#each ['/bad', '/good'] as route}
				<li>
					{#if currentPath === route}
						<span class="text-gray-700">{route}</span>
					{:else}
						<a class="text-blue-700 hover:underline" href={route}>{route}</a>
					{/if}
				</li>
			{/each}
		</ul>
	</nav>
</header>

{@render children()}
