import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#fdfaf4",
          100: "#f6ecd6",
          200: "#ead9a8",
          300: "#d9bf74",
        },
        emerald: {
          950: "#04261c",
        },
        naija: {
          green: "#008751",
          dark: "#003d24",
          gold: "#c69749",
          cream: "#f7f3ea",
        },
      },
      fontFamily: {
        display: ['"Fraunces"', "ui-serif", "Georgia", "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui"],
      },
      backgroundImage: {
        "hero-geo":
          "radial-gradient(1200px 600px at 80% -10%, rgba(198,151,73,0.25), transparent 60%), radial-gradient(800px 500px at -10% 110%, rgba(0,135,81,0.35), transparent 60%)",
      },
    },
  },
  plugins: [],
};
export default config;
