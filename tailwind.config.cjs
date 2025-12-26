module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        vibe: {
          primary: "#064e3b",       // dark green
          'primary-focus': "#065f46",
          secondary: "#0ea5ff",     // blue accent
          accent: "#06b6d4",
          neutral: "#0f172a",
          'base-100': "#ffffff",
          '--rounded-box': '1rem',
        }
      },
      "dark"
    ],
    darkTheme: "dark"
  },
}
