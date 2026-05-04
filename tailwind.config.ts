import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F8F1E4",
        bordeaux: "#7A1F1F",
        terracotta: "#B5563A",
        olive: "#5C6B3A",
        gold: "#C8A24A",
        ink: "#1F1A14",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        script: ['"Dancing Script"', "cursive"],
      },
      backgroundImage: {
        "moldovan-pattern":
          "radial-gradient(circle at 20% 20%, rgba(200,162,74,0.08) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(122,31,31,0.08) 0, transparent 40%)",
      },
    },
  },
  plugins: [],
};

export default config;
