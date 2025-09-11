module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        peach: "#FFCDA2",
        offwhite: {
          DEFAULT: "#F2F0EF", // main color
          light: "#F5F5F5",   // lighter shade
          lighter: "#FFFFFF", // even lighter
          dark: "#E0E0E0",    // darker shade
        },
        earth: {
          DEFAULT: "#7E6551", // main color
          light: "#A78C74",   // lighter shade
          lighter: "#C9B3A2", // even lighter
          dark: "#5A4636",    // darker shade
        },
        greyy: {
          DEFAULT: "#3c3c3c", // main color
          light: "#616161",   // lighter shade
          lighter: "#787878", // even lighter
          lightest: "#b4b4b4",    // darker shade
        },
      },
    },
  },
  plugins: [],
};