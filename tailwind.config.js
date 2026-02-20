/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        black: '#000000',
        'gray-950': '#0a0a0a',
        'gray-900': '#121212',
        'gray-800': '#1a1a1a',
        'gray-700': '#2a2a2a',
        'gray-600': '#3a3a3a',
        'gray-500': '#5a5a5a',
        'gray-400': '#7a7a7a',
        'gray-300': '#9a9a9a',
        'gray-200': '#bcbcbc',
        'gray-100': '#e0e0e0',
        white: '#ffffff',
      },
      fontFamily: {
        heading: ['Poppins', 'Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontWeight: {
        normal: '400',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-inset': 'inset 0 0 20px rgba(255, 255, 255, 0.05)',
        'brutal': '8px 8px 0px 0px rgba(255, 255, 255, 0.1)',
        'glow-white': '0 0 30px rgba(255, 255, 255, 0.2), 0 0 60px rgba(255, 255, 255, 0.1)',
        'inner-glow': 'inset 0 0 30px rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        'float': 'float 10s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'border-flow': 'borderFlow 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(40px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(10, 186, 181, 0.5), 0 0 40px rgba(86, 223, 207, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(10, 186, 181, 0.8), 0 0 60px rgba(86, 223, 207, 0.5)' },
        },
        borderFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(34, 211, 238, 0.3)',
        'card': '0 8px 32px rgba(15, 23, 42, 0.2)',
        'card-hover': '0 16px 48px rgba(15, 23, 42, 0.4)',
      },
    },
  },
  plugins: [],
}
