import { defineConfig } from 'vitest/config';

// Eigene Test-Konfiguration ohne SvelteKit-Plugin: die getestete Logik in src/lib
// braucht weder Datenbank noch Umgebungsvariablen.
export default defineConfig({
	test: {
		include: ['src/**/*.test.js']
	}
});
