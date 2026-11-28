<script>
	import { Icon } from 'svelte-icons-pack';
	import { AiOutlineMail } from 'svelte-icons-pack/ai';
	import { FaBrandsEtsy, FaBrandsFacebook, FaBrandsInstagram } from 'svelte-icons-pack/fa';
	const currentYear = new Date().getFullYear();
</script>

<footer>
	<div class="main">
		<div class="links">
			<a href="mailto:parkintimbercrafts@protonmail.com"
				><Icon src={AiOutlineMail} color="white" size="32" /></a
			>
			<a href="https://www.facebook.com/profile.php?id=61592223347176">
				<Icon src={FaBrandsFacebook} color="white" size="32" />
			</a>
			<a href="https://www.instagram.com/parkintimbercrafts/">
				<Icon src={FaBrandsInstagram} color="white" size="32" />
			</a>
		</div>
		&copy; {currentYear} Sean Parkin
	</div>
</footer>

<style>
	footer {
		background: #0f2f24;
		color: white;
		display: flex;
		justify-content: center;
		padding: 1rem 0;
	}
	.links {
		padding-bottom: 0.5rem;
		padding-left: 1rem;
	}
	.links a {
		padding: 0rem 0.5rem;
		text-decoration: none;
	}
</style>
