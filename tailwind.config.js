/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Monsoon & Moonlight cinematic palette
        abyss: '#080C15',
        slateNight: '#0D1320',
        monsoon: '#161F31',
        storm: '#1F2A3F',
        tungsten: '#D6A972',
        brassMuted: '#B98A54',
        moonSilver: '#E8ECF4',
        jasmine: '#F2EDE4',
        parchment: '#E4DAC9',
        ink: '#1E2430',
        mist: '#8797AC',
        duskRose: '#C6B2C8',
        // Retained aliases so no stray class breaks
        midnight: '#0D1320',
        moonlight: '#E8ECF4',
        mutedGold: '#D6A972',
        lavender: '#C6B2C8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        handwriting: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'lamp-warm':
          '0 0 80px rgba(214, 169, 114, 0.16), 0 0 180px rgba(185, 138, 84, 0.08)',
        'paper-sheet':
          '0 32px 85px rgba(4, 7, 14, 0.72), 0 2px 12px rgba(4, 7, 14, 0.45), inset 0 0 60px rgba(139, 110, 74, 0.14)',
        'film-frame':
          '0 22px 60px rgba(4, 7, 14, 0.62), inset 0 0 0 1px rgba(232, 236, 244, 0.08)',
      },
    },
  },
  plugins: [],
};
