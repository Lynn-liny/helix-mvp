import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18201c",
        moss: "#42594a",
        clay: "#b86f4b",
        mist: "#edf3f1",
        line: "#dbe4df",
        fern: "#2f6f54"
      },
      boxShadow: {
        panel: "0 16px 50px rgba(24, 32, 28, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
