module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Exact colors from about.html
        'primary-glow': '#00ffcc',
        'secondary-glow': '#7b3ff2',
        'danger-glow': '#ff3366',
        'warning-glow': '#ffaa00',
        'success-glow': '#00ff88',
        'info-glow': '#00bcd4',
        'bg-dark': '#0a0a0f',
        'bg-card': 'rgba(20, 20, 30, 0.6)',
        'border-glow': 'rgba(0, 255, 204, 0.3)',
        'text-primary': '#ffffff',
        'text-secondary': '#a8a8b3',
        'glass-bg': 'rgba(255, 255, 255, 0.03)',
        'glass-border': 'rgba(255, 255, 255, 0.08)',
        
        // Legacy colors for backward compatibility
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
        
        // New gradients from about.html
        'glow-gradient': 'linear-gradient(90deg, #00ffcc, #7b3ff2, #ff3366)',
        'primary-glow-gradient': 'linear-gradient(135deg, #00ffcc, #7b3ff2)',
        'glass-gradient': 'linear-gradient(180deg, rgba(20, 20, 30, 0.95) 0%, rgba(10, 10, 15, 0.95) 100%)',
        'radial-purple': 'radial-gradient(circle at 20% 50%, rgba(123, 63, 242, 0.1) 0%, transparent 50%)',
        'radial-cyan': 'radial-gradient(circle at 80% 80%, rgba(0, 255, 204, 0.05) 0%, transparent 50%)',
        'radial-red': 'radial-gradient(circle at 40% 20%, rgba(255, 51, 102, 0.05) 0%, transparent 50%)',
        'grid-pattern': 'linear-gradient(rgba(0, 255, 204, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 204, 0.03) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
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
        // New keyframes from about.html
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "neon-pulse": {
          "0%, 100%": { 
            filter: "brightness(1) drop-shadow(0 0 20px #00ffcc)",
          },
          "50%": { 
            filter: "brightness(1.2) drop-shadow(0 0 40px #00ffcc)",
          },
        },
        "data-stream": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // New animations from about.html
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "gradient-shift": "gradient-shift 20s ease infinite",
        "neon-pulse": "neon-pulse 3s ease-in-out infinite",
        "data-stream": "data-stream 8s linear infinite",
      },
      screens: {
        extmd: '940px',
        extxl: '1380px',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundSize: {
        'grid': '50px 50px',
      }
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};