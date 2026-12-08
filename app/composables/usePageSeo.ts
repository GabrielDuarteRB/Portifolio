export function usePageSeo(title: string, description: string, path = '/') {
  const config = useRuntimeConfig()
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    twitterCard: 'summary',
  })
  useHead(() => ({
    link: config.public.siteUrl
      ? [
          {
            rel: 'canonical',
            href: `${config.public.siteUrl.replace(/\/$/, '')}${path === '/' ? '' : path}`,
          },
        ]
      : [],
  }))
}
