import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `vite build` makes the normal site; `--mode preview` makes one self-contained HTML file.
export default defineConfig(({ mode }) => ({ plugins: [react(), ...(mode === 'preview' ? [viteSingleFile()] : [])] }));
