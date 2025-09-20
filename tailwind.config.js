/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 70% 53%)',
        accent: 'hsl(325 70% 53%)',
        bg: 'hsl(210 21% 15%)',
        surface: 'hsl(210 21% 19%)',
        'text-primary': 'hsl(210 10% 95%)',
        'text-secondary': 'hsl(210 10% 75%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['text-5xl', { lineHeight: '1.1', fontWeight: 'bold' }],
        heading: ['text-2xl', { lineHeight: '1.2', fontWeight: 'semibold' }],
        body: ['text-base', { lineHeight: '1.5', fontWeight: 'normal' }],
        caption: ['text-sm', { lineHeight: '1.4', fontWeight: 'light' }],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
      },
      spacing: {
        sm: '8px',
        md: '16px',
        lg: '24px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

