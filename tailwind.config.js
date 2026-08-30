/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#EEF0F4",
        surface: "#FFFFFF",
        ink: "#14151A",
        muted: "#5B6270",
        line: "#DDE1E8",
        accent: "#5B4BFF",
        "accent-soft": "#EDEBFF",
        ch: {
          blog: "#0F766E",
          instagram: "#DB2777",
          gbp: "#2563EB",
          linkedin: "#0A66C2",
          whatsapp: "#16A34A",
          tiktok: "#111318",
          medium: "#3B3B3B",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,21,26,.04), 0 8px 24px -12px rgba(20,21,26,.10)",
        pop: "0 12px 40px -12px rgba(20,21,26,.28)",
      },
      borderRadius: { xl2: "1.1rem" },
    },
  },
  plugins: [],
};
