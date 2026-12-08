export default defineNuxtConfig({
  compatibilityDate: '2026-03-01',
  devtools: { enabled: false },
  modules: ['@nuxt/eslint'],
  css: ['@fontsource-variable/manrope', '~/assets/css/main.css', '~/assets/css/developer.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Gabriel Bastos — Sites, landing pages e sistemas',
      meta: [
        { name: 'theme-color', content: '#101d2b' },
        {
          name: 'description',
          content:
            'Desenvolvimento web independente com Gabriel Bastos. Sites, landing pages e sistemas pensados para o seu negócio. Conheça os projetos e vamos conversar.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: '',
      whatsappNumber: '5521991557828',
      githubUrl: '',
      linkedinUrl: 'https://www.linkedin.com/in/gabriel-duarte-bastos/',
    },
  },
  nitro: {
    prerender: { crawlLinks: true, failOnError: true },
  },
  experimental: { prerenderErrorPages: true },
  typescript: { strict: true },
})
