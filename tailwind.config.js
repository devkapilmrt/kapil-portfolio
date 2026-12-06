/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        'background-soft': 'rgb(var(--color-background-soft) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          raised: 'rgb(var(--color-surface-raised) / <alpha-value>)',
          subtle: 'rgb(var(--color-surface-subtle) / <alpha-value>)',
        },
        foreground: 'rgb(var(--color-text-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
        muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
        subtle: 'rgb(var(--color-text-subtle) / <alpha-value>)',
        line: {
          DEFAULT: 'rgb(var(--color-line) / <alpha-value>)',
          strong: 'rgb(var(--color-line-strong) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          strong: 'rgb(var(--color-accent-strong) / <alpha-value>)',
          soft: 'rgb(var(--color-accent-soft) / <alpha-value>)',
          contrast: 'rgb(var(--color-accent-contrast) / <alpha-value>)',
        },
        aqua: {
          DEFAULT: 'rgb(var(--color-aqua) / <alpha-value>)',
          strong: 'rgb(var(--color-aqua-strong) / <alpha-value>)',
        },
        positive: 'rgb(var(--color-positive) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        danger: 'rgb(var(--color-danger) / <alpha-value>)',
        overlay: 'rgb(var(--color-overlay) / <alpha-value>)',
        'on-image': 'rgb(var(--color-on-image) / <alpha-value>)',
        syntax: {
          keyword: 'rgb(var(--color-syntax-keyword) / <alpha-value>)',
          property: 'rgb(var(--color-syntax-property) / <alpha-value>)',
          string: 'rgb(var(--color-syntax-string) / <alpha-value>)',
          punctuation: 'rgb(var(--color-syntax-punctuation) / <alpha-value>)',
          comment: 'rgb(var(--color-syntax-comment) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        DEFAULT: 'var(--radius-md)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
        full: 'var(--radius-pill)',
      },
      boxShadow: {
        glow: 'var(--shadow-glow)',
        'glow-lg': 'var(--shadow-glow-lg)',
        card: 'var(--shadow-card)',
        'inner-line': 'var(--shadow-inner-line)',
      },
      maxWidth: {
        container: 'var(--container-wide)',
        nav: 'var(--container-nav)',
      },
      zIndex: {
        nav: 'var(--z-nav)',
        menu: 'var(--z-mobile-menu)',
        progress: 'var(--z-progress)',
        cursor: 'var(--z-cursor)',
        palette: 'var(--z-palette)',
        loader: 'var(--z-loader)',
        skip: 'var(--z-skip-link)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: {
        'out-expo': 'var(--ease-out-expo)',
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at center, rgba(139,92,246,0.25), transparent 65%)',
        'radial-azure': 'radial-gradient(circle at center, rgba(79,124,255,0.2), transparent 65%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-soft': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.08)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)', opacity: '0.5' },
          '33%': { transform: 'translate3d(4%, -3%, 0) scale(1.08)', opacity: '0.7' },
          '66%': { transform: 'translate3d(-3%, 4%, 0) scale(0.96)', opacity: '0.45' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        caret: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '25%': { opacity: '1' },
          '75%': { opacity: '1' },
          '100%': { transform: 'translateY(14px)', opacity: '0' },
        },
        'dash-flow': {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-48' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-soft': 'float-soft 9s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        'spin-reverse': 'spin-reverse 18s linear infinite',
        shimmer: 'shimmer 3.5s linear infinite',
        'pulse-glow': 'pulse-glow 6s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        caret: 'caret 1.1s step-end infinite',
        'scroll-dot': 'scroll-dot 1.8s ease-in-out infinite',
        'dash-flow': 'dash-flow 2.4s linear infinite',
      },
    },
  },
  plugins: [],
};
