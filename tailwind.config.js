/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: { link: "#2997ff" },
      maxWidth: { page: "1120px" },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        rise: {
          from: { opacity: "0", transform: "translateY(28px)", filter: "blur(10px)" },
          to: { opacity: "1", transform: "none", filter: "blur(0)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        rise: "rise 1s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};
