import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18211f",
        pine: "#0f6b5d",
        mint: "#dff5eb",
        coral: "#ef6f61",
        gold: "#f2b544",
        cloud: "#f7faf8"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(24, 33, 31, 0.1)"
      }
    }
  },
  plugins: []
};

export default config;
