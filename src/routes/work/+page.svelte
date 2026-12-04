<script>
	import coffeeTableImage from '#lib/assets/coffee-table/image.jpg';
	import sideTableImage from '#lib/assets/end-table/6F636503-11DF-4ECF-8D5B-99F12672A20A.jpeg';
	import dresserImage from '#lib/assets/dresser/final.jpg';
	import binStorageImage from '#lib/assets/bin-storage/final.jpeg';
	import fireplaceImage from '#lib/assets/fireplace/final.jpeg';
	import servingTrayImage from '#lib/assets/shoe-rack/IMG_1941.jpg';

	const pieces = [
		{
			id: 'coffee-x',
			label: 'Coffee Table',
			title: 'Coffee Table',
			img: coffeeTableImage,
			alt: 'Coffee table',
			desc: 'The signature design — a thick plank top over a distressed white X-brace base with a full lower shelf.'
		},
		{
			id: 'side-table',
			label: 'Side Table',
			title: 'Farmhouse Side Table',
			img: sideTableImage,
			alt: 'Farmhouse side table',
			desc: 'A classic farmhouse side table with a simple design and sturdy construction.'
		},
		{
			id: 'dresser',
			label: 'dresser',
			title: 'Farmhouse Dresser',
			img: dresserImage,
			alt: 'Farmhouse dresser ',
			desc: 'A farmhouse dresser with 6 drawers, built in pine with white paint and clear coat top.'
		},
		{
			id: 'bin-storage',
			label: 'Bin Storage',
			title: 'Bin Storage',
			img: binStorageImage,
			alt: 'Bin storage unit',
			desc: 'A sturdy bin storage unit, perfect for organizing items in any room.'
		},
		{
			id: 'fireplace',
			label: 'Fireplace',
			title: 'Fireplace',
			img: fireplaceImage,
			alt: 'Fireplace mantel and surround',
			desc: 'A custom fireplace mantel and surround, crafted to enhance the aesthetic of any living space.'
		},
		{
			id: 'tray',
			label: 'Smaller Piece',
			title: 'Walnut Serving Tray',
			img: servingTrayImage,
			alt: 'Walnut serving tray with brass bar handles, 20 by 13 inches',
			desc: 'Black walnut with a food-safe oil finish and through-bolted brass bar handles.'
		}
	];
</script>

<svelte:head>
	<title>Our Work | Parkin Timber Crafts — Elk River, MN</title>
	<meta
		name="description"
		content="Pieces built by Parkin Timber Crafts in Elk River, MN — farmhouse coffee tables, side tables, nightstands, and smaller pieces, handmade one at a time."
	/>
</svelte:head>

<main>
	<!-- PAGE HERO -->
	<section class="page-hero">
		<h1>Our Work</h1>
		<p class="hero-sub">
			Every piece below was built one at a time in my Elk River shop. If you like one, ask for a
			quote — I build each piece to order.
		</p>
	</section>

	<!-- PIECES GRID -->
	<section class="section">
		<div class="work-grid">
			{#each pieces as piece (piece.id)}
				<article class="card">
					<img src={piece.img} alt={piece.alt} width="800" height="600" loading="lazy" />
					<div class="card-body">
						<span class="eyebrow">{piece.label}</span>
						<span class="card-title">{piece.title}</span>
						<span class="card-desc">{piece.desc}</span>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<!-- CLOSING CTA -->
	<section class="cta">
		<h2>Want One Built for Your Home?</h2>
		<p>
			Built in 3–4 weeks with a 50% deposit to start. Tell me the piece and I&rsquo;ll quote it.
		</p>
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
	h2 {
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
	}
	a {
		color: var(--green);
	}
	a:hover {
		color: var(--walnut-deep);
	}
	.btn {
		display: inline-block;
		padding: 0.8rem 1.6rem;
		border-radius: 999px;
		font-weight: 700;
		text-decoration: none;
		border: 2px solid transparent;
		cursor: pointer;
		font-size: 1rem;
		transition:
			background 0.2s ease,
			transform 0.15s ease,
			box-shadow 0.2s ease;
	}
	.btn-light {
		background: var(--cream);
		color: var(--green);
	}
	.btn-light:hover {
		background: #fff;
		color: var(--green);
	}
	.eyebrow {
		color: var(--walnut);
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		font-size: 0.85rem;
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

	.work-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}
	.card {
		display: flex;
		flex-direction: column;
		color: var(--ink);
	}
	.card img {
		width: 100%;
		height: 260px;
		object-fit: cover;
		display: block;
		background: var(--stone);
		border-radius: 14px;
		box-shadow: 0 4px 18px rgb(36 49 31 / 0.1);
	}
	.card-body {
		padding: 1.25rem 0.25rem 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		flex: 1;
	}
	.card-title {
		font-family: 'Playfair Display', Georgia, serif;
		font-size: 1.25rem;
		font-weight: 700;
		color: var(--green);
		line-height: 1.2;
	}
	.card-desc {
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
		.work-grid {
			grid-template-columns: 1fr;
		}
		.cta .btn {
			width: 100%;
			text-align: center;
		}
	}
</style>
