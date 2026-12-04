<!-- Parkin Timber Crafts — Shared layout for SvelteKit
     File: src/routes/+layout.svelte
     Updated 2026-11-27 — header refined (small changes to the current site):
     sticky header, thin forest-green top edge, cleaner nav with a green
     pill for the current page, smaller social buttons, hamburger menu
     on mobile instead of a "Menu" text button. Footer unchanged.

     This is the ONE place for the header and footer. The Home, About,
     and Contact pages contain only <main>…</main> and this layout wraps them.

     Fonts: Playfair Display (headings) + Source Sans 3 (body), loaded here.
     Light cream theme only — no dark mode in the live site.

     Social links: Facebook + Instagram, opening in a new tab.
-->
<script>
	import { page } from '$app/state';
	import logo from '#lib/assets/PTClogo-nobg.png';

	let menuOpen = false;

	/** @param {string} path */
	function isCurrent(path) {
		return page.url.pathname === path;
	}
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<header class="site-header">
	<div class="header-inner">
		<a class="brand" href="/">
			<img class="brand-logo" src={logo} alt="Parkin Timber Crafts logo" width="48" height="48" />
			<span class="brand-text">
				<span class="brand-name">PARKIN</span>
				<span class="brand-sub">Timber Crafts</span>
			</span>
		</a>

		<button
			class="menu-button"
			type="button"
			aria-expanded={menuOpen}
			aria-controls="main-nav"
			aria-label={menuOpen ? 'Close menu' : 'Open menu'}
			on:click={() => (menuOpen = !menuOpen)}
		>
			{menuOpen ? '✕' : '☰'}
		</button>

		<nav id="main-nav" class="site-nav" class:open={menuOpen} aria-label="Main navigation">
			<a href="/" aria-current={isCurrent('/') ? 'page' : undefined}>Home</a>
			<a href="/work" aria-current={isCurrent('/work') ? 'page' : undefined}>Our Work</a>
			<a href="/about" aria-current={isCurrent('/about') ? 'page' : undefined}>About</a>
			<a href="/contact" aria-current={isCurrent('/contact') ? 'page' : undefined}>Contact</a>
		</nav>

		<div class="social-links" aria-label="Social media">
			<a
				class="social-btn"
				href="https://www.facebook.com/profile.php?id=61592223347176"
				target="_blank"
				rel="noopener"
				aria-label="Parkin Timber Crafts on Facebook"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path
						d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V11H8v3h2.5v7h3z"
					/>
				</svg>
			</a>
			<a
				class="social-btn"
				href="https://www.instagram.com/parkintimbercrafts/"
				target="_blank"
				rel="noopener"
				aria-label="Parkin Timber Crafts on Instagram"
			>
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					aria-hidden="true"
				>
					<rect x="3" y="3" width="18" height="18" rx="5" />
					<circle cx="12" cy="12" r="4" />
					<circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
				</svg>
			</a>
		</div>
		<a class="btn btn-primary btn-small" href="/contact">Get a Free Quote</a>
	</div>
</header>

<slot />

<footer class="site-footer">
	<div class="footer-grid">
		<div class="footer-brand">
			<img class="footer-logo" src={logo} alt="Parkin Timber Crafts logo" width="52" height="52" />
			<p>
				<strong>PARKIN TIMBER CRAFTS</strong><br />
				Custom farmhouse furniture, handmade in Elk River, MN. Solid walnut, cherry, and oak — built one
				piece at a time.
			</p>
			<div class="social-links footer-social" aria-label="Social media">
				<a
					class="social-pill"
					href="https://www.facebook.com/profile.php?id=61592223347176"
					target="_blank"
					rel="noopener"
					aria-label="Parkin Timber Crafts on Facebook">Facebook</a
				>
				<a
					class="social-pill"
					href="https://www.instagram.com/parkintimbercrafts/"
					target="_blank"
					rel="noopener"
					aria-label="Parkin Timber Crafts on Instagram">Instagram · @parkintimbercrafts</a
				>
			</div>
		</div>

		<nav class="footer-col" aria-label="Explore">
			<h3>Explore</h3>
			<a href="/">Home</a>
			<a href="/#furniture">Furniture</a>
			<a href="/about">About</a>
			<a href="/contact">Contact</a>
		</nav>

		<div class="footer-col">
			<h3>Get in Touch</h3>
			<p>
				Email:
				<a href="mailto:parkintimbercrafts@protonmail.com">parkintimbercrafts@protonmail.com</a>
			</p>
			<p>Elk River, Minnesota — local pickup, or local delivery quoted separately.</p>
			<p>50% deposit to start · Built to order in 3–4 weeks</p>
			<p>
				<a href="/contact">Free Quote Form &rarr; Contact page</a>
			</p>
		</div>
	</div>
	<p class="copyright">&copy; 2026 Sean Parkin</p>
</footer>

