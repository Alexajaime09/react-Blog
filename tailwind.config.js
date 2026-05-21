/** @type {import('tailwindcss').Config} */

export default {
  theme: {
    extend: {
      colors: {
        background: "rgba(6, 7, 8, 1)",
        surface: "rgba(17, 18, 21, 1)",
        primaryColor: "rgba(115, 129, 181, 1)",
        labelColor: "rgba(208, 216, 243, 1)",
        secondaryColor: "#7c78b1",
        authorColor: "#c4c7c7",
        captionColor: "rgba(109, 111, 117, 1)",
        redState: "rgba(206, 91, 91, 1)",
        greenState: "rgba(97, 192, 45, 0.37)",
        greenStateText: "#94ff59",
        primaryText: "#fff",
        secondaryText: "rgba(183, 185, 185, 1)",
        colorBorder: "rgba(103, 103, 103, 1)",
        topicColor: "rgba(82, 110, 210, 0.27)",
        mainContent: "#0a0a0b",
      },
      fontFamily: {
        text: ["Quicksand", "sans-serif"],
        title: ["Outfit", "sans-serif"],
      },
      fontSize: {
        tiny: "11px",
      },
    },
  },
};
