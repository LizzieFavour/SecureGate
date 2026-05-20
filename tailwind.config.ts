import type { Config } from "tailwindcss";
import { colors } from "./src/tokens/colors";
import { typography } from "./src/tokens/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors,
      fontFamily: typography.fontFamily as any,
      fontSize: typography.fontSize as any,
    },
  },
  plugins: [],
};
export default config;
