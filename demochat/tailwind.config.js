/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': "#104896",
        'secondary': "#f3f5ff",
        'light': "#f9faff",
      },
      animation: {
        openmenu: 'openmenu 1s ease-in',
        closemenu: 'closemenu 1s ease-in',
      },
      keyframes: {
        openmenu: {
          // initial position
          '0%': { left: '-224px' },
          // final position
          '100%': { left: '0px' }
        },
        closemenu: {
          // initial position
          '0%': { left: '0px' },
          // final position
          '100%': { left: '-224px' }
        },
      }
    },
  },
  plugins: [],
}

