/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#132238',
        sand: '#f6f5ef',
        mint: '#32c6a6',
        coral: '#e26d5a',
        slate: '#4b5d73'
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Manrope', 'sans-serif']
      },
      boxShadow: {
        card: '0 18px 45px -24px rgba(19, 34, 56, 0.6)'
      },
      keyframes: {
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        riseIn: 'riseIn 400ms ease-out both'
      }
    }
  },
  plugins: []
};
