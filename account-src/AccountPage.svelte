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
		<p>Made by Everbloom.</p>
		<section class="socials-card" aria-labelledby="socials-title">
			<div class="socials-card-head">
				<h2 class="socials-card-title" id="socials-title">Socials</h2>
				<p class="socials-card-copy">Choose your chat app and come say hello.</p>
			</div>
			<div class="socials-card-list">
				<a
					class="socials-link"
					href="https://fluxer.gg/M6q0CMrc"
					target="_blank"
					rel="noreferrer"
				>
					<img class="socials-icon" src="/socials/fluxer.png" alt="" width="32" height="32" />
					<span class="socials-link-name">Fluxer</span>
					<span class="socials-link-arrow" aria-hidden="true">↗</span>
				</a>
				<a
					class="socials-link"
					href="https://discord.gg/xjsTbxMBmb"
					target="_blank"
					rel="noreferrer"
				>
					<img class="socials-icon" src="/socials/discord.svg" alt="" width="32" height="32" />
					<span class="socials-link-name">Discord</span>
					<span class="socials-link-arrow" aria-hidden="true">↗</span>
				</a>
			</div>
		</section>
	</footer>
</div>
