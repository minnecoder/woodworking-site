<!-- Parkin Timber Crafts — About page for SvelteKit
     File: src/routes/about/+page.svelte
     Palette: green #24311F, walnut #3D2A1A, tan #C9A86A,
     cream #F7F1E5, stone #EDE6D6, body text #2B2B26

     ASSETS — in your project's static/ folder:
       static/logo.png — parkin-timber-crafts-logo-current.png
       static/sean-shop.webp — photo of Sean in the shop, when you have one
       (the page works without it; the photo block shows a placeholder note)

     Header and footer now live in src/routes/+layout.svelte —
     this file only contains <main>…</main>.
-->
<svelte:head>
	<title>About Sean Parkin | Parkin Timber Crafts — Elk River, MN</title>
	<meta
		name="description"
		content="Sean Parkin is a Minnesota woodworker in Elk River, building custom farmhouse furniture one piece at a time — coffee tables, side tables, and nightstands in solid hardwood."
	/>
</svelte:head>

<main>
	<!-- PAGE HERO -->
	<section class="page-hero">
		<h1>About Sean Parkin</h1>
		<p class="hero-sub">
			Woodworker, occasional perfectionist, and full-time Minnesotan — building farmhouse furniture
			one piece at a time in Elk River.
		</p>
	</section>

	<!-- STORY -->
	<section class="section story">
		<div class="story-photo">
			<img
				src="/sean-shop.webp"
				alt="Sean Parkin in his woodwork shop in Elk River, Minnesota"
				width="800"
				height="1000"
				loading="lazy"
			/>
			<p class="photo-note">Photo: Sean in the shop — add your photo as static/sean-shop.webp</p>
		</div>
		<div class="story-copy">
			<p>
				Hey, I&rsquo;m Sean — I started making things because I wanted furniture that would last
				longer than a TikTok trend.
			</p>
			<p>
				What began as weekend projects in the garage is now my shop in Elk River, where I spend most
				days surrounded by walnut shavings and the smell of fresh-planed cherry.
			</p>
			<p>
				My focus is custom farmhouse furniture — coffee tables, side tables, and nightstands — all
				built one at a time with solid hardwoods sourced as close to home as possible. I lean toward
				clean lines, honest joinery, and finishes that feel like wood instead of plastic.
			</p>
			<p>
				Every piece that leaves here is built to become someone&rsquo;s &ldquo;forever&rdquo;
				furniture: the coffee table their kids do homework on, the nightstands they reach for every
				morning, the side tables that hold holiday memories.
			</p>
			<p>
				If that resonates, I&rsquo;d love to hear about the piece you&rsquo;re dreaming of.
				<a href="/contact">Drop me a line</a> — the sawdust and coffee are always fresh.
			</p>
		</div>
	</section>

	<!-- FACTS -->
	<section class="section section-stone">
		<h2>The Short Version</h2>
		<hr class="rule" />
		<div class="fact-grid">
			<article class="fact-card">
				<p class="fact-big">Elk River, MN</p>
				<p>One-stall garage shop in Sherburne County</p>
			</article>
			<article class="fact-card">
				<p class="fact-big">Est. 2026</p>
				<p>Parkin Timber Crafts — custom farmhouse furniture</p>
			</article>
			<article class="fact-card">
				<p class="fact-big">One at a time</p>
				<p>One commission at a time, never mass production</p>
			</article>
			<article class="fact-card">
				<p class="fact-big">3–4 weeks</p>
				<p>Typical build time, with a 50% deposit to start</p>
			</article>
		</div>
	</section>

	<!-- WHY I BUILD THIS WAY -->
	<section class="section">
		<h2>Why I Build This Way</h2>
		<hr class="rule" />
		<div class="why-grid">
			<article class="why-card">
				<h3>Locally Sourced Hardwoods</h3>
				<p>
					Walnut, cherry, oak &amp; maple from Minnesota &amp; Midwest sources whenever possible.
				</p>
			</article>
			<article class="why-card">
				<h3>Heirloom Quality</h3>
				<p>Finishes that age beautifully — no cheap shortcuts or particle board.</p>
			</article>
			<article class="why-card">
				<h3>Made in Elk River</h3>
				<p>Everything crafted in my small Minnesota shop, one piece at a time.</p>
			</article>
		</div>
	</section>

	<!-- WOODS -->
	<section class="section section-stone">
		<h2>The Woods I Work With</h2>
		<hr class="rule" />
		<ul class="wood-list">
			<li>
				<strong>Walnut</strong> — dark, rich, and the premium choice.
			</li>
			<li><strong>Cherry</strong> — warm, ages to a deeper red-brown over time.</li>
			<li><strong>White oak</strong> — pale, hard-wearing, great in a natural clear finish.</li>
			<li>
				<strong>Pine</strong> — light and farmhouse-friendly, especially in the two-tone finish.
			</li>
		</ul>
		<p>
			<strong>Standard finishes:</strong> Natural pine / white oak, clear satin · Classic Two-Tone — dark
			walnut-stained top + distressed white painted base · All Walnut premium.
		</p>
	</section>

	<!-- HOW A PIECE GETS BUILT -->
	<section class="section">
		<h2>How a Piece Gets Built</h2>
		<hr class="rule" />
		<ol class="steps">
			<li>
				<strong>Mill the lumber</strong> — Rough-sawn boards are jointed, planed, and ripped to size in
				the shop.
			</li>
			<li>
				<strong>Glue up the top</strong> — Planks are glued, clamped overnight, then flattened and sanded.
			</li>
			<li>
				<strong>Build the base</strong> — Tapered legs, aprons, shelf, and X-braces, dry-fit and checked
				square.
			</li>
			<li>
				<strong>Finish</strong> — Sanded to 220, then 3 coats of satin poly or hardwax oil, with cure
				time between coats.
			</li>
			<li>
				<strong>Assemble &amp; brand</strong> — Top attached with figure-8 clips so the wood can move,
				branded underneath, then photographed in a real room.
			</li>
		</ol>
	</section>

	<!-- CLOSING CTA -->
	<section class="cta">
		<h2>Want a Piece Built for Your Home?</h2>
		<p>Tell me what you&rsquo;re dreaming of — coffee table, side tables, or nightstands.</p>
		<a class="btn btn-light" href="/contact">Get a Free Quote</a>
	</section>
