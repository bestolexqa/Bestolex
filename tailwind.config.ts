import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        // ألوان الهوية المعتمدة (دليل الهوية، الإصدار 1.0)
        primary: '#E99E05',   // Construction Gold
        secondary: '#191919', // Charcoal Black
        ink: '#191919',
        slate: '#6F7070',     // Slate Gray
        line: '#E1E3E3',      // حدود البطاقات والجداول
        surface: '#F4F5F5',   // أرضية فصل الأقسام
      },
      // The AR*/LA* families are system fonts resized to the width of Tajawal/Changa
      // (assets/css/fonts.css), shown only until the web fonts arrive.
      fontFamily: {
        sans: ['Tajawal', 'Tajawal AR1', 'Tajawal AR2', 'Tajawal AR3', 'Tajawal LA1', 'Tajawal LA2', 'Tajawal LA3', 'sans-serif'],
        display: ['Changa', 'Changa AR1', 'Changa AR2', 'Changa AR3', 'Changa LA1', 'Changa LA2', 'Changa LA3', 'Tajawal', 'sans-serif'],
      }
    },
  },
  plugins: [],
} satisfies Config
