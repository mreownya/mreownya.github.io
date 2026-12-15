<script lang="ts">
	import { onMount } from 'svelte';
	import { AccountPanel, createEverbloomAccount } from '@mreownya/mreow-nya-i';

	const account = createEverbloomAccount({ storageKey: 'everbloom.account.v1' });

	onMount(() => {
		document.documentElement.dataset.nyaTheme = 'everbloom';
		return () => {
			delete document.documentElement.dataset.nyaTheme;
		};
	});
</script>

<svelte:head>
	<title>Account - Everbloom</title>
	<meta
		name="description"
		content="Sign in to Everbloom, or create and manage your shared Everbloom account."
	/>
</svelte:head>

<div class="everbloom-account-page" data-nya-theme="everbloom">
	<header class="site-header">
		<a class="brand" href="/">
			<span class="brand-mark">Everbloom</span>
			<span class="brand-name">Account</span>
		</a>
		<nav>
			<a href="/">Home</a>
			<a href="/geohex/">Geo Hex</a>
			<a href="/noded/">Noded</a>
		</nav>
	</header>

	<main>
		<p class="kicker">One account for every Everbloom app</p>
		<h1>Your Everbloom account</h1>
		<p class="lede">
			Sign in here or create an account. The same name, username, picture, and password work in
			Geo Hex and Noded, and changes made here sync the next time those apps check the server.
		</p>

		<section class="account-card" aria-label="Everbloom account">
			<AccountPanel store={account} />
		</section>

		<p class="small">
			<strong>One sign-in.</strong> Geo Hex and Noded use this same Everbloom account.
		</p>
	</main>

	<footer>
		Made by Everbloom. <a href="https://discord.gg/xjsTbxMBmb" target="_blank" rel="noreferrer">Say hello on Discord</a>
	</footer>
</div>
