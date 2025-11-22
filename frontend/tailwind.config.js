/** @type {import('tailwindcss').Config} */
export default {
  // Corrected 'content' array
  content: [
    "./index.html", // Don't forget the root HTML file
    "./src/**/*.{js,ts,jsx,tsx,vue,svelte}", // Includes JS, TS, React, Vue, and Svelte
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

