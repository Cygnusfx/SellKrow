/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.js", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#121212",
        tab: "#141414",
        listBut: "#6D85FF",
        smallBut: "#2F2F2F",
        money: "#25FF6E",
        location: "#969696",
        stroke: "#535353",
        interactButton: "#1C1C1C",
        line: "#808080",
        card: "#2F2F2F",
        card2: "#202020",
        message: "#ff2075",
      },
    },
  },
  plugins: [],
};
