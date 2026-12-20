import { Link, NavLink } from 'react-router-dom'
import site from '../data/site.json'
import ThemeToggle from './ThemeToggle.jsx'

const links = [
  { to: '/', label: 'Profile', emoji: '👤', end: true },
  { to: '/quizzes', label: 'Quiz Centre', emoji: '🧩' },
  { to: '/resources', label: 'Resources', emoji: '📚' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-lg dark:border-slate-800/70 dark:bg-slate-950/70">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400 font-mono text-xs font-bold text-white shadow-md shadow-indigo-500/30">
            {'</>'}
          </span>
          <span className="hidden font-display text-lg font-bold text-slate-900 sm:inline dark:text-white">
            {site.name}
          </span>
        </Link>

        <div className="flex items-center gap-1 rounded-2xl bg-slate-100/80 p-1 dark:bg-slate-900">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`
              }
            >
              <span aria-hidden="true">{link.emoji}</span>
              <span className="hidden sm:inline">{link.label}</span>
            </NavLink>
          ))}
        </div>

        <ThemeToggle />
      </nav>
    </header>
  )
}
