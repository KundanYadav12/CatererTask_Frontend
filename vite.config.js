import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { webcrypto } from 'node:crypto'

// Shim for older Node 20 versions that might have issues with globalThis.crypto in some contexts
if (!globalThis.crypto) globalThis.crypto = webcrypto

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
