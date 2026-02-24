import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", "[data-theme=\"dark\"]"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [ "var(--font-plus-jakarta)", "Sarabun", "system-ui", "sans-serif" ],
        heading: [ "var(--font-plus-jakarta)", "Sarabun", "system-ui", "sans-serif" ],
      },
      fontSize: {
        "mkt-display": [ "var(--text-display)", { lineHeight: "1.1" } ],
        "mkt-h1": [ "var(--text-h1)", { lineHeight: "1.25" } ],
        "mkt-h2": [ "var(--text-h2)", { lineHeight: "1.3" } ],
        "mkt-h3": [ "var(--text-h3)", { lineHeight: "1.4" } ],
        "mkt-body": [ "var(--text-body)", { lineHeight: "1.6" } ],
        "mkt-body-lg": [ "var(--text-body-lg)", { lineHeight: "1.6" } ],
        "mkt-caption": [ "var(--text-caption)", { lineHeight: "1.5" } ],
      },
      fontWeight: {
        "mkt-heading": "700",
        "mkt-sub": "600",
        "mkt-body": "500",
      },
      colors: {
        background: "var(--color-bg-main)",
        foreground: "var(--color-text-primary)",
        card: "var(--color-bg-elevated)",
        "card-foreground": "var(--color-text-primary)",
        muted: "var(--color-bg-subtle)",
        "muted-foreground": "var(--color-text-secondary)",
        border: "var(--color-border)",
        accent: "var(--color-accent)",
        "accent-foreground": "white",
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        destructive: "var(--color-error)",
        "mkt-light": "var(--color-mkt-light)",
        "mkt-light-alt": "var(--color-mkt-light-alt)",
        "mkt-dark": "var(--color-mkt-dark)",
        "mkt-dark-soft": "var(--color-mkt-dark-soft)",
        "mkt-heading": "var(--color-mkt-heading)",
        "mkt-body": "var(--color-mkt-body)",
        "mkt-caption": "var(--color-mkt-caption)",
        "mkt-border": "var(--color-mkt-border)",
        "mkt-border-strong": "var(--color-mkt-border-strong)",
        "mkt-on-dark": "var(--color-mkt-on-dark)",
        "mkt-on-dark-muted": "var(--color-mkt-on-dark-muted)",
        "mkt-cta-bright": "var(--color-mkt-cta-bright)",
        "mkt-accent-on-dark": "var(--color-mkt-accent-on-dark)",
      },
      borderRadius: {
        sm: "var(--radius-sm, 0.375rem)",
        md: "var(--radius-md, 0.5rem)",
        lg: "var(--radius-lg, 0.75rem)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
      },
      transitionDuration: {
        fast: "var(--duration-fast, 150ms)",
        normal: "var(--duration-normal, 250ms)",
        slow: "var(--duration-slow, 350ms)",
      },
      transitionTimingFunction: {
        default: "var(--easing-default)",
        out: "var(--easing-out)",
      },
    },
  },
  plugins: [],
};

export default config;
