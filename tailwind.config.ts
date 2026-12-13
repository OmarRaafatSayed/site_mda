import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mda-green": "#2d8a4e",
        "mda-lime": "#a5fe3d",
        "mda-beige": "#c9c5b2",
        "mda-black": "#0a0a0a",
        "mda-bg": "#f7f7f7",
        "mda-text": "#0c0c0f",
        "mda-muted": "#6b7280",
        "mda-danger": "#ef4444",
        "mda-border": "#e5e7eb",
        primary: "#2d8a4e",
        secondary: "#c9c5b2",
        danger: "#ff4444",
      },
      fontFamily: {
        sans: ["Shubbak", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