<style>
	/* ---------- Palette + shared base styles ---------- */
	:global(:root) {
		--green: #24311f;
		--green-dark: #1e2a18;
		--walnut: #3d2a1a;
		--walnut-deep: #5c3a21;
		--tan: #c9a86a;
		--cream: #f7f1e5;
		--stone: #ede6d6;
		--ink: #2b2b26;
	}
	:global(body) {
		margin: 0;
		background: var(--cream);
		color: var(--ink);
		font-family:
			'Source Sans 3',
			system-ui,
			-apple-system,
			'Segoe UI',
			sans-serif;
		font-size: 17px;
		line-height: 1.65;
	}
	:global(h1, h2, h3) {
		color: var(--green);
		font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
		line-height: 1.2;
	}
	:global(a) {
		color: var(--green);
	}
	:global(a:hover) {
		color: var(--walnut-deep);
	}

	/* ---------- Buttons: one style everywhere ---------- */
	:global(.btn) {
		display: inline-block;
		padding: 0.8rem 1.6rem;
		border-radius: 999px;
		transition:
			background 0.2s ease,
			transform 0.15s ease,
			box-shadow 0.2s ease;
		font-weight: 700;
		text-decoration: none;
		border: 2px solid transparent;
		cursor: pointer;
		font-size: 1rem;
		font-family: 'Source Sans 3', system-ui, sans-serif;
	}
	:global(.btn-primary) {
		background: var(--green);
		color: var(--cream);
		box-shadow: 0 2px 10px rgb(36 49 31 / 0.18);
	}
	:global(.btn-primary:hover) {
		background: var(--green-dark);
		color: var(--cream);
	}
	:global(.btn-secondary) {
		background: transparent;
		border-color: var(--walnut);
		color: var(--walnut);
	}
	:global(.btn-secondary:hover) {
		background: var(--walnut);
		color: var(--cream);
	}
	:global(.btn-light) {
		background: var(--cream);
		color: var(--green);
	}
	:global(.btn-light:hover) {
		background: #fff;
		color: var(--green);
	}
	:global(.btn-small) {
		padding: 0.5rem 1rem;
		font-size: 0.95rem;
	}

	/* ---------- Header — refined, sticky, thin green top edge ---------- */
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: var(--cream);
		border-top: 4px solid var(--green);
		border-bottom: 1px solid var(--stone);
		box-shadow: 0 2px 16px rgb(36 49 31 / 0.08);
	}
	.header-inner {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		gap: 1.25rem;
		padding: 0.75rem 2rem;
	}
	.brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		margin-right: auto;
	}
	.brand-logo {
		width: 48px;
		height: 48px;
		object-fit: cover;
		border-radius: 50%;
		border: 2px solid var(--tan);
		display: block;
	}
	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.1;
	}
	.brand-name {
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.35rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		color: var(--walnut);
	}
	.brand-sub {
		font-size: 0.72rem;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--green);
	}
	.menu-button {
		display: none;
		background: transparent;
		color: var(--green);
		border: 1px solid var(--stone);
		border-radius: 8px;
		width: 40px;
		height: 40px;
		font-size: 1.15rem;
		line-height: 1;
		cursor: pointer;
	}
	.site-nav {
		display: flex;
		gap: 0.25rem;
		align-items: center;
	}
	.site-nav a {
		text-decoration: none;
		font-weight: 600;
		font-size: 0.92rem;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink);
		padding: 0.5rem 0.85rem;
		transition:
			background 0.2s ease,
			color 0.2s ease;
		border-radius: 999px;
	}
	.site-nav a:hover {
		color: var(--green);
		background: var(--stone);
	}
	.site-nav a[aria-current='page'] {
		background: var(--green);
		color: var(--cream);
	}
	.site-nav a[aria-current='page']:hover {
		background: var(--green-dark);
		color: var(--cream);
	}

	.social-links {
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}
	.social-links a {
		color: var(--green);
		text-decoration: none;
	}
	.social-links a:hover {
		color: var(--walnut-deep);
	}
	.social-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		border: 1.5px solid var(--green);
		border-radius: 50%;
	}
	.social-btn:hover {
		background: var(--green);
		color: var(--cream);
	}
	.social-btn svg {
		width: 17px;
		height: 17px;
		display: block;
	}
	.footer-social {
		justify-content: flex-start;
		margin: 1rem 0;
		flex-wrap: wrap;
	}
	.social-pill {
		border: 1px solid var(--tan);
		border-radius: 999px;
		padding: 0.4rem 0.9rem;
		color: var(--cream);
		font-weight: 600;
		font-size: 0.95rem;
	}
	.social-pill:hover {
		background: var(--tan);
		color: var(--green);
	}

	/* ---------- Footer: 3-column grid ---------- */
	.site-footer {
		background: var(--green-dark);
		color: var(--cream);
		padding: 3.5rem 2rem 2rem;
	}
	.site-footer a {
		color: var(--cream);
	}
	.footer-logo {
		width: 52px;
		height: 52px;
		object-fit: cover;
		border-radius: 50%;
		border: 2px solid var(--tan);
		display: block;
		margin-bottom: 1rem;
		background-color: var(--cream);
	}
	.footer-grid {
		max-width: 1100px;
		margin: 0 auto;
		display: grid;
		grid-template-columns: 2fr 1fr 1fr;
		gap: 2.5rem;
	}
	.footer-col {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.footer-col h3 {
		color: var(--tan);
		font-size: 1.1rem;
		margin: 0 0 0.5rem;
	}
	.footer-col p {
		margin: 0;
	}
	.copyright {
		text-align: center;
		margin: 2rem 0 0;
	}

	@media (max-width: 860px) {
		.header-inner {
			flex-wrap: wrap;
			padding: 0.75rem 1.25rem;
		}
		.menu-button {
			display: flex;
			align-items: center;
			justify-content: center;
			margin-left: auto;
		}
		.site-nav {
			display: none;
			order: 5;
			width: 100%;
			flex-direction: column;
			align-items: flex-start;
			gap: 0.25rem;
			padding-top: 0.5rem;
		}
		.site-nav.open {
			display: flex;
		}
		.site-nav a {
			width: 100%;
		}
		.footer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
