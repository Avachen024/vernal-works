import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2D2D2D'
      },
      fontFamily: {
        serifTitle: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sansUI: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        zhTitle: ['"Noto Serif SC"', '"PingFang SC"', 'serif']
      },
      letterSpacing: {
        card: '0.025em'
      }
    }
  },
  plugins: []
} satisfies Config;
