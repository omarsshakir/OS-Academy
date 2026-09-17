/** @type {import('tailwindcss').Config} */

/**
 * OS Academy Tailwind configuration.
 *
 * Tailwind is used by the OS Academy shell and by TurkishPath, which was built
 * with it. AIGoPath and KurdishPath keep their own hand-written CSS (scoped by
 * PostCSS), so nothing here may collide with their class names.
 *
 * TurkishPath's palette keeps its Iznik hues — turquoise (`brand`), bole red
 * (`accent`), antique `brass` and `cobalt` — for its own identity. The neutral
 * `ink` spine now runs from AIGoPath's cool paper to its midnight navy, and
 * headings use the academy's type (Inter), so Turkish pages sit inside the same
 * design language as the rest of OS Academy. Turkish vocabulary keeps its
 * editorial serif through `font-tr`.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  corePlugins: {
    // AIGoPath's stylesheet defines its own `.container`. Tailwind's would add
    // breakpoint max-widths to every Programming page, so it stays off.
    container: false,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
        tr: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        arabic: ['Noto Naskh Arabic', 'Vazirmatn', 'Segoe UI', 'Tahoma', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },

      colors: {
        /* Interactive. Iznik turquoise. */
        brand: {
          50: '#eef7f6', 100: '#d5ecea', 200: '#a9d8d5', 300: '#74bcb9',
          400: '#469c9a', 500: '#2b7f7f', 600: '#1f6768', 700: '#1c5354',
          800: '#1b4445', 900: '#193a3b', 950: '#0a2223',
        },
        /* Important, rationed. Iznik bole red. */
        accent: {
          50: '#fdf4f2', 100: '#fbe5e0', 200: '#f6cbc2', 300: '#eda698',
          400: '#e07a66', 500: '#d1543e', 600: '#b93b28', 700: '#9a2e20',
          800: '#7f281d', 900: '#6a251c', 950: '#39100b',
        },
        /* Premium edges and earned progress. Antique brass. */
        brass: {
          50: '#fbf8ef', 100: '#f6eed8', 200: '#ecdcae', 300: '#dfc37e',
          400: '#d0a857', 500: '#c08f3f', 600: '#a67334', 700: '#87582d',
          800: '#70472a', 900: '#5e3c26', 950: '#361f12',
        },
        /* Cobalt — level identity and cool depth. */
        cobalt: {
          50: '#eff4fd', 100: '#dbe6fb', 200: '#bfd3f8', 300: '#93b6f2',
          400: '#6091e9', 500: '#3d6fdd', 600: '#2c53cb', 700: '#2642a5',
          800: '#243a83', 900: '#233468', 950: '#182140',
        },
        /* The spine: AIGoPath's cool paper at the top, its midnight navy at the bottom. */
        ink: {
          50: '#f7f9fc', 100: '#eef2f8', 200: '#e2e8f0', 300: '#c5d0e0',
          400: '#94a3b8', 500: '#6d7f9c', 600: '#4f6180', 700: '#2c3d59',
          800: '#1a2a42', 900: '#0f1b2e', 950: '#07111f',
        },
      },

      borderRadius: {
        xl: '0.75rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },

      boxShadow: {
        card: '0 1px 2px rgba(2, 9, 20, 0.06), 0 6px 18px -8px rgba(2, 9, 20, 0.22)',
        lift: '0 16px 36px -12px rgba(2, 9, 20, 0.34)',
        ring: '0 0 0 4px rgba(43, 127, 127, 0.15)',
        inset: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
      },

      letterSpacing: {
        tightest: '-0.035em',
      },

      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'none' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        pop: { '0%': { transform: 'scale(.94)' }, '60%': { transform: 'scale(1.03)' }, '100%': { transform: 'scale(1)' } },
        'pulse-ring': { '0%': { boxShadow: '0 0 0 0 rgba(43,127,127,.4)' }, '100%': { boxShadow: '0 0 0 12px rgba(43,127,127,0)' } },
        shake: { '10%,90%': { transform: 'translateX(-1px)' }, '20%,80%': { transform: 'translateX(2px)' }, '30%,50%,70%': { transform: 'translateX(-4px)' }, '40%,60%': { transform: 'translateX(4px)' } },
        bar: { '0%': { width: '0%' } },
        'wave-1': { '0%,100%': { transform: 'scaleY(.35)' }, '50%': { transform: 'scaleY(1)' } },
        'wave-2': { '0%,100%': { transform: 'scaleY(1)' }, '50%': { transform: 'scaleY(.4)' } },
        'wave-3': { '0%,100%': { transform: 'scaleY(.55)' }, '50%': { transform: 'scaleY(.9)' } },
        rule: { '0%': { transform: 'scaleX(0)' }, '100%': { transform: 'scaleX(1)' } },
        seal: {
          '0%': { opacity: '0', transform: 'scale(.8) rotate(-8deg)' },
          '70%': { opacity: '1', transform: 'scale(1.04) rotate(1deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0)' },
        },
      },

      animation: {
        'fade-up': 'fade-up .35s cubic-bezier(.22,1,.36,1) both',
        'fade-in': 'fade-in .25s ease both',
        pop: 'pop .28s cubic-bezier(.22,1,.36,1) both',
        'pulse-ring': 'pulse-ring 1.1s ease-out infinite',
        shake: 'shake .5s cubic-bezier(.36,.07,.19,.97) both',
        'wave-1': 'wave-1 .62s ease-in-out infinite',
        'wave-2': 'wave-2 .62s ease-in-out infinite',
        'wave-3': 'wave-3 .62s ease-in-out infinite',
        rule: 'rule .5s cubic-bezier(.22,1,.36,1) both',
        seal: 'seal .45s cubic-bezier(.22,1,.36,1) both',
      },
    },
  },
  plugins: [],
};
