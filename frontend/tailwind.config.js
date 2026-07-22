/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1120",
        surface: "#121A2E",
        surface2: "#1A2540",
        text: "#E8ECF4",
        muted: "#8B96AC",
        accent: "#22D3B8",
        accent2: "#F5A623",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 50% 0%, rgba(34,211,184,0.12), transparent 60%)",
      },
    },
  },
  plugins: [],
};
