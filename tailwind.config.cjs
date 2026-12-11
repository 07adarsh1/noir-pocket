module.exports = {
  content: ['./index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        obsidian: '#050507',
        charcoal: {
          950: '#070709',
          900: '#0c0d12',
          800: '#13141c',
          700: '#1b1c27',
          600: '#262837'
        },
        burgundy: {
          950: '#2b0610',
          900: '#4c0519',
          800: '#881337',
          700: '#be123c',
          600: '#e11d48',
          500: '#f43f5e'
        },
        gold: {
          500: '#f59e0b',
          400: '#fbbf24'
        }
      }
    }
  }
};
