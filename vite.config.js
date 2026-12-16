import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],

  // Na GitHub Pages bude stránka na adrese:
  // https://samueljuran.github.io/moto-dennik/
  // preto musí byť "base" názov repozitára.
  base: '/moto-dennik/'
})
