import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' => assets load from any sub-path (GitHub Pages /repo-name/, Vercel, Cloudflare)
export default defineConfig({ base: './', plugins: [react()] });
