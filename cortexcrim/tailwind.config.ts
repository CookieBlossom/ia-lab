import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#110F1D',
        indigo: {
          deep: '#1B182E',
          slate: '#24203D',
        },
        violet: {
          border: '#2F2A4A',
          hover: '#C4B5FD',
        },
        lavender: {
          pale: '#EDE9FE',
          muted: '#A59EC9',
        },
        accent: {
          primary: '#7C3AED',
          saturated: '#A855F7',
        },
        semantic: {
          positive: '#2DD4BF',
          alert: '#FB7185',
          warning: '#FBBF24',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'kpi-hero': ['48px', { lineHeight: '1.1', fontWeight: '700' }],
        'kpi-card': ['26px', { lineHeight: '1.2', fontWeight: '700' }],
        'card-title': ['14px', { lineHeight: '1.4', fontWeight: '600' }],
        label: ['12px', { lineHeight: '1.4', fontWeight: '500' }],
      },
    },
  },
  plugins: [],
};

export default config;