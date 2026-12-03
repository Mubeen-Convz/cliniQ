/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#2447F5",
        bgprimary: "#EEF2FF",
        text2: "#8FA2C0",
        text3: "#64748B",
        border: "#d8e2ec",
        bg: "#F8FAFC",
        muted: '#64748B',
        warning: '#955C00',
        error: '#E0323C',
        success: '#0E8F6B',
      },
    },
  },
  plugins: [],
}
