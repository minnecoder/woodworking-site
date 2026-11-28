<script>
	import { Icon } from 'svelte-icons-pack';
	import logo from '#lib/assets/PTClogo-nobg.png';
	import { FaBrandsEtsy, FaBrandsFacebook, FaBrandsInstagram } from 'svelte-icons-pack/fa';
</script>

<nav>
	<a class="logo" href="/"><img alt="The project logo" src={logo} /></a>
	<ul class="links">
		<li><a href="/">Home</a></li>
		<li><a href="/about">About</a></li>
		<!-- <li><a href="/work">Work</a></li>
		<li><a href="/testimonials">Testimonials</a></li> -->
		<li><a href="/contact">Contact</a></li>
	</ul>
	<div class="social-links">
		<li class="social-icons">
			<a href="https://www.facebook.com/profile.php?id=61592223347176"
				><Icon src={FaBrandsFacebook} size="32" /></a
			>
		</li>
		<li class="social-icons">
			<a href="https://www.instagram.com/parkintimbercrafts/"
				><Icon src={FaBrandsInstagram} size="32" /></a
			>
		</li>
		<li class="social-icons secret"><a href="/">Secret</a></li>
	</div>
</nav>

<style>
	nav {
		/* margin: 0 1rem; */
		/* padding: .5rem 0; */
		width: 100%;
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		background: #0f2f24;
	}

	@media (max-width: 650px) {
		.links {
			padding: 0;
		}
	}

	.logo img {
		height: 5rem;
		width: 5.5rem;
		aspect-ratio: 1/1;
		background: #d1c2a6;
		border-radius: 50%;
	}
	.logo {
		padding-top: 0.25rem;
		text-decoration: none;
		/* color: #fff;
		background: fff; */
	}
	.links,
	.social-links {
		display: flex;
		flex-direction: row;
		justify-content: space-around;
	}

	.social-links {
		margin-top: 0.75rem;
	}

	.links {
		padding-top: 0.5rem;
	}

	.links li,
	.social-links li {
		list-style: none;
	}
	.links a,
	.social-links a {
		padding: 0rem 0.5rem;
		text-decoration: none;
		color: #d1c2a6;
		font-weight: bold;
	}

	.social-icons {
		margin-top: 0.25rem;
	}
	.secret a {
		opacity: 0;
		/* color: white; */
		cursor: default;
	}
</style>
