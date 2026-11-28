<!-- Parkin Timber Crafts — Home page for SvelteKit
     File: src/routes/+page.svelte
     Updated 2026-11-27 — Home refined (small changes to the current site):
     hero prices as three small stats, furniture cards without tag pills
     or heavy borders (taller photos, quote as a text link), Smaller
     Pieces as a simple price list instead of a card grid, Why cards
     without white boxes, shorter closing CTA. Structure, palette,
     prices, specs, and the ?piece= quote links are unchanged.
     Palette: green #24311F, walnut #3D2A1A, tan #C9A86A,
     cream #F7F1E5, stone #EDE6D6, body text #2B2B26
     Fonts: Playfair Display (headings) + Source Sans 3 (body) — loaded in
     +layout.svelte. Light cream theme only — no dark mode.

     ASSETS — copy these into your SvelteKit project's static/ folder:
       static/logo.png               <- parkin-timber-crafts-logo-current.png
       static/hero-coffee-table.webp <- the hero image (coffee table in a living room)
       static/side-table.webp        <- real side table photo, when you have one
       static/nightstand.webp        <- real nightstand photo, when you have one
     The coffee-table card reuses the hero image, so it is never blank.
     Replace side-table.webp / nightstand.webp with real photos when you have them.

     Header and footer live in src/routes/+layout.svelte —
     this file only contains <main>…</main>.
-->
<script>
	// No server data needed — this is a static marketing page.
	// The quote links pass the piece to /contact, e.g. /contact?piece=coffee-table
	// Your Contact page reads it with: $page.url.searchParams.get('piece')
</script>

<svelte:head>
	<title>Custom Farmhouse Coffee Tables | Parkin Timber Crafts — Elk River, MN</title>
	<meta
		name="description"
		content="Custom farmhouse coffee tables, side tables, and nightstands handmade in Elk River, MN. Solid walnut, cherry, and oak. Coffee tables from $950. Built to order in 3–4 weeks."
	/>
</svelte:head>

