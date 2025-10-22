import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Ilwon Design System Colors
        'ilwon-white': '#FFFFFF',
        'ilwon-black': '#000000',
        'ilwon-gray': {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#EEEEEE',
          300: '#E0E0E0',
          400: '#BDBDBD',
          500: '#9E9E9E',
          600: '#757575',
          700: '#616161',
          800: '#424242',
          900: '#212121',
        },
        'ilwon-state': {
          success: '#007A33',
          warning: '#E07A1E',
          error: '#D32F2F',
        },
      },
      spacing: {
        'ilwon-xs': '4px',
        'ilwon-sm': '8px',
        'ilwon-md': '16px',
        'ilwon-lg': '24px',
        'ilwon-xl': '32px',
        'ilwon-2xl': '40px',
        'ilwon-3xl': '64px',
      },
      borderRadius: {
        'ilwon': '12px',
        'ilwon-card': '12px',
        'ilwon-modal': '16px',
        'ilwon-pill': '48px',
      },
      fontSize: {
        'ilwon-100': '12px',
        'ilwon-200': '14px',
        'ilwon-300': '16px',
        'ilwon-400': '20px',
        'ilwon-500': '24px',
        'ilwon-600': '32px',
        'ilwon-700': '40px',
        'ilwon-800': '56px',
      },
    },
  },
  plugins: [],
}
export default config
