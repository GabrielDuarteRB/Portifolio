export default defineNuxtConfig({
  compatibilityDate: '2026-03-01',
  devtools: { enabled: false },
  modules: ['@nuxt/eslint'],
  css: ['@fontsource-variable/manrope', '~/assets/css/main.css', '~/assets/css/developer.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Gabriel Bastos | Sites, landing pages e sistemas',
      meta: [
        { name: 'theme-color', content: '#081e30' },
        {
          name: 'description',
          content:
            'Desenvolvimento web independente com Gabriel Bastos. Sites, landing pages e sistemas pensados para o seu negócio. Conheça os projetos e vamos conversar.',
        },
      ],
      script: [
        {
          // Apply the saved theme before the static page is painted.
          innerHTML: `try {
            if (localStorage.getItem('portfolio-theme') === 'light') {
              document.documentElement.dataset.theme = 'light'
            }
          } catch {}`,
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: '',
    },
  },
  nitro: {
    prerender: { crawlLinks: true, failOnError: true },
  },
  experimental: { prerenderErrorPages: true },
  typescript: { strict: true },
})
