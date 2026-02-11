import { defineConfig } from 'vite';
import { viteSingleFile } from "vite-plugin-singlefile"
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from "url";

const buildMessage = () => {
    return {
        name: 'build-message',
        buildStart() {
            process.stdout.write(`Building playable ad for production...\n`);
        },
        buildEnd() {
            process.stdout.write(`✨ Build complete! Single HTML file generated. ✨\n`);
        }
    }
}

export default defineConfig({
    base: './',
    plugins: [
        react(),
        buildMessage(),
        viteSingleFile(),
    ],
    resolve: {
        alias: [
            {find: '@', replacement: fileURLToPath(new URL('../src', import.meta.url))}
        ]
    },
    logLevel: 'warning',
    build: {
        minify: 'terser',
        terserOptions: {
            compress: {
                passes: 2,
                drop_console: true,
                drop_debugger: true
            },
            mangle: true,
            format: {
                comments: false
            }
        }
    }
});
