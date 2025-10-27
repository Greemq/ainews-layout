module.exports = {
  content: ["./index.html", "./src/**/*.{scss,html}"],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "1200px",
    },
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "480px",
        md: "768px",
        lg: "1200px",
        // xl: "1400px",
      },
    },
    extend: {
      colors: {
        "base-40": "#D4D4D4",
        "base-60": "#8C8C8C",
        "base-80": "#525252",
        "base-100": "#272727",
        "brown-100": "#DBD6C3",
      },
    },
  },
  plugins: [],
};
