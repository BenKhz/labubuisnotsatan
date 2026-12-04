import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [tailwindcss()],
    root: '.',
    // relative asset paths so the build works from any sub-path (e.g. GitHub Pages)
    base: './',
    // the game is a local file: dependency; skip pre-bundling so rebuilds show up
    optimizeDeps: { exclude: ['labubu-brawler', 'snowed-earth'] },
    build: {
        outDir: 'dist',
        rollupOptions: {
            input: {
                main: 'index.html',
                snow: 'snow.html',
            },
        },
    },
}); 