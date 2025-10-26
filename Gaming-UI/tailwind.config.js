// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. CONTENT: Tell Tailwind where your React files are
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],

  // 2. THEME SECTION: This is where you add your customizations
  theme: {
    extend: {
      // Adding a new background color called 'test-red'
      colors: {
        'test-red': '#FF4500', // Bright Orange-Red color
        'custom-blue': '#1DA1F2',
      },
      // Adding a custom font family (using a fallback)
      fontFamily: {
        'display': ['Inter', 'sans-serif'], // You can now use font-display
      },
    },
  },
  plugins: [],
}