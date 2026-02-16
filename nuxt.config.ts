export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/global.css'],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s — Splitstream',
      meta: [
        { name: 'description', content: 'Splitstream — A visual gallery experience' },
        { property: 'og:title', content: 'Splitstream' },
        { property: 'og:description', content: 'A visual gallery experience' },
        { property: 'og:type', content: 'website' },
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.cdnfonts.com',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.cdnfonts.com/css/bl-melody',
        },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
