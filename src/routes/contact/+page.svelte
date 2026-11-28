<script lang="ts">
	import { enhance } from '$app/forms';

	// This will be populated by SvelteKit after form submission
	type ContactForm = {
		success?: boolean;
		error?: string;
		firstName?: string;
		lastName?: string;
		email?: string;
		subject?: string;
		message?: string;
		errors?: {
			message?: string;
		};
	};

	export let form: ContactForm | undefined = undefined;

	let firstName = '';
	let lastName = '';
	let email = '';
	let phone = '';
	let piece = '';
	let size = '';
	let wood = '';
	let finish = '';
	let budget = '';
	let neededBy = '';
	let delivery = '';
	let details = '';
</script>

`<svelte:head>
	<title>Get a Free Quote | Parkin Timber Crafts — Elk River, MN</title>
	<meta
		name="description"
		content="Get a free quote for a custom farmhouse coffee table, side table, or nightstand in Elk River, MN. Tell me the size, wood, and finish — I reply within 2 business days."
	/>
</svelte:head>

<main>
	<!-- PAGE HERO -->
	<section class="page-hero">
		<h1>Get a Free Quote</h1>
		<p class="hero-sub">
			Tell me the piece, size, wood, and finish — I reply within 2 business days.
		</p>
	</section>

	<!-- CONTACT CARDS -->
	<section class="section contact-cards">
		<article class="info-card">
			<h2>Email</h2>
			<p>
				<a href="mailto:parkintimbercrafts@protonmail.com">parkintimbercrafts@protonmail.com</a>
			</p>
		</article>
		<article class="info-card">
			<h2>Location</h2>
			<p>Elk River, MN — local pickup in Elk River, local delivery quoted separately.</p>
		</article>
		<article class="info-card">
			<h2>Service Area</h2>
			<p>Elk River and surrounding Sherburne County / Twin Cities area.</p>
		</article>
		<article class="info-card">
			<h2>Reply Time</h2>
			<p>I reply within 2 business days with a quote and a lead time.</p>
		</article>
	</section>

	<!-- FORM -->
	<section class="section form-section">
		<h2>Send Us a Message</h2>
		<hr class="rule" />

		{#if form?.success}
			<div class="success" role="status">
				<h3>Thanks, {form.firstName ?? firstName} — your quote request is in.</h3>
				<p>
					I&rsquo;ll reply to <strong>{form.email ?? email}</strong> within 2 business days with a quote
					and a lead time. If we go ahead, it&rsquo;s a 50% deposit to start, and I&rsquo;ll build your
					piece in 3–4 weeks.
				</p>
				<a class="btn btn-secondary" href="/">Back to Home</a>
			</div>
		{:else}
			<form class="quote-form" method="POST" use:enhance novalidate>
				{#if form?.error || form?.errors?.message}
					<p class="form-error" role="alert">{form.error ?? form.errors?.message}</p>
				{/if}

				<div class="field-row">
					<label>
						First Name *
						<input
							type="text"
							name="firstName"
							bind:value={firstName}
							autocomplete="given-name"
							required
						/>
					</label>
					<label>
						Last Name *
						<input
							type="text"
							name="lastName"
							bind:value={lastName}
							autocomplete="family-name"
							required
						/>
					</label>
				</div>

				<div class="field-row">
					<label>
						Email *
						<input type="email" name="email" bind:value={email} autocomplete="email" required />
					</label>
					<label>
						Phone (optional)
						<input type="tel" name="phone" bind:value={phone} autocomplete="tel" />
					</label>
				</div>

				<label>
					What do you want built? *
					<select name="subject" bind:value={piece} required>
						<option value="" disabled>Choose a piece…</option>
						<option value="coffee-table">Coffee Table</option>
						<option value="side-table">Side Table</option>
						<option value="nightstand">Nightstand Pair</option>
						<option value="small-item">Small Item</option>
						<option value="other">Other — please describe below</option>
					</select>
				</label>

				<label>
					Approximate size — e.g. 48&Prime; x 24&Prime; coffee table
					<input
						type="text"
						name="size"
						bind:value={size}
						placeholder="48&quot; x 24&quot; coffee table"
						required
					/>
				</label>

				<div class="field-row">
					<label>
						Wood
						<select name="wood" bind:value={wood} required>
							<option value="not-sure">Not sure yet</option>
							<option value="walnut">Walnut</option>
							<option value="cherry">Cherry</option>
							<option value="white-oak">White Oak</option>
							<option value="pine">Pine</option>
						</select>
					</label>
					<label>
						Finish
						<select name="finish" bind:value={finish} required>
							<option value="not-sure">Not sure yet</option>
							<option value="natural">Natural</option>
							<option value="two-tone">Dark walnut top + white base</option>
							<option value="all-walnut">All walnut</option>
						</select>
					</label>
				</div>

				<div class="field-row">
					<label>
						Budget range
						<select name="budget" bind:value={budget} required>
							<option value="">Choose a range…</option>
							<option value="under-500">Under $500</option>
							<option value="500-1000">$500–$1,000</option>
							<option value="1000-1500">$1,000–$1,500</option>
							<option value="over-1500">Over $1,500</option>
						</select>
					</label>
					<label>
						Needed by date (optional)
						<input type="date" name="neededBy" bind:value={neededBy} />
					</label>
				</div>

				<fieldset>
					<legend>Pickup or delivery?</legend>
					<label class="radio">
						<input type="radio" name="delivery" bind:group={delivery} value="pickup" /> Pickup in Elk
						River
					</label>
					<label class="radio">
						<input type="radio" name="delivery" bind:group={delivery} value="delivery" /> Local delivery
					</label>
					{#if delivery === 'delivery'}
						<label>
							Delivery town / ZIP
							<input
								type="text"
								name="deliveryDetails"
								bind:value={details}
								placeholder="Town, ZIP"
							/>
						</label>
					{/if}
				</fieldset>

				<label>
					Tell me about your piece
					<textarea
						name="message"
						bind:value={details}
						rows="5"
						placeholder="Size, wood, finish, where it will go, anything else that matters…"
					></textarea>
				</label>

				<button class="btn btn-primary" type="submit">Send Message</button>
				<p class="form-note">
					After you send this, I&rsquo;ll reply within 2 business days with a quote and a lead time.
					If we go ahead, it&rsquo;s a 50% deposit to start, and I&rsquo;ll build your piece in 3–4
					weeks.
				</p>
			</form>
		{/if}
	</section>

	<!-- WHAT HELPS / FAQ -->
	<section class="section section-stone">
		<h2>What Helps Me Quote It Right</h2>
		<hr class="rule" />
		<ul class="checklist">
			<li>The piece and its approximate size</li>
			<li>Wood and finish — or &ldquo;not sure yet&rdquo; is fine</li>
			<li>Budget range, so I can steer you to the right wood</li>
			<li>Needed-by date, if you have one</li>
			<li>Pickup in Elk River, or delivery town / ZIP</li>
		</ul>

		<h2>Questions People Ask</h2>
		<hr class="rule" />
		<dl class="faq">
			<div>
				<dt>How long does a piece take?</dt>
				<dd>3–4 weeks from deposit, one commission at a time.</dd>
			</div>
			<div>
				<dt>How much is the deposit?</dt>
				<dd>50% to start, which covers your lumber.</dd>
			</div>
			<div>
				<dt>Do you deliver?</dt>
				<dd>Local pickup in Elk River, or local delivery quoted separately.</dd>
			</div>
			<div>
				<dt>Can you build something other than a coffee table, side table, or nightstand?</dt>
				<dd>
					Yes — dining tables, desks, and other custom pieces are available on request. Describe it
					in the form above.
				</dd>
			</div>
		</dl>
	</section>

	<!-- WHAT HAPPENS NEXT -->
	<section class="section">
		<h2>What Happens Next</h2>
		<hr class="rule" />
		<ol class="steps">
			<li><strong>Get a quote</strong> — You send the form above.</li>
			<li><strong>Design &amp; deposit</strong> — We confirm the details. 50% deposit to start.</li>
			<li><strong>I build it</strong> — 3–4 weeks, in my Elk River shop.</li>
			<li>
				<strong>Pickup / delivery</strong> — Local pickup, or local delivery quoted separately.
			</li>
		</ol>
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
	/* Card headings stay left-aligned */
	.info-card h2 {
		text-align: left;
		font-size: 1.25rem;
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
		cursor: pointer;
		font-size: 1rem;
	}
	.btn-primary {
		background: var(--green);
		color: var(--cream);
	}
	.btn-primary:hover {
		background: var(--green-dark);
		color: var(--cream);
	}
	.btn-secondary {
		background: transparent;
		border-color: var(--walnut);
		color: var(--walnut);
	}
	.btn-secondary:hover {
		background: var(--walnut);
		color: var(--cream);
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

	.contact-cards {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
		padding-bottom: 1rem;
	}
	.info-card {
		background: #fff;
		border: 1px solid var(--stone);
		border-radius: 14px;
		padding: 1.5rem;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
	}
	.info-card p {
		margin: 0;
		overflow-wrap: anywhere;
	}

	/* ---------- Form: stone panel, white fields, green button ---------- */
	.form-section {
		max-width: 800px;
	}
	.quote-form {
		background: var(--stone);
		border-radius: 16px;
		padding: 2.25rem;
		display: flex;
		box-shadow: 0 4px 20px rgb(36 49 31 / 0.08);
		flex-direction: column;
		gap: 1.25rem;
	}
	.quote-form label,
	.quote-form legend {
		font-weight: 600;
		color: var(--green);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.quote-form input,
	.quote-form select,
	.quote-form textarea {
		font: inherit;
		padding: 0.8rem 1rem;
		border: 1px solid #c9c2b0;
		border-radius: 10px;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease;
		background: #fff;
		color: var(--ink);
		width: 100%;
		box-sizing: border-box;
	}
	.quote-form input:focus,
	.quote-form select:focus,
	.quote-form textarea:focus {
		outline: 2px solid var(--green);
		outline-offset: 2px;
		border-color: var(--green);
	}
	.field-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.25rem;
	}
	.quote-form fieldset {
		border: 1px solid #c9c2b0;
		border-radius: 8px;
		padding: 1rem;
	}
	.radio {
		flex-direction: row !important;
		align-items: center;
		font-weight: 400 !important;
		color: var(--ink) !important;
	}
	.radio input {
		width: auto;
	}
	.form-error {
		background: #fdecea;
		color: #7a1f1a;
		border-radius: 8px;
		padding: 0.75rem 1rem;
		margin: 0;
	}
	.form-note {
		font-size: 0.95rem;
		margin: 0;
	}
	.success {
		background: #fff;
		border: 1px solid var(--stone);
		border-radius: 14px;
		padding: 2rem;
		text-align: center;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
	}
	.success h3 {
		margin-top: 0;
	}

	.checklist {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.75rem 2rem;
		margin-bottom: 2rem;
	}
	.checklist li::before {
		content: '✓ ';
		color: var(--green);
		font-weight: 700;
	}

	.faq {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.faq > div {
		background: #fff;
		border-radius: 14px;
		padding: 1.25rem 1.5rem;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
	}
	.faq dt {
		font-weight: 700;
		color: var(--green);
	}
	.faq dd {
		margin: 0.25rem 0 0;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
		list-style: none;
		padding: 0;
	}
	.steps li {
		background: #fff;
		border: 1px solid var(--stone);
		border-radius: 14px;
		padding: 1.5rem;
		box-shadow: 0 2px 12px rgb(36 49 31 / 0.06);
	}

	@media (max-width: 860px) {
		.contact-cards,
		.steps,
		.checklist {
			grid-template-columns: 1fr;
		}
		.field-row {
			grid-template-columns: 1fr;
		}
		.quote-form .btn {
			width: 100%;
			text-align: center;
		}
	}
</style>
