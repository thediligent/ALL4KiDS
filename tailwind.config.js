import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';
import typographyPlugin from '@tailwindcss/typography';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,json,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        default: 'var(--aw-color-text-default)',
        muted: 'var(--aw-color-text-muted)',
        // ALL4KiDS Brand Colors
        brand: {
          blue: {
            light: '#3B82F6',
            DEFAULT: '#1E40AF',
            dark: '#1E3A8A',
          },
          yellow: {
            light: '#FBBF24',
            DEFAULT: '#F59E0B',
            dark: '#D97706',
          },
          purple: {
            DEFAULT: '#7C3AED',
            dark: '#6D28D9',
          },
          green: {
            DEFAULT: '#10B981',
            dark: '#059669',
          },
          coral: {
            DEFAULT: '#F97316',
            dark: '#EA580C',
          },
        },
        // Accent colors
        accent: {
          low: {
            DEFAULT: '#FBBF24',
            dark: '#1E3A8A',
          },
          DEFAULT: {
            DEFAULT: '#3B82F6',
            dark: '#1E40AF',
          },
          high: {
            DEFAULT: '#1E40AF',
            dark: '#FBBF24',
          },
        },
        // Grayscale
        gray: {
          1: {
            DEFAULT: '#0F172A',
            dark: '#F8FAFC',
          },
          2: {
            DEFAULT: '#1E293B',
            dark: '#E2E8F0',
          },
          3: {
            DEFAULT: '#334155',
            dark: '#CBD5E1',
          },
          4: {
            DEFAULT: '#64748B',
            dark: '#94A3B8',
          },
          5: {
            DEFAULT: '#94A3B8',
            dark: '#64748B',
          },
          6: {
            DEFAULT: '#E2E8F0',
            dark: '#334155',
          },
          7: {
            DEFAULT: '#F8FAFC',
            dark: '#0F172A',
          },
        },
        // Base colors
        primary: {
          DEFAULT: '#1E40AF',
          dark: '#3B82F6',
        },
        secondary: {
          DEFAULT: '#F59E0B',
          dark: '#FBBF24',
        },
        // Background colors
        bg: {
          DEFAULT: '#FFFFFF',
          dark: '#0F172A',
        },
      },
      fontFamily: {
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        heading: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
        serif: ['var(--aw-font-serif, ui-serif)', ...defaultTheme.fontFamily.serif],
      },
      fontWeight: {
        'archivo-100': 100,
        'archivo-200': 200,
        'archivo-300': 300,
        'archivo-400': 400,
        'archivo-500': 500,
        'archivo-600': 600,
        'archivo-700': 700,
        'archivo-800': 800,
        'archivo-900': 900,
      },
      fontStyle: {
        'archivo-italic': 'italic',
      },

      animation: {
        fade: 'fadeInUp 1s both',
      },

      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(2rem)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [
    typographyPlugin,
    plugin(({ addVariant }) => {
      addVariant('intersect', '&:not([no-intersect])');
    }),
  ],
  darkMode: 'class',
};
