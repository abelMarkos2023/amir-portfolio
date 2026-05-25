import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink: "#0D1117",
        "ink-muted": "#1C2333",
        ivory: "#F8F5EE",
        "ivory-dark": "#EDE9DF",
        teal: {
          DEFAULT: "#0B7A6E",
          light: "#D0EFEA",
          dark: "#065A51",
        },
        amber: {
          DEFAULT: "#C67C00",
          light: "#FFF3D6",
        },
      },
    },
  },
  plugins: [],
};

export default config;