<main>
	<!-- HERO — full-bleed photo on the right -->
	<section class="hero">
		<div class="hero-copy">
			<p class="eyebrow">Elk River, Minnesota · Est. 2026</p>
			<h1>Custom Furniture — Handmade in Elk River, MN</h1>
			<p class="hero-sub">
				Solid walnut, cherry, and oak. Built one piece at a time in my Elk River shop — no mass
				production, no particle board.
			</p>
		</div>
	</section>

	<!-- INTRO -->
	<section class="section intro">
		<p class="intro-text">
			I&rsquo;m Sean Parkin, a Minnesota woodworker turning walnut, cherry, and oak into furniture
			your family will pass down. Every piece is made in my Elk River shop — no mass production, no
			shortcuts. If you&rsquo;re looking for something built right, let&rsquo;s talk.
		</p>
		<p class="intro-signature">
			— Sean Parkin · <a href="/about">Read my full story on About &rarr;</a>
		</p>
	</section>

	<!-- FURNITURE — id="furniture", left-aligned heading -->
	<section class="section align-left" id="furniture">
		<p class="eyebrow">The Furniture</p>
		<h2>The Furniture</h2>
		<hr class="rule" />

		<div class="product-grid">
			<article class="card">
				<img
					src="/hero-coffee-table.webp"
					alt="Farmhouse coffee table, 48 by 24 inches, walnut top with breadboard ends"
					width="800"
					height="600"
					loading="lazy"
				/>
				<div class="card-body">
					<h3>Farmhouse Coffee Table</h3>
					<p class="specs">
						48&Prime; L &times; 24&Prime; W &times; 18&Prime; H · 1-3/4&Prime; thick top with
						breadboard ends · Lower shelf · X-brace ends
					</p>
					<p>
						Chunky top, square tapered legs, and a lower shelf — built to be the piece people ask
						about.
					</p>
					<p class="price">From $950–$1,250</p>
					<a class="quote-link" href="/contact?piece=coffee-table">
						Get a Quote for a Coffee Table &rarr;
					</a>
				</div>
			</article>

			<article class="card">
				<img
					src="/side-table.webp"
					alt="Farmhouse side table, 22 by 22 inches, matching the coffee table"
					width="800"
					height="600"
					loading="lazy"
				/>
				<div class="card-body">
					<h3>Farmhouse Side Table</h3>
					<p class="specs">
						22&Prime; L &times; 22&Prime; W &times; 24&Prime; H · 1-1/2&Prime; thick top · Lower
						shelf · X-brace ends
					</p>
					<p>
						Same farmhouse build as the coffee table, sized for the end of a sofa or beside a chair.
						Best sold as a pair.
					</p>
					<p class="price">$450–$650 each · $900–$1,200 for a pair</p>
					<a class="quote-link" href="/contact?piece=side-table">
						Get a Quote for a Side Table &rarr;
					</a>
				</div>
			</article>

			<article class="card">
				<img
					src="/nightstand.webp"
					alt="Farmhouse nightstand pair, 20 by 18 inches, with a drawer and open shelf"
					width="800"
					height="600"
					loading="lazy"
				/>
				<div class="card-body">
					<h3>Farmhouse Nightstand</h3>
					<p class="specs">
						20&Prime; W &times; 18&Prime; D &times; 26&Prime; H · One drawer + open shelf below ·
						Same farmhouse base
					</p>
					<p>
						Built as a pair, with a drawer that actually closes flush and a shelf for books,
						glasses, and a phone charger.
					</p>
					<p class="price">$550–$700 each · $1,100–$1,400 for a pair</p>
					<a class="quote-link" href="/contact?piece=nightstand">
						Get a Quote for Nightstands &rarr;
					</a>
				</div>
			</article>
		</div>

		<p class="finishes">
			<strong>Finishes:</strong> Natural pine / white oak · Dark walnut top + distressed white base ·
			All walnut (premium, +25–30%)
		</p>
	</section>

	<!-- WHY — no white boxes, just icons and text -->
	<section class="section">
		<h2>Why Work With Me</h2>
		<hr class="rule" />
		<div class="why-grid">
			<article class="why-card">
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					aria-hidden="true"
				>
					<path d="M12 3 7 10h3l-4 6h4v5h4v-5h4l-4-6h3L12 3z" />
				</svg>
				<h3>Locally Sourced Hardwoods</h3>
				<p>
					Walnut, cherry, oak &amp; maple from Minnesota &amp; Midwest sources whenever possible.
				</p>
			</article>
			<article class="why-card">
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					aria-hidden="true"
				>
					<path d="M12 21c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z" />
					<path d="M12 21V11" />
				</svg>
				<h3>Heirloom Quality</h3>
				<p>Finishes that age beautifully — no cheap shortcuts or particle board.</p>
			</article>
			<article class="why-card">
				<svg
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.8"
					aria-hidden="true"
				>
					<path d="M3 11 12 3l9 8" />
					<path d="M5 10v10h14V10" />
					<path d="M10 20v-6h4v6" />
				</svg>
				<h3>Made in Elk River</h3>
				<p>Everything crafted in my small Minnesota shop, one piece at a time.</p>
			</article>
		</div>
	</section>

	<!-- HOW ORDERING WORKS — plain background, tan numbered circles -->
	<section class="section align-left">
		<h2>How Ordering Works</h2>
		<hr class="rule" />
		<ol class="steps">
			<li>
				<span class="step-number" aria-hidden="true">1</span>
				<strong>Get a quote</strong> — Tell me the piece, size, wood, and finish on the Contact page.
				I reply within 2 business days.
			</li>
			<li>
				<span class="step-number" aria-hidden="true">2</span>
				<strong>Design &amp; deposit</strong> — We confirm the details. 50% deposit to start, which covers
				your lumber.
			</li>
			<li>
				<span class="step-number" aria-hidden="true">3</span>
				<strong>I build it</strong> — 3–4 weeks, one commission at a time, in my Elk River shop.
			</li>
			<li>
				<span class="step-number" aria-hidden="true">4</span>
				<strong>Pickup / delivery</strong> — Local pickup in Elk River, or local delivery quoted separately.
			</li>
		</ol>
	</section>

	<!-- CLOSING CTA -->
	<section class="cta">
		<h2>Ready to Start Your Piece?</h2>
		<p>
			Whether it&rsquo;s a coffee table for family movie night, a pair of nightstands, or side
			tables that actually match — let&rsquo;s build something you&rsquo;ll love forever.
		</p>
		<a class="btn btn-light" href="/contact">Get a Free Quote</a>
		<p class="cta-note">
			Dining tables, desks, and other custom pieces are also available on request — ask me about
			your piece.
		</p>
	</section>
</main>

