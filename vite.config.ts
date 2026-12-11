import { defineConfig } from 'vite';

export default defineConfig({
  // Align with the Stage 1 template's PUBLIC_* environment variable convention
  envPrefix: 'PUBLIC_',
  server: {
    // Matches the WordPress MU-plugin CORS allowlist (http://localhost:4321)
    port: 4321,
  },
  build: {
    // Matches the Vercel Output Directory setting
    outDir: 'dist',
  },
  resolve: {
    // Prevents duplicate React instances and `_jsxDEV is not a function` Vite cache errors
    dedupe: ['react', 'react-dom'],
  },
});
