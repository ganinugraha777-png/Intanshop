import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#080B12',
        secondary: '#111827',
        surface: '#182131',
        gold: '#D8B879',
        ivory: '#F5F1E8',
        muted: '#A4ACBA',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
