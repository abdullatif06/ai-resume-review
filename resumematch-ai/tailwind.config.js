/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#005440",
        "primary-dark": "#004131",
        "primary-container": "#0f6e56",
        "on-primary": "#ffffff",
        "on-primary-container": "#9aedcf",
        
        "secondary": "#476459",
        "secondary-container": "#c9eadb",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#4d6b5f",
        
        "surface": "#fcf9f8",
        "on-surface": "#1c1b1b",
        "surface-variant": "#e5e2e1",
        "on-surface-variant": "#3f4944",
        "background": "#fcf9f8",
        "on-background": "#1c1b1b",
        
        "outline": "#6f7a74",
        "outline-variant": "#bec9c3",
        
        "surface-container": "#f0eded",
        "surface-container-low": "#f6f3f2",
        "surface-container-high": "#eae7e7",
        "surface-container-highest": "#e5e2e1",
        "surface-container-lowest": "#ffffff",
        
        "error": "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        
        "success": "#15803D",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Inter', 'sans-serif'], // Simplified for consistency
      },
      borderRadius: {
        'card': '12px',
        'pill': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      }
    },
  },
  plugins: [],
}
