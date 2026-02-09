/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        'auto': 'repeat(auto-fit, minmax(200px, 1fr))'
      },
      spacing: {
        'section-height': '500px',
      },
      fontSize: {
        'default': ['15px', '21px'],
        'course-deatails-heading-small': ['26px', '36px'],
        'course-deatails-heading-large': ['36px', '44px'],
        'home-heading-small': ['28px', '34px'],
        'home-heading-large': ['48px', '56px'],
      },
      backgroundImage: {
        'grid-pattern': "radial-gradient(circle, #000 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-xs': '10px 10px',
      },
      colors: {
        'brand-black': '#1D1616',
        'brand-red-dark': '#8E1616',
        'brand-red-light': '#D84040',
        'brand-white': '#EEEEEE',
      },
      boxShadow: {
        'retro-flat': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        'retro-flat-hover': '12px 12px 0px 0px rgba(0, 0, 0, 1)',
        'neo-soft': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      clipPath: {
        'folder': 'polygon(0 0, 80% 0, 100% 20%, 100% 100%, 0 100%)',
      },
    },
  },
  plugins: [],
}