// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // ← 必须包含你的 App.jsx
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}