import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        dmsans: ["var(--font-instrumentsans)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        grey: "#787878",
        lightGrey: "#C0C0C033",
      },
      backgroundImage: {
        activeBg: "radial-gradient(circle at top, #283553 0%, #0D121B 100%)",
      },
    },
  },

  plugins: [],
} satisfies Config;
