import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#090909", signal: "#ec1b2d", bone: "#f7f7f5" },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        logo: ["var(--font-logo)", "cursive"],
      },
      backgroundImage: {
        "pattern-light":
          "linear-gradient(rgba(247,247,245,.95), rgba(247,247,245,.95)), url('/bg-image.avif')",
        "pattern-dark":
          "linear-gradient(rgba(0,0,0,.90), rgba(0,0,0,.90)), url('/bg-image.avif')",
        "pattern-light-mobile":
          "linear-gradient(rgba(247,247,245,.95), rgba(247,247,245,.95)), url('/bg-image-mobile.avif')",
        "pattern-dark-mobile":
          "linear-gradient(rgba(0,0,0,.90), rgba(0,0,0,.90)), url('/bg-image-mobile.avif')",
      },
    },
  },
  plugins: [],
};

export default config;
