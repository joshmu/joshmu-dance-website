const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-brygada)", ...defaultTheme.fontFamily.serif],
      },
      colors: {
        themeText: "var(--text)",
        themeBg: "var(--background)",
        themeAccent: "var(--accent)",
      },
    },
  },
};
