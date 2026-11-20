/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nova: {
          blue: '#004097',
          blueLight: '#6CACEA',
          blueSoft: '#EAF2FC',
          green: '#9AC142',
          greenDark: '#6E9430',
          greenSoft: '#F1F7E7',
          gray: '#C9CACA',
          grayDark: '#595757',
        },
      },
    },
  },
  plugins: [],
}
