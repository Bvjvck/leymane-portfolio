/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17151F',
        night: '#0F0D18',
        paper: '#F6F5F1',
        line: '#E4E1EC',
        muted: '#4A4657',
        subtle: '#5E5970',
        lilac: '#B9B1E0',
        haze: '#C4BFD3',
        mint: '#3DDC97',
        coral: '#FF8A57',
        accent: {
          DEFAULT: '#5B3BF0',
          dark: '#3F22C9',
          soft: '#8B74FF',
          pale: '#F1EEFA',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        page: '1200px',
      },
      keyframes: {
        'marquee-x': { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'marquee-up': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(-50%)' } },
        'marquee-down': { from: { transform: 'translateY(-50%)' }, to: { transform: 'translateY(0)' } },
        'typing': { '0%, 80%, 100%': { opacity: '0.25' }, '40%': { opacity: '1' } },
      },
      animation: {
        'marquee-x': 'marquee-x 38s linear infinite',
        'marquee-up': 'marquee-up 60s linear infinite',
        'marquee-down': 'marquee-down 60s linear infinite',
        'typing': 'typing 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
