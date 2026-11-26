import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Port 5173 = CORS_ORIGIN autorisé par le backend
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
