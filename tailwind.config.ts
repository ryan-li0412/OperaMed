import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        om: {
          black: "#0A0A0B",
          ink: "#17171A",
          graphite: "#2A2A2E",
          yellow: "#F5E663",
          "yellow-soft": "#FBF4B8",
          "yellow-deep": "#D4C43A",
          white: "#FFFFFF",
          cream: "#FAFAF7",
          mist: "#F2F2EE",
          "stone-400": "#A8A8A3",
          "stone-600": "#6B6B66",
          success: "#5E8B6F",
          warning: "#C49545",
          danger: "#B25047",
          info: "#5A7A8C",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["48px", { lineHeight: "52px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-lg": ["36px", { lineHeight: "40px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-md": ["28px", { lineHeight: "32px", letterSpacing: "-0.01em", fontWeight: "600" }],
        "heading-lg": ["22px", { lineHeight: "28px", fontWeight: "600" }],
        "heading-md": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "24px" }],
        body: ["15px", { lineHeight: "23px" }],
        "body-sm": ["14px", { lineHeight: "20px" }],
        caption: ["13px", { lineHeight: "18px", letterSpacing: "0.06em", fontWeight: "500" }],
        micro: ["11px", { lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "600" }],
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
      boxShadow: {
        xs: "0 1px 1px rgba(10,10,11,.04)",
        sm: "0 1px 2px rgba(10,10,11,.04), 0 2px 6px rgba(10,10,11,.04)",
        md: "0 2px 4px rgba(10,10,11,.04), 0 8px 24px rgba(10,10,11,.06)",
        lg: "0 4px 12px rgba(10,10,11,.06), 0 24px 48px rgba(10,10,11,.08)",
        accent: "0 0 0 3px rgba(245,230,99,.28)",
      },
      transitionTimingFunction: {
        snap: "cubic-bezier(.2, 0, 0, 1)",
        out: "cubic-bezier(.22, 1, .36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s cubic-bezier(.22, 1, .36, 1)",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
