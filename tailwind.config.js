/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neural: {
          50: '#e6f1ff',
          100: '#b3d7ff',
          200: '#80bdff',
          300: '#4da3ff',
          400: '#1a89ff',
          500: '#006fe6',
          600: '#0056b3',
          700: '#003d80',
          800: '#00244d',
          900: '#000b1a',
        },
        dna: {
          50: '#f3e6ff',
          100: '#d9b3ff',
          200: '#bf80ff',
          300: '#a64dff',
          400: '#8c1aff',
          500: '#7300e6',
          600: '#5900b3',
          700: '#400080',
          800: '#26004d',
          900: '#0d001a',
        },
        organic: {
          50: '#e6fff0',
          100: '#b3ffd4',
          200: '#80ffb8',
          300: '#4dff9c',
          400: '#1aff80',
          500: '#00e667',
          600: '#00b350',
          700: '#008039',
          800: '#004d22',
          900: '#001a0b',
        },
        biolab: {
          dark: '#0a0e1a',
          darker: '#050810',
          light: '#1a2332',
          lighter: '#2a3647',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(26, 137, 255, 0.5), 0 0 10px rgba(26, 137, 255, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(26, 137, 255, 0.8), 0 0 30px rgba(26, 137, 255, 0.5)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-neural': 'linear-gradient(135deg, #006fe6 0%, #7300e6 100%)',
        'gradient-dna': 'linear-gradient(135deg, #7300e6 0%, #00e667 100%)',
      }
    },
  },
  plugins: [],
};
