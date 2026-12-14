/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.html",
    "./static/**/*.js",
    "./*.html",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          900: "#1e3a8a",
        },
        ink: {
          500: "#64748b",
          700: "#334155",
          900: "#0f172a",
        },
        surface: {
          DEFAULT: "#ffffff",
          soft: "#f8fafc",
          muted: "#f1f5f9",
        },
        success: {
          50: "#ecfdf5",
          500: "#10b981",
          700: "#047857",
        },
        warning: {
          50: "#fffbeb",
          500: "#f59e0b",
          700: "#b45309",
        },
        danger: {
          50: "#fef2f2",
          500: "#ef4444",
          700: "#b91c1c",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px rgba(15, 23, 42, 0.06)",
        elevated: "0 16px 40px rgba(15, 23, 42, 0.10)",
      },
      borderRadius: {
        "2xl": "1rem",
      },
      maxWidth: {
        dashboard: "1440px",
      },
    },
  },
  plugins: [],
};
