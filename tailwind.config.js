/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                dark: {
                    900: '#0D0D0D',
                    800: '#121826',
                    700: '#1A2235'
                },
                brand: {
                    orange: '#FF6B00',
                    orangeSubtle: '#FF8C42',
                    blue: '#4D9FFF'
                },
                text: {
                    main: '#EAEAEA',
                    muted: '#8A94A6'
                }
            },
            fontFamily: {
                heading: ['Poppins', 'sans-serif'],
                body: ['Inter', 'sans-serif']
            },
            animation: {
                'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { opacity: '1', boxShadow: '0 0 15px rgba(255, 107, 0, 0.5)' },
                    '50%': { opacity: '.7', boxShadow: '0 0 5px rgba(255, 107, 0, 0.2)' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(40px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        },
    },
    plugins: [],
}
