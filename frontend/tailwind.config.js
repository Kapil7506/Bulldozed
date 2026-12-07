// frontend/tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        orange: "#efff00",
        blue: "#0087ce",
        "orange-dark": "#d4df00",
        cream: "#fffbee",
        brand: {
          black: "#111111",       // From deck
          offwhite: "#fffbee",    // From deck
          yellow: "#ffff00",      // Neon Energy Yellow
          green: "#00ff88",       // Bullue Green
          blue: "#0088ff",        // Bullue Blue
        },
      },
      fontFamily: {
        // The deck mentions "RL Folklór" and "DM Sans"
        sans: ["DM Sans", "sans-serif"], 
        display: ["RL Folklór", "sans-serif"],
        neon: ["'Tilt Neon'", "sans-serif"], // Requires custom font import
      },
      boxShadow: {
        // Brutalist hard shadow effect
        brutal: "4px 4px 0px 0px #111111",
        "brutal-yellow": "4px 4px 0px 0px #ffff00",
        "brutal-green": "4px 4px 0px 0px #00ff88",
      },
    },
  },
  plugins: [],
};