import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#09291C",
        forest: "#123D2A",
        pine: "#116841",
        jade: "#168653",
        silver: "#C8CECC",
        titanium: "#858D89",
        mist: "#F8FAF9",
        copy: "#475952",
      },
      fontFamily: { sans: ["var(--geist)", "system-ui", "sans-serif"] },
      maxWidth: { content: "1240px" },
      transitionTimingFunction: { glide: "cubic-bezier(.2,.75,.28,1)" },
    },
  },
  plugins: [],
} satisfies Config;
