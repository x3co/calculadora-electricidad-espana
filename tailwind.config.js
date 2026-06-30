/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        punta: '#ef4444',
        llano: '#f59e0b',
        valle: '#22c55e',
        brand: {
          50: '#eefdf3',
          100: '#d6f9e1',
          200: '#aff1c6',
          300: '#79e3a4',
          400: '#3fcd7e',
          500: '#1ab362',
          600: '#0f904f',
          700: '#0e7242',
          800: '#105a37',
          900: '#0f4a30',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px -5px rgba(26, 179, 98, 0.45)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        floaty: 'floaty 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
