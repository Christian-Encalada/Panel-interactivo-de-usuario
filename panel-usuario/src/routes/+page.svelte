<script>
	import UserCard from '../components/UserCard.svelte';
	import UserDetails from '../components/UserDetails.svelte';
	import { clickedUsersCount } from '../stores/userStore.js';

	// Lista de usuarios de ejemplo
	const users = [
		{
			id: 1,
			name: 'Ana García',
			email: 'ana.garcia@email.com',
			age: 28,
			city: 'Madrid',
			profession: 'Desarrolladora Web'
		},
		{
			id: 2,
			name: 'Carlos López',
			email: 'carlos.lopez@email.com',
			age: 35,
			city: 'Barcelona',
			profession: 'Diseñador UX/UI'
		},
		{
			id: 3,
			name: 'María Rodríguez',
			email: 'maria.rodriguez@email.com',
			age: 30,
			city: 'Valencia',
			profession: 'Product Manager'
		},
		{
			id: 4,
			name: 'Juan Martínez',
			email: 'juan.martinez@email.com',
			age: 42,
			city: 'Sevilla',
			profession: 'Ingeniero de Software'
		},
		{
			id: 5,
			name: 'Laura Sánchez',
			email: 'laura.sanchez@email.com',
			age: 26,
			city: 'Bilbao',
			profession: 'Data Scientist'
		}
	];

	let selectedUser = null;

	function handleShowDetails(event) {
		selectedUser = event.detail.user;
	}

	function handleHideDetails() {
		selectedUser = null;
	}
</script>

<svelte:head>
	<title>Panel Interactivo de Usuario</title>
</svelte:head>

<div class="container">
	<header>
		<h1>👥 Panel Interactivo de Usuario</h1>
		<div class="counter">
			<span class="counter-label">Usuarios explorados:</span>
			<span class="counter-value">{$clickedUsersCount}</span>
		</div>
	</header>

	<main>
		<div class="cards-grid">
			{#each users as user (user.id)}
				<UserCard 
					{user} 
					isSelected={selectedUser?.id === user.id}
					on:showDetails={handleShowDetails}
					on:hideDetails={handleHideDetails}
				>
					<div class="custom-header">
						<div class="avatar">{user.name.charAt(0)}</div>
						<h3>{user.name}</h3>
					</div>
				</UserCard>
			{/each}
		</div>

		{#if selectedUser}
			<UserDetails user={selectedUser} />
		{/if}
	</main>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
		background: linear-gradient(to bottom right, #e0e7ff, #fce7f3);
		min-height: 100vh;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 20px;
	}

	header {
		text-align: center;
		margin-bottom: 40px;
		background: white;
		padding: 30px;
		border-radius: 16px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	}

	h1 {
		margin: 0 0 20px 0;
		color: #667eea;
		font-size: 2.5rem;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
	}

	.counter {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 12px 24px;
		border-radius: 50px;
		font-size: 1.1rem;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
	}

	.counter-label {
		font-weight: 500;
	}

	.counter-value {
		background: white;
		color: #667eea;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: bold;
		font-size: 1.3rem;
	}

	main {
		display: flex;
		flex-direction: column;
		gap: 30px;
	}

	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
		gap: 25px;
	}

	.custom-header {
		display: flex;
		align-items: center;
		gap: 15px;
	}

	.avatar {
		width: 50px;
		height: 50px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.3);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.5rem;
		font-weight: bold;
		border: 2px solid white;
	}

	.custom-header h3 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 600;
	}

	@media (max-width: 768px) {
		h1 {
			font-size: 2rem;
		}

		.cards-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
