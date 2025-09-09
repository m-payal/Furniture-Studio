/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
            brand: {
               50:  "#EAF7F5",   // light teal background
               100: "#DDF1EE",
               200: "#C2E6E0",
               300: "#A6DBD2",
               400: "#7DC8BE",
               500: "#55B6AB",
               600: "#3E988D",
               700: "#2F726A",
               800: "#204D48",
               900: "#142F2C"
             }
           },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
}