<style>
	/* Palette defined here too (same as +layout.svelte) so Home's colors
	   work even if the layout file isn't in place yet. Do not remove the
	   copy in +layout.svelte — it is still the shared source for the
	   header, footer, and buttons. */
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

	h1 {
		font-size: clamp(2rem, 4.5vw, 3rem);
		margin: 0 0 1rem;
	}
	h2 {
		font-size: clamp(1.6rem, 3vw, 2.25rem);
		margin: 0 0 0.5rem;
		text-align: center;
	}
	h3 {
		font-size: 1.25rem;
		margin: 0 0 0.5rem;
	}
	.align-left h2,
	.align-left .rule {
		text-align: left;
		margin-left: 0;
		margin-right: auto;
	}
	.align-left .eyebrow {
		text-align: left;
	}
	.rule {
		width: 56px;
		border: none;
		border-top: 2px solid var(--tan);
		margin: 0 auto 2rem;
	}
	.eyebrow {
		color: var(--walnut);
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-size: 0.85rem;
		margin: 0 0 0.5rem;
		text-align: center;
	}
	.quote-link {
		font-weight: 700;
		text-decoration: none;
	}
	.quote-link:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	/* ---------- Hero: full-bleed photo on the right ---------- */
	.hero {
		background: var(--green);
		color: var(--cream);
		display: grid;
		grid-template-columns: 1fr;
		align-items: center;
		min-height: 520px;
	}
	.hero-copy {
		padding: 4rem 2rem 4rem 3rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		width: 50%;
		margin: 0 auto;
	}
	.hero-copy .eyebrow {
		color: var(--tan);
		text-align: left;
	}
	.hero h1 {
		color: var(--cream);
	}
	.hero-sub {
		font-size: 1.15rem;
	}

	/* ---------- Sections ---------- */
	.section {
		max-width: 1100px;
		margin: 0 auto;
		padding: 4rem 2rem;
	}
	.intro {
		padding-top: 3rem;
		padding-bottom: 1rem;
		background: var(--tan);
	}
	.intro-text {
		font-size: 1.25rem;
		text-align: center;
		max-width: 800px;
		margin: 0 auto;
	}
	.intro-signature {
		text-align: center;
		color: var(--walnut);
		font-weight: 600;
	}

	/* ---------- Products — clean cards, no pills or heavy borders ---------- */
	.product-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	.card {
		display: flex;
		flex-direction: column;
	}
	.card img {
		width: 100%;
		height: 260px;
		box-shadow: 0 4px 18px rgb(36 49 31 / 0.1);
		object-fit: cover;
		display: block;
		background: var(--stone);
		border-radius: 14px;
	}
	.card-body {
		padding: 1.25rem 0.25rem 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		flex: 1;
	}
	.card-body p {
		margin: 0;
	}
	.card-body .quote-link {
		margin-top: auto;
		padding-top: 0.5rem;
	}
	.specs {
		font-size: 0.95rem;
		color: var(--walnut);
	}
	.price {
		font-weight: 700;
		font-size: 1.1rem;
		color: var(--green);
	}
	.finishes {
		font-size: 0.95rem;
		margin-top: 1.5rem;
	}

	/* ---------- Why — no white boxes ---------- */
	.why-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	.why-card {
		text-align: center;
		padding: 0.5rem;
	}
	.why-card svg {
		width: 48px;
		height: 48px;
		color: var(--green);
		background: var(--stone);
		border-radius: 50%;
		padding: 10px;
	}

	/* ---------- How Ordering Works: tan numbered circles ---------- */
	.steps {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
		list-style: none;
		padding: 0;
	}
	.steps li {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	.step-number {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: var(--tan);
		color: var(--green);
		box-shadow: 0 2px 8px rgb(201 168 106 / 0.35);
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.25rem;
		font-weight: 700;
	}

	/* ---------- CTA ---------- */
	.cta {
		background: var(--green);
		color: var(--cream);
		text-align: center;
		padding: 3.5rem 2rem;
	}
	.cta h2 {
		color: var(--cream);
	}
	.cta-note {
		font-size: 0.95rem;
		opacity: 0.9;
	}

	/* ---------- Mobile ---------- */
	@media (max-width: 860px) {
		.hero {
			grid-template-columns: 1fr;
			min-height: 0;
		}
		.hero-copy {
			padding: 3rem 1.5rem;
		}

		.product-grid,
		.why-grid,
		.steps {
			grid-template-columns: 1fr;
		}

		.cta .btn {
			width: 100%;
			text-align: center;
		}
	}
</style>
