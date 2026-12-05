import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f4ead7",
        paper: "#faf3e6",
        pine: "#c99a63",
        pineDark: "#a9744f",
        bark: "#6b4423",
        espresso: "#3b2a20",
        charcoal: "#2a211b",
        wa: "#25d366",
      },
      fontFamily: {
        display: ["var(--font-display)", "Bavro", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Alegreya", "Georgia", "serif"],
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        carved:
          "inset 0 2px 0 rgba(255,255,255,0.25), inset 0 -3px 6px rgba(59,42,32,0.35), 0 18px 30px -18px rgba(59,42,32,0.7)",
        soft: "0 20px 40px -24px rgba(59,42,32,0.6)",
      },
      keyframes: {
        swing: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        swing: "swing 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
