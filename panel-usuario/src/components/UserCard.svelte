<script>
	import { createEventDispatcher } from 'svelte';
	import { clickedUsers, clickedUsersCount } from '../stores/userStore.js';

	export let user;
	export let isSelected = false;

	const dispatch = createEventDispatcher();

	function handleShowDetails() {
		dispatch('showDetails', { user });
		
		// Actualizar el contador si este usuario no ha sido clicado antes
		clickedUsers.update(users => {
			if (!users.has(user.id)) {
				users.add(user.id);
				clickedUsersCount.update(count => count + 1);
			}
			return users;
		});
	}

	function handleHideDetails() {
		dispatch('hideDetails');
	}
</script>

<div class="user-card" class:selected={isSelected}>
	<div class="card-content">
		<slot>
			<h3>{user.name}</h3>
		</slot>
		
		{#if !isSelected}
			<button class="btn btn-primary" on:click={handleShowDetails}>
				Mostrar Detalles
			</button>
		{:else}
			<button class="btn btn-secondary" on:click={handleHideDetails}>
				Ocultar Detalles
			</button>
		{/if}
	</div>
</div>

<style>
	.user-card {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 12px;
		padding: 20px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		transition: all 0.3s ease;
		color: white;
		min-width: 250px;
	}

	.user-card:hover {
		transform: translateY(-5px);
		box-shadow: 0 8px 12px rgba(0, 0, 0, 0.2);
	}

	.user-card.selected {
		background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
		border: 3px solid #ffd700;
		box-shadow: 0 8px 16px rgba(255, 215, 0, 0.3);
	}

	.card-content {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	h3 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 600;
	}

	.btn {
		padding: 10px 20px;
		border: none;
		border-radius: 8px;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.btn-primary {
		background-color: #4caf50;
		color: white;
	}

	.btn-primary:hover {
		background-color: #45a049;
		transform: scale(1.05);
	}

	.btn-secondary {
		background-color: #ff9800;
		color: white;
	}

	.btn-secondary:hover {
		background-color: #e68900;
		transform: scale(1.05);
	}

	.btn:active {
		transform: scale(0.95);
	}
</style>
