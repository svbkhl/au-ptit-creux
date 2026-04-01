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
        creme: "#FAF6F0",
        "creme-dark": "#F0E9DF",
        "creme-deep": "#E5D9CB",
        brun: "#3D2314",
        "brun-mid": "#5C3620",
        "brun-light": "#8B5E3C",
        terre: "#C4753A",
        "terre-light": "#D98F56",
        "terre-pale": "#F5E6D6",
        "vert-herbe": "#4A6741",
        "vert-pale": "#EAF0E8",
        chaud: "#FFFDF9",
        or: "#C8922A",
        muted: "#8A7060",
        text: "#2A1A0E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
