import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#01311d", 900: "#012616", 800: "#01311d", 700: "#0a4a2b", 600: "#1b6b3a", 500: "#2f8f4e", 100: "#e3efe6" },
        lime: { DEFAULT: "#bff102", 600: "#a9d600", 100: "#f1fbc4" },
        cream: { DEFAULT: "#fbfaf7", 2: "#f7f5ef", 3: "#efece3" },
        indigoish: { DEFAULT: "#5b4bf0", 100: "#e9e6fd", 200: "#d5d0fb" },
        ink: { DEFAULT: "#01311d", soft: "#4a6a58", mute: "#6f8a7a" },
      },
      fontFamily: { sans: ["Outfit", "Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"] },
      borderRadius: { pill: "999px", card: "20px", xl2: "28px", xl3: "40px" },
      maxWidth: { page: "1296px" },
      boxShadow: { card: "0 1px 0 rgba(1,49,29,.04), 0 12px 32px -16px rgba(1,49,29,.18)" },
    },
  },
  plugins: [],
};
export default config;
