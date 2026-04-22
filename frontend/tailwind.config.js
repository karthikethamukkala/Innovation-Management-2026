/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#0B0F19',
          secondary: '#121826',
          tertiary: '#1A2236',
          elevated: '#1E2A3D',
        },
        brand: {
          indigo: '#6366F1',
          'indigo-light': '#818CF8',
          'indigo-dark': '#4F46E5',
          purple: '#8B5CF6',
          'purple-light': '#A78BFA',
        },
        surface: {
          DEFAULT: '#121826',
          hover: '#1A2236',
          active: '#1E2A3D',
          border: '#1F2D45',
        },
        text: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#64748B',
          inverse: '#0B0F19',
        },
        status: {
          active: '#10B981',
          'active-bg': '#064E3B',
          completed: '#6366F1',
          'completed-bg': '#1E1B4B',
          paused: '#F59E0B',
          'paused-bg': '#451A03',
          danger: '#EF4444',
          'danger-bg': '#450A0A',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-brand': 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
        'gradient-card': 'linear-gradient(135deg, #121826 0%, #1A2236 100%)',
        'gradient-glow': 'radial-gradient(ellipse at center, rgba(99,102,241,0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'card': '0 0 0 1px rgba(31,45,69,0.8), 0 4px 24px rgba(0,0,0,0.3)',
        'card-hover': '0 0 0 1px rgba(99,102,241,0.3), 0 8px 40px rgba(99,102,241,0.1)',
        'glow': '0 0 30px rgba(99,102,241,0.25)',
        'glow-sm': '0 0 12px rgba(99,102,241,0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-right': 'slideRight 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}