</main>

<style>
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
	h1,
	h2,
	h3 {
		color: var(--green);
		font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
		line-height: 1.2;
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
	a {
		color: var(--green);
	}
	a:hover {
		color: var(--walnut-deep);
	}
	.rule {
		width: 56px;
		border: none;
		border-top: 2px solid var(--tan);
		margin: 0 auto 2rem;
	}
	.btn {
		display: inline-block;
		padding: 0.75rem 1.5rem;
		border-radius: 999px;
		font-weight: 700;
		text-decoration: none;
		border: 2px solid transparent;
	}

	.btn-light {
		background: var(--cream);
		color: var(--green);
	}
	.btn-light:hover {
		background: #fff;
		color: var(--green);
	}

	.page-hero {
		background: linear-gradient(180deg, var(--green), var(--green-dark));
		color: var(--cream);
		text-align: center;
		padding: 4.5rem 2rem;
	}
	.page-hero h1 {
		color: var(--cream);
	}
	.hero-sub {
		font-size: 1.15rem;
		max-width: 700px;
		margin: 0 auto;
	}

	.section {
		max-width: 1100px;
		margin: 0 auto;
		padding: 4rem 2rem;
	}
	.section-stone {
		max-width: none;
		background: var(--stone);
	}
	.section-stone > * {
		max-width: 1100px;
		margin-left: auto;
		margin-right: auto;
	}

	.story {
		display: grid;
		grid-template-columns: 2fr 3fr;
		gap: 2.5rem;
		align-items: start;
	}
	.story-photo img {
		width: 100%;
		height: auto;
		border-radius: 14px;
		display: block;
		background: var(--stone);
		box-shadow: 0 4px 18px rgb(36 49 31 / 0.1);
	}
	.photo-note {
		font-size: 0.9rem;
		color: var(--walnut);
	}

	.fact-grid,
	.why-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}
	.fact-grid {
		grid-template-columns: repeat(4, 1fr);
	}
	.fact-card,
	.why-card {
		background: #fff;
		border: 1px solid var(--stone);
		border-radius: 14px;
		padding: 1.5rem;
		text-align: center;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
	}
	.fact-big {
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.5rem;
		font-weight: 700;
		color: var(--green);
		margin: 0 0 0.5rem;
	}

	.wood-list {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem 2rem;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 1rem;
		list-style: none;
		padding: 0;
	}
	.steps li {
		background: #fff;
		border: 1px solid var(--stone);
		border-radius: 14px;
		padding: 1.25rem;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
		font-size: 0.95rem;
	}

	.cta {
		background: var(--green);
		color: var(--cream);
		text-align: center;
		padding: 4rem 2rem;
	}
	.cta h2 {
		color: var(--cream);
	}

	@media (max-width: 860px) {
		.story,
		.fact-grid,
		.why-grid,
		.wood-list,
		.steps {
			grid-template-columns: 1fr;
		}
		.cta .btn {
			width: 100%;
			text-align: center;
		}
	}
</style>
