import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        page: "#F8FAFC",
        surface: "#FFFFFF",
        border: "#E2E8F0",
        heading: "#0F172A",
        body: "#475569",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0B1F3A 0%, #1E3A8A 55%, #2563EB 100%)",
        "primary-btn": "linear-gradient(90deg, #1D4ED8 0%, #0284C7 100%)",
        "cap-callout": "linear-gradient(135deg, #EFF6FF 0%, #E0F2FE 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
