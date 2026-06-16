import type { Config } from "tailwindcss";

const serif = ["var(--font-serif)", "Georgia", "serif"];
const sans = ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"];

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        gold: "#C7A252",
        "heritage-gold-deep": "#C7A252",
        // Surfaces / tiers (Heritage Preservation design system)
        surface: "#f9f9f9",
        "surface-dim": "#dadada",
        "surface-bright": "#f9f9f9",
        "surface-variant": "#e2e2e2",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f3f4",
        "surface-container": "#eeeeee",
        "surface-container-high": "#e8e8e8",
        "surface-container-highest": "#e2e2e2",
        "surface-tint": "#5f5e5e",
        background: "#f9f9f9",
        "on-background": "#1a1c1c",
        "on-surface": "#1a1c1c",
        "on-surface-variant": "#444748",
        "inverse-surface": "#2f3131",
        "inverse-on-surface": "#f0f1f1",
        outline: "#747878",
        "outline-variant": "#c4c7c7",
        "section-alt": "#F7F7F7",
        "border-subtle": "#E6E6E6",
        // Primary / tertiary (dark anchors)
        primary: "#000000",
        "on-primary": "#ffffff",
        "primary-container": "#1c1b1b",
        "on-primary-container": "#858383",
        "inverse-primary": "#c8c6c5",
        tertiary: "#000000",
        "on-tertiary": "#ffffff",
        "tertiary-container": "#1b1c1c",
        "on-tertiary-container": "#848483",
        // Secondary
        secondary: "#775a0e",
        "on-secondary": "#ffffff",
        "secondary-container": "#fed57f",
        "on-secondary-container": "#785a0f",
        // Error
        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",
        "error-accent": "#E21D41",
      },
      fontFamily: {
        sans,
        serif,
        "headline-xl": serif,
        "headline-lg": serif,
        "headline-md": serif,
        "display-lg": serif,
        "display-lg-mobile": serif,
        "body-lg": sans,
        "body-md": sans,
        "label-caps": sans,
        "nav-link": sans,
      },
      fontSize: {
        "display-lg": [
          "64px",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "display-lg-mobile": ["40px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-xl": ["48px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-lg": ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-caps": [
          "12px",
          { lineHeight: "1.2", letterSpacing: "0.1em", fontWeight: "600" },
        ],
        "nav-link": [
          "14px",
          { lineHeight: "1.0", letterSpacing: "0.02em", fontWeight: "500" },
        ],
      },
      spacing: {
        "stack-xl": "120px",
        "stack-lg": "80px",
        "stack-md": "40px",
        "margin-desktop": "80px",
        "margin-tablet": "40px",
        "margin-mobile": "20px",
        gutter: "24px",
        "container-max": "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
