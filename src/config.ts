/**
 * ALL4KiDS Site Configuration
 * This replaces the astrowind:config virtual module
 */

export const SITE = {
  name: 'ALL4KiDS',
  site: 'https://all4kids.com',
  base: '/',
  trailingSlash: false,
  googleSiteVerificationId: 'orcPxI47GSa-cRvY11tUe6iGg2IO_RPvnA1q95iEM3M',
};

export const METADATA = {
  title: {
    default: 'ALL4KiDS',
    template: '%s — ALL4KiDS',
  },
  description: 'Positive, values-driven content promoting kindness, learning, curiosity, responsibility, STEM, creativity, and American values for kids ages 3–12. Building brighter kids for the future of America!',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    site_name: 'ALL4KiDS',
    images: [
      {
        url: '~/assets/images/default.png',
        width: 1200,
        height: 628,
      },
    ],
    type: 'website',
  },
  twitter: {
    handle: '@all4kids',
    site: '@all4kids',
    cardType: 'summary_large_image',
  },
};

export const I18N = {
  language: 'en',
  textDirection: 'ltr',
};

export const APP_BLOG = {
  isEnabled: true,
  postsPerPage: 6,
  post: {
    isEnabled: true,
    permalink: '/%slug%',
    robots: {
      index: true,
    },
  },
  list: {
    isEnabled: true,
    pathname: 'blog',
    robots: {
      index: true,
    },
  },
  category: {
    isEnabled: true,
    pathname: 'category',
    robots: {
      index: true,
    },
  },
  tag: {
    isEnabled: true,
    pathname: 'tag',
    robots: {
      index: false,
    },
  },
  isRelatedPostsEnabled: true,
  relatedPostsCount: 4,
};

export const UI = {
  theme: 'system' as const, // "system" | "light" | "dark" | "light:only" | "dark:only"
};

export const ANALYTICS = {
  vendors: {
    googleAnalytics: {
      id: null, // Set to your GA4 ID if needed, e.g., "G-XXXXXXXXXX"
    },
  },
};
