/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    // All color variants for dynamic themes
    // Backgrounds
    {
      pattern: /bg-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(400|500)/,
    },
    {
      pattern: /bg-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(500|800|900)\/(10|20|30)/,
    },
    // Text colors
    {
      pattern: /text-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(400|500)/,
    },
    // Border colors
    {
      pattern: /border-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(500)\/(50)?/,
    },
    // Gradients from
    {
      pattern: /from-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(400|500)/,
    },
    // Gradients via
    {
      pattern: /via-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(400|500|900)\/(20)?/,
    },
    // Gradients to
    {
      pattern: /to-(purple|green|red|blue|yellow|indigo|teal|slate|orange|rose|amber|emerald|lime|fuchsia|violet|cyan|pink|zinc)-(400|500)/,
    },
  ]
}
