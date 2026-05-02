/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎯 REAL BASE (not blue)
        base: {
          100: "#F5F5F7",
          200: "#EFEDE6",
          300: "#F7F3E8",
        },

        // 🎯 GOLD SYSTEM (corrected)
        accent: {
          DEFAULT: "#F4C84A",
          light: "#FFD966",
          strong: "#EAB308",
        },

        // 🎯 DARK CONTRAST
        dark: {
          100: "#3A3A3A",
          200: "#2A2A2A",
          300: "#1F1F1F",
        },

        // 🎯 SURFACES
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F9FAFB",
          muted: "#F3F4F6",
          border: "#E5E7EB",
        },

        // 🎯 TEXT (fixed hierarchy)
        text: {
          primary: "#111827",
          secondary: "#374151",
          muted: "#9CA3AF",
        },
      },

      // 🎯 SHADOW = KEY DIFFERENCE
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.08)",
        card: "0 8px 25px rgba(0,0,0,0.06)",
        hover: "0 20px 40px rgba(0,0,0,0.12)",
      },

      borderRadius: {
        xl: "16px",
        "2xl": "20px",
      },

      // 🎯 GRADIENT BACKGROUND (CRITICAL)
      backgroundImage: {
        "main-gradient":
          "linear-gradient(135deg, #F5F5F7, #EFEDE6, #F3E7B3)",
      },
    },
  },
  plugins: [],
};