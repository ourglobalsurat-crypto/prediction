/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#EA6C2D',
          50: '#fef3ec',
          100: '#fde8d4',
          200: '#fbc4a3',
          300: '#f89e71',
          400: '#f47845',
          500: '#EA6C2D',
          600: '#d55a1a',
          700: '#b04614',
          800: '#8c3811',
          900: '#732e0e',
        },
      },
    },
  },
  plugins: [],
};
