/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'canvas': '#F8FAFF',
        'slate-900': '#0F172A',
        'slate-800': '#1E293B',
        'slate-700': '#334155',
        'slate-600': '#475569',
        'slate-500': '#64748B',
        'slate-400': '#94A3B8',
        'slate-300': '#CBD5E1',
        'slate-200': '#E2E8F0',
        'slate-100': '#F1F5F9',
        'slate-50': '#F8FAFC',
        purple: {
          600: '#7C3AED', // Primary purple
          500: '#8B5CF6',
          100: '#F5F3FF',
          50: '#FAF5FF',
        },
        indigo: {
          600: '#4F46E5', // Primary indigo
        },
        sky: {
          500: '#0EA5E9',
          400: '#38BDF8',
          100: '#E0F2FE',
        },
        emerald: {
          500: '#10B981',
          600: '#059669',
          100: '#D1FAE5',
        },
        amber: {
          500: '#F59E0B',
          600: '#D97706',
          100: '#FEF3C7',
        },
        coral: {
          500: '#EF4444',
          600: '#DC2626',
          100: '#FEE2E2',
        },
        pink: {
          500: '#EC4899',
          600: '#DB2777',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
        pill: '20px',
        input: '10px',
      },
      boxShadow: {
        premium: '0 4px 20px rgba(124,58,237,0.08)',
        button: '0 4px 14px rgba(124,58,237,0.35)',
        danger: '0 4px 14px rgba(239,68,68,0.3)',
      },
    },
  },
  plugins: [],
}
