import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          900: '#05060b',
          800: '#0b1020',
          700: '#121733'
        },
        neon: {
          cyan: '#56f3ff',
          magenta: '#ff5cf0',
          violet: '#7c5cff'
        }
      },
      boxShadow: {
        glow: '0 0 30px rgba(86, 243, 255, 0.25)',
        card: '0 20px 40px rgba(10, 12, 24, 0.45)'
      },
      backgroundImage: {
        'aurora-gradient': 'radial-gradient(circle at top, rgba(86,243,255,0.18), transparent 55%), radial-gradient(circle at 20% 10%, rgba(124,92,255,0.2), transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,92,240,0.18), transparent 50%)'
      }
    }
  },
  plugins: []
};

export default config;
