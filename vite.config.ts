import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Pré-empacota as libs pesadas já na subida do dev server,
  // senão o Vite descobre elas no meio do carregamento e recarrega a página
  optimizeDeps: {
    include: ['react', 'react-dom/client', 'framer-motion', 'lucide-react'],
  },
  server: {
    warmup: {
      clientFiles: ['./src/main.tsx', './src/App.tsx', './src/components/*.tsx'],
    },
  },
})
