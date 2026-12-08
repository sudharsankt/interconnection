import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const __dirname: string;

const fromClient = (relativePath: string) => `${__dirname}/${relativePath}`;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@app': fromClient('src'),
      '@users-module': fromClient('../../users-module/client/src'),
      react: fromClient('node_modules/react'),
      'react-dom': fromClient('node_modules/react-dom'),
      'react-router-dom': fromClient('node_modules/react-router-dom'),
      'lucide-react': fromClient('node_modules/lucide-react'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    fs: {
      allow: [fromClient('../..')],
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://127.0.0.1:3000',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});
