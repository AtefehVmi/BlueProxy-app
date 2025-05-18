import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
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
        dark: {
          200: "#1F1F1F",
          300: "#2B2B2B",
          DEFAULT: "#0B0B0B",
        },
        border: {
          "dark-200": "#353535",
          "dark-300": "#404040",
        },
        lightGrey: "#C0C0C033",
        textLightGrey: "#787878",
        grey: "#787878",
        grey2: "#F5F5F5",
        grey3: "#848484",
        grey4: "#D9D9D9",
        grey5: "#FAFAFA",
        grey6: "#505050",
        grey7: "#E3E3E3",
        grey8: "#7F7F7F",
        primary: {
          dark: "#1290FF",
        },
        deepBlue: "#10141E",
        lightBlue: "#1290FF",
        blueBorder: "#57B0FF",
        darkBlue: "#283552",
        darkBlue2: "#192133",
        darkBlue3: "#262B37",
        borderGrey: "#E2E2E2",
        borderGrey2: "#EDEDED",
        borderGrey3: "#F2F2F2",
        borderGrey4: "#E9E9E9",
        borderGrey5: "#EBEBEB",
        borderGrey6: "#AFAFAF",
        borderGreen: "#97F6C2",
        lightGreen: "#1AF47C33",
        Green: "#20ED7C",
        Green2: "#0EC560",
        Green3: "#00C057",
        red: "#F80053",
        red2: "#DE0000",
      },
      backgroundImage: {
        activeBg: "radial-gradient(circle at top, #283553 0%, #0D121B 100%)",
        darkActiveBg:
          "radial-gradient(circle at top, #1290FFEE 0%, #1290FF 100%)",
        "auth-bg": "url('/auth/auth-image.jpg')",
        "auth-bg-dark": "url('/auth/auth-dark.jpg')",
        secondary: "linear-gradient(180deg, #EDEDED 0%, #EBEBEB 100%)",
      },
      maxWidth: {
        layout: "347px",
      },
      fontSize: {
        xxs: ["10px", "12px"],
        "22": ["22px", "27px"],
      },
      boxShadow: {
        "checkbox-inset": "0px 4px 6.6px -3px rgba(144, 144, 144, 0.25) inset",
        "auth-shadow":
          "0px 11px 24px 0px #9999991A, 0px 43px 43px 0px #99999917, 0px 98px 59px 0px #9999990D, 0px 173px 69px 0px #99999903, 0px 271px 76px 0px #99999900",
        "auth-dark-shadow":
          "0px 11px 24px 0px #2626261A, 0px 43px 43px 0px #26262617, 0px 98px 59px 0px #2626260D, 0px 173px 69px 0px #26262603, 0px 271px 76px 0px #26262600",
        "input-focus":
          "0px 11px 9px -12px #C5C5C540, 0px 0px 0px 2px #1290FF4D, 0px 12px 7.2px -10px #1290FF40",
        "input-normal": "0px 11px 9px -12px #C5C5C540",
        "outlined-button":
          "0px 6px 5px -5px #B5B5B53B, 0px 1px 0px 0px #DEDEDE",
        "card-shadow": "0px 11px 9px -12px #C5C5C540",
        "card-shadow-dark": "0px 11px 9px -12px #00000040",
        "proxy-icon":
          "0px 8px 3.4px -6px #8A8A8A80, 0px 1px 0px 0px #0D121B, 0xp 1px 0px 0px #283552",
        "menu-dropdown": "0px 1px 5.6px -3px #81818140",
        filter: "0px 7px 1.5px -6px #D6D6D62B",
        "filter-dark": "0px 7px 1.5px -6px #0000002B",
        "status-shadow": "0px 2px 2px -2px #DDDDDD52",
        button:
          "0px 4px 4.4px 0px #191F2F inset, 0px 8px 13px -6px #10141E4A, 0px 1px 0px 0px #05070A",
        "dark-button": "0px 8px 13px -6px #10141E4A,0px 1px 0px 0px #ffffff",
        "info-button": "0px 6px 5px -5px #B5B5B53B, 0px 1px 0px 0px #fff",
        "toggleBox-shadow": "0px 4px 9px 0px #57B0FF40",
        error:
          "0px 11px 9px -12px #05050540, 0px 0px 0px 2px #F8005342, 0px 12px 7.2px -10px #F8005330",
      },
      backdropBlur: {
        "20": "20px",
      },
      borderRadius: {
        "10": "10px",
      },
      margin: { 60: "60px", 75: "75px" },
      gridTemplateColumns: {
        "24": "repeat(24, minmax(0, 1fr))",
      },
      gridColumn: {
        "span-16": "span 16 / span 16",
        "span-17": "span 17 / span 17",
      },
      screens: { 1900: "1900px", 1420: "1420px", 1700: "1700px" },
    },
  },

  plugins: [],
} satisfies Config;
