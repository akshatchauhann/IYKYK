import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
<<<<<<< HEAD
  server: {
    host: true,            // shorthand for 0.0.0.0 + disables some host checks
    port: 5173,
    strictPort: true,
    allowedHosts: 'all',   // extra safety — let all hosts connect
  },
})
=======
  base: "./",
});
>>>>>>> f557f049e69f8373c19ae27dc2542dbef32f01f9
