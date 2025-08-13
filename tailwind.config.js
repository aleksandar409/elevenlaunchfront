module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-purple': '#100425',
        'light-purple': '#5c3f77',
        'accent-blue': '#35c9ee',
        'text-white': '#fcfbfb',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          500: '#00FFA3',
          600: '#00e692',
          700: '#00cc82',
          900: '#004d33',
        },
        secondary: {
          500: '#0099CC',
          600: '#0088bb',
        },
        accent: {
          500: '#8B5CF6',
        },
        dark: {
          100: '#2D1B69',
          200: '#1A1B3A',
          300: '#0F0F23',
        },
        warning: {
          500: '#FFC107',
          600: '#ffb700',
        },
        error: {
          500: '#FF6363',
        }
      },
      backgroundImage: {
        'main-gradient': 'linear-gradient(135deg, #0F0F23 0%, #1A1B3A 50%, #2D1B69 100%)',
        'primary-gradient': 'linear-gradient(45deg, #00FFA3, #0099CC)',
        'accent-gradient': 'linear-gradient(45deg, #0099CC, #8B5CF6)',
        'warning-gradient': 'linear-gradient(45deg, #FFC107, #FF6347)',
        'conic-gradient': 'conic-gradient(from 180deg, #00FFA3, #0099CC, #8B5CF6, #00FFA3)',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        'inter': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        pepsi: ['Pepsi', 'sans-serif'],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      screens: {
        extmd: '940px',
        extxl: '1380px',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};