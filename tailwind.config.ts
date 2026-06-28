import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        arabic: ['var(--font-noto-arabic)', 'sans-serif'],
      },
      colors: {
        ink: '#0B1220',
        parchment: '#FAF7F0',
        'parchment-deep': '#F0EAD9',
        'signal-red': '#C8102E',
        'signal-red-deep': '#A30D24',
        gold: '#D4AF37',
        cobalt: '#1E3A5F',
        'cobalt-light': '#2D5180',
        slate: '#6B7280',
        'slate-light': '#9CA3AF',
      },
      transitionTimingFunction: {
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
export default config
