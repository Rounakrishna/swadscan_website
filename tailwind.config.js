/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        swadscan: {
          orange: "#FF5900",
          "orange-hover": "#FF6D1A",
          "orange-glow": "rgba(255, 89, 0, 0.35)",
          dark: "#0A0A0B",
          "dark-card": "#131316",
          "dark-border": "#222228",
          cream: "#FAF6EE",
          "cream-card": "#F4EFE3",
          "cream-border": "#E5DDD0",
          "cream-text": "#1A1714",
          "cream-subtext": "#6E6961",
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 35px -5px rgba(255, 89, 0, 0.45)',
        'glow-subtle': '0 0 25px -5px rgba(255, 120, 40, 0.25)',
        'card-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'card-cream': '0 15px 35px -10px rgba(80, 60, 40, 0.08)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'radar': 'radar 2.5s cubic-bezier(0, 0.2, 0.8, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        radar: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
}
