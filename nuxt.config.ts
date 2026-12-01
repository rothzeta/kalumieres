import { defineNuxtConfig } from 'nuxt/config'

const siteDescription =
  'Services dans le domaine juridique et dans la rédaction de texte (légal, slogan, marketing) de tout type'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Ka Lumières',
  description: siteDescription,
  url: 'https://kalumieres.fr',
  logo: 'https://kalumieres.fr/android-chrome-512x512.png',
  image: 'https://kalumieres.fr/images/og-image.png',
  email: 'mailto:contact@kalumieres.fr',
  founder: {
    '@type': 'Person',
    name: 'Jocelyne Ka',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '61 rue de Lyon',
    addressLocality: 'Paris',
    postalCode: '75012',
    addressCountry: 'FR',
  },
  areaServed: 'FR',
  sameAs: ['https://instagram.com/kalumieres'],
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  site: {
    url: 'https://kalumieres.fr',
    name: 'Ka Lumières',
  },

  sitemap: {
    zeroRuntime: true,
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'fr',
      },
      title: 'Ka Lumières',
      meta: [
        {
          'http-equiv': 'Content-Security-Policy',
          content:
            "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; media-src 'self' data:;",
        },
        { name: 'description', content: siteDescription },
        { name: 'author', content: 'contact@rothzeta.com' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        { name: 'generator', content: 'Nuxt.js' },
        { name: 'rating', content: 'general' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Ka Lumières' },
        { name: 'twitter:description', content: siteDescription },
        { name: 'twitter:image', content: 'https://kalumieres.fr/images/og-image.png' },

        // Open Graph / Facebook
        { property: 'og:title', content: 'Ka Lumières' },
        { property: 'og:description', content: siteDescription },
        { property: 'og:image', content: 'https://kalumieres.fr/images/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Ka Lumières — Services juridiques et rédaction de contenu' },
        { property: 'og:url', content: 'https://kalumieres.fr' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr_FR' },
        { property: 'og:site_name', content: 'Ka Lumières' },
      ],
      link: [
        { rel: 'canonical', href: 'https://kalumieres.fr/' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(structuredData),
        },
      ],
    },
  },

  css: [
    '@fontsource/inter/400.css',
    '@fontsource/inter/500.css',
    '@fontsource/inter/600.css',
    '@fontsource/inter/700.css',
    '@fontsource/merriweather/400.css',
    '@fontsource/merriweather/700.css',
    '@/assets/sass/app.scss',
  ],

  modules: ['@nuxt/eslint', '@nuxtjs/sitemap'],

  nitro: {
    output: {
      publicDir: '.output/public',
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
        },
      },
    },
  },
})
