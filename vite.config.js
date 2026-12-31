import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// './' makes asset paths relative, so any repository name works.
export default defineConfig({ base: './', plugins: [react()] });
