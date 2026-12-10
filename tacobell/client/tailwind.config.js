/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF5EE',       // Fondo principal
        surface: '#FFFFFF',     // Tarjetas / Modales
        brand: {
          purple: '#4E1A6B',    // Primario (Logo, Hero, Badges)
          orange: '#E08A2E',    // CTA Principal, Botón +
        },
        support: {
          lavender: '#EFE7F6',  // Banners promocionales
          peach: '#FBEAD6',     // Resaltado de categoría
        },
        text: {
          primary: '#1E1B18',   // Carbón oscuro
          secondary: '#6E655F', // Gris cálido (ingredientes)
        },
        status: {
          success: '#2E7D32',
          error: '#C62828',
          soldout: '#9E9E9E',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        'card': '16px',
        'banner': '20px',
        'pill': '9999px',
      },
      boxShadow: {
        'soft': '0 4px 16px rgba(30, 27, 24, 0.06)',
      }
    },
  },
  plugins: [],
}