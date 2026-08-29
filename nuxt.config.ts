// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],

  // SSG Configuration - for static generation use 'nuxt generate'
  nitro: {
    static: true,
    prerender: {
      routes: ['/', '/about', '/projects', '/roadmap', '/contact', '/docs', '/docs/voyage-intro', '/docs/compiler', '/docs/spec', '/blog', '/blog/parser-milestone'],
      crawlLinks: true
    }
  },

  // Enable SSR for proper hydration
  ssr: true,

  // App Configuration
  app: {
    baseURL: '/',
    head: {
      title: 'Voyage — Charting New Frontiers in Language Design',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Voyage is a modern systems and application language built directly on the CLR - Swift-inspired syntax, reentrant actors, and compile-time safe concurrency, with C# interop by construction.' },
        { name: 'theme-color', content: '#0a0f1a' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
      ]
    }
  },

  // Build Configuration
  build: {
    transpile: []
  }
})
