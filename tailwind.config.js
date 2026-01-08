/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'luxury-gold': '#D4AF37',
        'luxury-brown': '#3C2414',
        'luxury-cream': '#F5F5DC',
        'luxury-dark': '#2C1810',
      },
      fontFamily: {
        serif: ['Tenor Sans', 'serif'],
        sans: ['Poppins', 'sans-serif'],
        heading: ['Tenor Sans', 'serif'],
        body: ['Poppins', 'sans-serif'],
        accent: ['Alta Caption', 'serif'],
        manrope: ['Manrope', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

