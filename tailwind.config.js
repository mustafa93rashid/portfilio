/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#7C5CFF", 
        "background-light": "#f5f6f8",
        "background-dark": "#0A0A0A", 
        "surface-dark": "#161616",
        "border-dark": "#262626",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "sans": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      backgroundImage: {
        'wavy-pattern': "url('data:image/svg+xml,%3Csvg width=\\'100%25\\' height=\\'100%25\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cdefs%3E%3Cpattern id=\\'wave\\' x=\\'0\\' y=\\'0\\' width=\\'100\\' height=\\'20\\' patternUnits=\\'userSpaceOnUse\\'%3E%3Cpath d=\\'M0 10 Q25 20 50 10 T100 10\\' fill=\\'none\\' stroke=\\'rgba(255, 255, 255, 0.05)\\' stroke-width=\\'1\\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\\'100%25\\' height=\\'100%25\\' fill=\\'url(%23wave)\\'/%3E%3C/svg%3E')",
      }
    },
  },
  plugins: [],
}
