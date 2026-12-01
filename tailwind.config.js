/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: { colors: { ink: '#09090b', panel: '#121216', crimson: '#dc2626', signal: '#facc15' }, fontFamily: { display: ['Barlow Condensed', 'sans-serif'], body: ['DM Sans', 'sans-serif'] } } },
  plugins: [],
}
