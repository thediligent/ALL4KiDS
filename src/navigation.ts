import { getPermalink, getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Home',
      href: getPermalink('/'),
    },
    {
      text: 'Watch',
      href: getPermalink('/watch'),
    },
    {
      text: 'Series',
      links: [
        {
          text: 'All Series',
          href: getPermalink('/series'),
        },
        {
          text: 'Building America',
          href: getPermalink('/series/building-america'),
        },
        {
          text: 'From Raw to Ready: How Stuff is Made',
          href: getPermalink('/series/how-stuff-is-made'),
        },
        {
          text: "Lumi's Lab",
          href: getPermalink('/series/lumis-lab'),
        },
      ],
    },
    {
      text: 'Play',
      href: getPermalink('/play'),
    },
    {
      text: 'Learn',
      href: getPermalink('/learn'),
    },
    {
      text: 'Parents',
      links: [
        {
          text: 'Parent Hub',
          href: getPermalink('/parents'),
        },
        {
          text: 'Resources',
          href: getPermalink('/parents/resources'),
        },
        {
          text: 'Blog',
          href: getBlogPermalink(),
        },
      ],
    },
    {
      text: 'About',
      href: getPermalink('/about'),
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Explore',
      links: [
        { text: 'Watch Videos', href: getPermalink('/watch') },
        { text: 'All Series', href: getPermalink('/series') },
        { text: 'Building America', href: getPermalink('/series/building-america') },
        { text: 'Play Games', href: getPermalink('/play') },
        { text: 'Learn', href: getPermalink('/learn') },
      ],
    },
    {
      title: 'For Parents',
      links: [
        { text: 'Parent Hub', href: getPermalink('/parents') },
        { text: 'Resources & Guides', href: getPermalink('/parents/resources') },
        { text: 'Parent Blog', href: getBlogPermalink() },
        { text: 'COPPA Compliance', href: getPermalink('/privacy') + '#coppa' },
        { text: 'Contact Us', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'About ALL4KiDS',
      links: [
        { text: 'Our Mission', href: getPermalink('/about') },
        { text: 'Meet the Team', href: getPermalink('/about') + '#team' },
        { text: 'Our Values', href: getPermalink('/about') + '#values' },
        { text: 'Join Our Community', href: getPermalink('/parents') + '#newsletter' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms of Service', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
    { text: 'COPPA Notice', href: getPermalink('/privacy') + '#coppa' },
  ],
  socialLinks: [
    { ariaLabel: 'YouTube', icon: 'tabler:brand-youtube', href: '#' },
    { ariaLabel: 'TikTok', icon: 'tabler:brand-tiktok', href: '#' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
  ],
  footNote: `
    <div class="text-sm">
      <p class="mb-2"><strong>COPPA Notice:</strong> This website is designed for children under 13 and their parents. We are committed to protecting children's privacy.</p>
      <p>Made with ❤️ by <a class="text-blue-600 underline dark:text-blue-400" href="https://all4kids.com">ALL4KiDS</a> · Building brighter kids for the future of America! 🚀</p>
      <p class="mt-1">© ${new Date().getFullYear()} ALL4KiDS. All rights reserved.</p>
    </div>
  `,
};
