/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    test: {
    environment: 'jsdom',
  },
  plugins: [react()],
    base: '/my-app/',
})
