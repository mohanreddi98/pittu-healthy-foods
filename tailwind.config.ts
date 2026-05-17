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
        forest: {
          DEFAULT: "#1F4D36",
          light: "#2D6B4A",
          dark: "#163829",
          50: "#f0f7f3",
          100: "#d9ede2",
          200: "#b3dbc5",
          300: "#7fc1a0",
          400: "#4da07a",
          500: "#2e8059",
          600: "#1F4D36",
          700: "#1a4230",
          800: "#163829",
          900: "#122e22",
        },
        cream: {
          DEFAULT: "#F8F5EE",
          dark: "#F0EBE0",
        },
        beige: {
          DEFAULT: "#E8DFC8",
          dark: "#D9CDB0",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8BC2E",
          dark: "#A8861F",
        },
      },
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "blob": "blob 7s infinite",
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #1F4D36 0%, #2D6B4A 50%, #1F4D36 100%)",
        "gold-gradient": "linear-gradient(135deg, #C9A227 0%, #E8BC2E 50%, #C9A227 100%)",
        "cream-gradient": "linear-gradient(180deg, #F8F5EE 0%, #E8DFC8 100%)",
      },
      boxShadow: {
        "premium": "0 20px 60px rgba(31, 77, 54, 0.15)",
        "gold": "0 10px 40px rgba(201, 162, 39, 0.3)",
        "card": "0 4px 24px rgba(0,0,0,0.06)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.12)",
        "glass": "0 8px 32px rgba(31, 38, 135, 0.1)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
