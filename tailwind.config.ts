import type { Config } from "tailwindcss";

const config: Config = {
  // Mendukung tombol ganti tema Terang/Gelap (Light/Dark Mode) secara langsung
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(20px, -16px) scale(1.06)" },
          "66%": { transform: "translate(-16px, 14px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "modal-pop": {
          "0%": { opacity: "0", transform: "scale(0.95) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        "backdrop-fade": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 5s ease-in-out infinite",
        blob: "blob 9s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
        "modal-pop": "modal-pop 0.22s cubic-bezier(0.16, 1, 0.3, 1) both",
        "backdrop-fade": "backdrop-fade 0.18s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
