<script>
	export let user;
</script>

<div class="user-details">
	<div class="details-header">
		<h2>📋 Detalles del Usuario</h2>
	</div>
	
	<div class="details-content">
		<div class="detail-item">
			<span class="label">Nombre:</span>
			<span class="value">{user.name}</span>
		</div>
		
		<div class="detail-item">
			<span class="label">Email:</span>
			<span class="value">{user.email}</span>
		</div>
		
		<div class="detail-item">
			<span class="label">Edad:</span>
			<span class="value">{user.age} años</span>
		</div>
		
		<div class="detail-item">
			<span class="label">Ciudad:</span>
			<span class="value">{user.city}</span>
		</div>
		
		<div class="detail-item">
			<span class="label">Profesión:</span>
			<span class="value">{user.profession}</span>
		</div>
	</div>
</div>

<style>
	.user-details {
		background: white;
		border-radius: 12px;
		padding: 25px;
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
		margin-top: 20px;
		animation: slideIn 0.3s ease;
	}

	@keyframes slideIn {
		from {
			opacity: 0;
			transform: translateY(-20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.details-header {
		border-bottom: 2px solid #667eea;
		padding-bottom: 15px;
		margin-bottom: 20px;
	}

	.details-header h2 {
		margin: 0;
		color: #667eea;
		font-size: 1.8rem;
	}

	.details-content {
		display: flex;
		flex-direction: column;
		gap: 15px;
	}

	.detail-item {
		display: flex;
		justify-content: space-between;
		padding: 12px;
		background-color: #f5f5f5;
		border-radius: 8px;
		transition: background-color 0.2s ease;
	}

	.detail-item:hover {
		background-color: #ebebeb;
	}

	.label {
		font-weight: 600;
		color: #555;
	}

	.value {
		color: #333;
		font-weight: 500;
	}
</style>
