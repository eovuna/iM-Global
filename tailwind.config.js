/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gray1: "#f1f1f1",
        gray2: "#e2e2e2",
        gray3: "#d9d9d9",
        gray4: "#bdbdbd",
        gray5: "#999b9f",
        gray6: "#838383",
        gray7: "#747474",
        green1: "#dff7f3",
        green2: "#00c4a6",
        green3: "#00a08a",
        "exchange-up": "#b91f1f",
        "exchange-down": "#1f4eb9",
      },
    },
  },
  plugins: [],
}
