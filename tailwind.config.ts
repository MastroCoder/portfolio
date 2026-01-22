import type { Config } from "tailwindcss";
import { heroui, HeroUIPluginConfig } from "@heroui/react";

const heroUiConfig: HeroUIPluginConfig = {
  prefix: "heroui",
  addCommonColors: false,
  defaultTheme: "light",
  defaultExtendTheme: "light",
  layout: {},
  themes: {
    light: {
      colors: {
        background: "#ecf0f1",
        foreground: "#22333b"
      },
    },
    dark: {
      colors: {
        background: "#22333b",
        foreground: "#ecf0f1"
      },
    },
  },
}

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },          
    },
  },
  darkMode: "class",
  plugins: [heroui(heroUiConfig)],
};
export default config;
