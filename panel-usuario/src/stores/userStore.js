import { writable } from 'svelte/store';

// Store para contar cuántos usuarios han sido clicados
export const clickedUsersCount = writable(0);

// Store para rastrear qué usuarios han sido clicados (evitar duplicados)
export const clickedUsers = writable(new Set());
