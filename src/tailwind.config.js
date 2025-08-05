/** @type {import('tailwindcss').Config} */
module.exports = {
  // تمكين الوضع الداكن عبر إضافة class="dark" إلى <html>
  darkMode: 'class',

  // جميع الملفات التي قد تحتوي على أصناف Tailwind
  content: ['./src/**/*.{js,jsx,ts,tsx}'],

  theme: {
    extend: {
      /* 🎨 ألوان الهوية */
      colors: {
        navy:   '#0c1b31',
        indigo: '#4f46e5',
        cyan:   '#38bdf8',
        neon:   '#3cffc3',
        lava:   '#ff6b4d',
      },

      /* 🔆 ظلّ نيون عام */
      boxShadow: {
        neon: '0 0 16px #3cffc3',
      },

      /* 🎞️ Keyframes لتحريك التدرّج الخلفي */
      keyframes: {
        gradientShift: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
      },

      /* ▶️ تعريف الـ animation كـ utility: animate-gradient */
      animation: {
        gradient: 'gradientShift 25s ease-in-out infinite',
      },
    },
  },

  /* 🧩 الإضافات (فعّلها إن كنت تحتاجها) */
  plugins: [
    // require('tailwindcss-animate'),
  ],
};

