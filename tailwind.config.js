/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'black',   
        secondary: '#f97316',    // Orange
        textcolor:'white'
      },
      backgroundImage: {
         'custom-gradient': 'linear-gradient(to right, #f97316, #ea580c)' , // blue to purple
      },
    },
  },
  plugins: [],
}
