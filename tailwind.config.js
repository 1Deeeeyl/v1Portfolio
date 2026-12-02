/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // Only apply `hover:` styles on devices that can really hover (mouse,
  // trackpad). Stops hover states sticking after a tap on phones.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"], // Default for sans-serif text
      },
      fontWeight: {
        light: 200,
        normal: 400,
        medium: 500,
        bold: 700,
      },
      // Motion tokens. Plain `ease` is the default (hover/colour changes);
      // `ease-out-strong` is for things that move or respond to a press.
      transitionTimingFunction: {
        DEFAULT: "ease",
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
};
