import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const process: { env: Record<string, string | undefined> };

function resolveBasePath(): string {
  const raw = process.env.VITE_BASE_PATH;
  if (!raw) return './';
  const normalized = raw.replace(/\/+$/, '') + '/';
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [react(), tailwindcss()],
});
