/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        devops: {
          dark: "#0f172a",      // slate-900
          panel: "#1e293b",     // slate-800
          border: "#334155",    // slate-700
          accent: "#22d3ee",    // cyan-400
          accentHover: "#06b6d4", // cyan-500
          success: "#10b981",   // emerald-500
          danger: "#ef4444",    // red-500
          warning: "#f59e0b",   // amber-500
          muted: "#64748b",     // slate-500
        },
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}
