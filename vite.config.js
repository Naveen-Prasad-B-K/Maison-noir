import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-vendor',
              test: /node_modules[\\/]three[\\/]/,
              priority: 20,
            },
            {
              name: 'fiber-vendor',
              test: /node_modules[\\/]@react-three[\\/]fiber[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
