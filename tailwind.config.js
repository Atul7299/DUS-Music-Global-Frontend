/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#07070b',
        charcoal: '#111119',
        graphite: '#191926',
        electric: {
          400: '#a855f7',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
      },
      fontFamily: {
        display: ['Outfit', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.55)',
        'glow-strong': '0 0 60px -8px rgba(168, 85, 247, 0.65)',
      },
      backgroundImage: {
        'radial-violet':
          'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.22), transparent 65%)',
      },
    },
  },
  plugins: [],
};
