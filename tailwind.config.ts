import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#1E3A8A",
          navydark: "#172554",
          blue: "#2563EB",
          blueDark: "#1D4ED8",
          blueDeep: "#1E3A8A",
          sky: "#0ea5e9",
          orange: "#F97316",
          orangeHover: "#EA580C",
          amber: "#f59e0b",
          amberWarm: "#fb923c",
          expoDeep: "#172554",
          expoMid: "#1E3A8A",
          promoBlueFrom: "#2563EB",
          promoBlueTo: "#1E3A8A",
          promoRedFrom: "#F97316",
          promoRedTo: "#EA580C",
          storeCyan: "#2563EB",
          storeBlue: "#1D4ED8",
          storeNavy: "#1E3A8A",
          storeGold: "#F97316",
          storeGoldHover: "#EA580C",
          badgePurple: "#F97316",
          flashBg: "#F8FAFC",
          flashBgEnd: "#EFF6FF",
          flashPosterBlueFrom: "#1E3A8A",
          flashPosterBlueTo: "#2563EB",
          flashPosterOrangeFrom: "#EA580C",
          flashPosterOrangeTo: "#F97316",
          countdownRed: "#F97316",
          megaRibbonFrom: "#1E3A8A",
          megaRibbonMid: "#2563EB",
          grayBg: "#F8FAFC",
          card: "#ffffff",
          border: "#E2E8F0",
          textMain: "#0F172A",
          textMuted: "#475569",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          '"Segoe UI"',
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
      maxWidth: {
        site: "1320px",
      },
      borderRadius: {
        card: "6px",
        control: "4px",
      },
      boxShadow: {
        card: "0 1px 4px rgba(15, 23, 42, 0.06)",
        cardHover: "0 6px 18px rgba(15, 23, 42, 0.1)",
        nav: "0 2px 6px rgba(15, 23, 42, 0.06)",
        dropdown: "0 10px 25px rgba(15, 23, 42, 0.12)",
        dock: "0 6px 20px rgba(23, 37, 84, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
