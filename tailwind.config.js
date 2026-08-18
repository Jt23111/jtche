/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050608",
        "midnight-navy": "#07111F",
        "deep-navy": "#0B1728",
        "navy-card": "#0A1424",
        "champagne-gold": "#C9A45C",
        "bright-gold": "#E4C77A",
        "dark-gold": "#96773B",
        "soft-ivory": "#F4F0E8",
        "muted-silver": "#A5ACB5",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E4C77A 0%, #C9A45C 50%, #96773B 100%)',
        'dark-radial': 'radial-gradient(circle at 50% 0%, #07111F 0%, #050608 100%)',
        'gold-glow': 'radial-gradient(circle at 50% 50%, rgba(201, 164, 92, 0.15) 0%, rgba(5, 6, 8, 0) 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gold-sweep': 'goldSweep 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        goldSweep: {
          '0%, 100%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
};
