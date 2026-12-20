import useTheme from '../hooks/useTheme.js'

export default function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="relative flex h-9 w-16 items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition dark:border-slate-700 dark:bg-slate-800"
    >
      <span
        className={`grid h-7 w-7 place-items-center rounded-full bg-white text-sm shadow transition-transform dark:bg-slate-950 ${dark ? 'translate-x-7' : ''}`}
      >
        {dark ? '🌙' : '☀️'}
      </span>
    </button>
  )
}
