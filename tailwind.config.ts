import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#171A1F",
        ink: "#2A3038",
        muted: "#657080",
        line: "#E7EAF0",
        accent: {
          50: "#EEF6FF",
          100: "#D9EAFF",
          500: "#2878F0",
          600: "#1766D8",
          700: "#0E55B8"
        }
      },
      boxShadow: {
        card: "0 18px 55px rgba(24, 36, 61, 0.08)",
        soft: "0 1px 2px rgba(16, 24, 40, 0.05)"
      }
    }
  },
  plugins: []
};

export default config;
