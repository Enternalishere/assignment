/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16a34a", // Sage Green (muted green accent)
        secondary: "#374151", // Slate Gray
        light: {
          50: "#fafaf9", // Warm off-white
          100: "#f5f5f4", // Warm light gray
          200: "#e5e7eb", // Border gray
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
