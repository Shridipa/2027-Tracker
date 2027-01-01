export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { canvas: 'var(--bg-canvas)', surface: 'var(--bg-surface)', hair: 'var(--border-hairline)', gold: '#C8963E', ink: 'var(--ink-primary)', ink2: 'var(--ink-secondary)', muted: 'var(--ink-muted)', cin: 'var(--accent-cinnabar)', cinh: 'var(--accent-cinnabar-hover)' },
    fontFamily: { serif: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['Lora', 'Georgia', 'serif'], hand: ['Kalam', 'cursive'] }
  } }
}
