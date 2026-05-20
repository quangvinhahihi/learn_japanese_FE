export default defineNuxtConfig({
   compatibilityDate: '2026-05-18',

  devtools: {
    enabled: true,
  },

  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},  
      autoprefixer: {},
    },
  },
   vite: {
    server: {
      hmr: {
        overlay: false,
      },
    },
  },
})