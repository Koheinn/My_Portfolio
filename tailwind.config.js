/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F3F4F6',
        paper: '#FFFFFF',
        ink: '#14161C',
        muted: '#5C6575',
        line: '#D8DCE3',
        teal: '#0F766E',
        'teal-soft': '#14B8A6',
        mist: '#E8EEF2',
        night: '#0B1220',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Instrument Serif', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px -28px rgba(20, 22, 28, 0.35)',
        lift: '0 12px 32px -16px rgba(15, 118, 110, 0.25)',
      },
      backgroundImage: {
        'page-glow':
          'radial-gradient(ellipse 70% 50% at 10% -10%, rgba(20,184,166,0.18), transparent 55%), radial-gradient(ellipse 55% 45% at 95% 5%, rgba(11,18,32,0.08), transparent 50%)',
        'section-fade':
          'linear-gradient(180deg, rgba(243,244,246,0) 0%, rgba(232,238,242,0.7) 100%)',
      },
    },
  },
  plugins: [],
}
