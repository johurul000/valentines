import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        blush: '#ffd9e8',
        rose: '#ff5f93',
        berry: '#8a2a52',
        cream: '#fff8f3',
        lilac: '#b19cd9'
      },
      boxShadow: {
        romantic: '0 20px 60px rgba(255, 95, 147, 0.2)'
      }
    }
  },
  plugins: []
} satisfies Config;
