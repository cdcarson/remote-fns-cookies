<script lang="ts">
	import { getCookieData, updateCookie } from './data.remote';
</script>

<main class="container mx-auto px-4 py-12">
	<div class="grid gap-8 md:grid-cols-2">
		<div>
			{#await getCookieData()}
				<p>loading...</p>
			{:then data}
				<pre>{JSON.stringify(data, null, 2)}</pre>
			{:catch error}
				<p>oops! {error.message}</p>
			{/await}
		</div>
		<form
			{...updateCookie.enhance(async ({ submit }) => {
				await submit().updates(getCookieData());
			})}
		>
			<button type="submit" class="rounded-md bg-blue-700 px-4 py-2 text-white">Update Cookie</button>
		</form>
	</div>
</main>
