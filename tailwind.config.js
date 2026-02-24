/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0a0e17",
        card: "#121826",
        input: "#1a2030",
        primary: "#6366f1",
        accent: "#f43f5e",
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #6366f1, #f43f5e)',
      },
    },
  },
  plugins: [],
}