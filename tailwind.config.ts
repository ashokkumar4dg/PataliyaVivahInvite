import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF3E3',
        maroon: '#6B1D2A',
        'maroon-deep': '#4D121C',
        gold: '#B8913F',
        'gold-light': '#D4B062',
        teal: '#1F5C5A',
        'rose-sand': '#E8C9B8',
        saffron: '#D98A2B',
        navy: '#1B2A4A',
        'event-ganesh': '#E0A03C',
        'event-haldi': '#E6C77A',
        'event-mehendi-sage': '#C9CFA6',
        'event-mehendi-peach': '#F0C7A4',
        'event-dusty-rose': '#DCAE96',
        'event-powder-blue': '#B8C9D9',
      },
      fontFamily: {
        'hi-display': ['var(--font-rozha-one)', 'serif'],
        'hi-heading': ['var(--font-tiro-devanagari)', 'serif'],
        'hi-body': ['var(--font-noto-serif-devanagari)', 'serif'],
      },
      boxShadow: {
        royal: '0 1px 2px rgba(0,0,0,0.12), 0 6px 16px rgba(107,29,42,0.12)',
        'royal-lg': '0 4px 12px rgba(0,0,0,0.14), 0 12px 28px rgba(107,29,42,0.18)',
      },
    },
  },
  plugins: [],
};

export default config;
