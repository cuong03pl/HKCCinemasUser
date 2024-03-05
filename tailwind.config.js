/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        bgPrimary: "#06121E",
      },
      textColor: {
        textPrimary: "#ffffff",
      },
    },
  },
  plugins: [],
}