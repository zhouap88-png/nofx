/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // NOFX AI Cyberpunk Design System
        'nofx-primary': '#A855F7',
        'nofx-pink': '#EC489A',
        'nofx-blue': '#3B82F6',
        'nofx-gold': {
          DEFAULT: '#F0B90B',
          dim: 'rgba(240, 185, 11, 0.1)',
          glow: 'rgba(240, 185, 11, 0.5)',
          highlight: '#FFD700',
        },
        'nofx-bg': {
          DEFAULT: '#0A0C1A',
          deeper: '#03050C',
          lighter: '#12162B',
        },
        'nofx-accent': '#A855F7',
        'nofx-text': {
          DEFAULT: '#F0F3FC',
          main: '#F0F3FC',
          muted: '#A0B3E0',
          tertiary: '#6B7DB3',
        },
        'nofx-success': '#10B981',
        'nofx-danger': '#F7685B',
        'nofx-glass': 'rgba(18, 22, 40, 0.7)',
        'nofx-border': 'rgba(114, 137, 218, 0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '28px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'scanlines': "url(\"data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0H4V2H0V0Z' fill='rgba(0,0,0,0.4)'/%3E%3C/svg%3E\")",
        'grid-pattern': "linear-gradient(to right, rgba(168, 85, 247, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.1) 1px, transparent 1px)",
        'neon-gradient': 'linear-gradient(135deg, #A855F7 0%, #EC489A 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 8s linear infinite',
        'scan-fast': 'scan 2s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'neon': '0 0 5px #A855F7, 0 0 20px rgba(168, 85, 247, 0.3)',
        'neon-pink': '0 0 5px #EC489A, 0 0 20px rgba(236, 72, 153, 0.3)',
        'neon-blue': '0 0 5px #3B82F6, 0 0 20px rgba(59, 130, 246, 0.3)',
        'glass': '0 8px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.02)',
      },
    },
  },
  plugins: [],
}
