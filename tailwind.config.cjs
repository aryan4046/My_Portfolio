/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0A",
        surface: "#121212",
        "surface-elevated": "#181818",
        cream: "#F5EFE3",
        "cream-muted": "rgba(245, 239, 227, 0.68)",
        "cream-subtle": "rgba(245, 239, 227, 0.42)",
        accent: "#FF5A1F",
        teal: "#00A896",
        line: "rgba(245, 239, 227, 0.14)",
      },
      fontFamily: {
        display: ["'Anton'", "'Archivo Black'", "Impact", "sans-serif"],
        sans: ["'Archivo'", "'Inter'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "'JetBrains Mono'", "monospace"],
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};
