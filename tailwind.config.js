/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEFDFB',
          100: '#FDFBF7',
          200: '#F8F4EC',
        },
        lavender: {
          50: '#F6F3FB',
          100: '#EEE9F7',
          200: '#DDD3F0',
          300: '#C7B7E6',
          400: '#AE97D9',
          500: '#9679CB',
          600: '#7D5FB5',
          700: '#66499A',
          800: '#4E3678',
          900: '#372656',
        },
        blush: {
          50: '#FDF4F6',
          100: '#FAE8ED',
          200: '#F5CFDA',
          300: '#EFAEC3',
          400: '#E88AA9',
          500: '#DE6B8F',
          600: '#C24F74',
          700: '#A03C5E',
          800: '#7D2E49',
          900: '#5C2036',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(125, 95, 181, 0.08)',
        lift: '0 16px 40px rgba(125, 95, 181, 0.14)',
      },
    },
  },
  plugins: [],
};
