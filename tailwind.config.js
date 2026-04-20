/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
          "surface-variant": "#e4e2de",
          "surface-container-lowest": "#ffffff",
          "on-secondary-container": "#795d4e",
          "surface-tint": "#7c5800",
          "surface-container-high": "#eae8e4",
          "surface-container": "#efeeea",
          "outline": "#847562",
          "surface-container-highest": "#e4e2de",
          "background": "#fbf9f5",
          "secondary-container": "#fed8c5",
          "secondary": "#74584a",
          "surface-container-low": "#f5f3ef",
          "primary-fixed": "#ffdea7",
          "on-background": "#1b1c1a",
          "tertiary-fixed": "#faddcd",
          "surface-bright": "#fbf9f5",
          "on-tertiary-container": "#453328",
          "inverse-on-surface": "#f2f0ed",
          "error": "#ba1a1a",
          "on-tertiary": "#ffffff",
          "surface": "#fbf9f5",
          "secondary-fixed": "#ffdbca",
          "on-primary-fixed-variant": "#5e4200",
          "on-secondary": "#ffffff",
          "on-primary": "#ffffff",
          "inverse-surface": "#30312e",
          "tertiary": "#6f5a4d",
          "on-tertiary-fixed": "#27180e",
          "on-primary-container": "#493300",
          "inverse-primary": "#f5be50",
          "outline-variant": "#d7c4ae",
          "tertiary-fixed-dim": "#ddc1b1",
          "primary-container": "#ca972d",
          "secondary-fixed-dim": "#e3bfad",
          "tertiary-container": "#b59b8c",
          "on-surface": "#1b1c1a",
          "error-container": "#ffdad6",
          "on-primary-fixed": "#271900",
          "on-error-container": "#93000a",
          "primary": "#7c5800",
          "on-error": "#ffffff",
          "primary-fixed-dim": "#f5be50",
          "surface-dim": "#dbdad6",
          "on-secondary-fixed": "#2a170c",
          "on-secondary-fixed-variant": "#5a4134",
          "on-tertiary-fixed-variant": "#564337",
          "on-surface-variant": "#524534"
      },
      "borderRadius": {
          "DEFAULT": "0.25rem",
          "lg": "1rem",
          "xl": "1.5rem",
          "full": "9999px"
      },
      "spacing": {
          "lg": "1rem",
          "xl": "1.5rem"
      },
      "fontFamily": {
          "headline": ["Plus Jakarta Sans", "sans-serif"],
          "body": ["Manrope", "sans-serif"],
          "label": ["Manrope", "sans-serif"]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
