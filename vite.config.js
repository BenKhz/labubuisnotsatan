import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [tailwindcss()],
    root: '.',
    // relative asset paths so the build works from any sub-path (e.g. GitHub Pages)
    base: './',
    build: {
        outDir: 'dist',
    },
}); 