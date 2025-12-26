/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0D0D0D', // Negro
        secondary: '#005F73', // Azul oscuro
        accent: '#0A9396', // Azul claro
        light: '#E0FBFC', // Un tono muy claro de azul/casi blanco
      },
    },
  },
  plugins: [],
}
