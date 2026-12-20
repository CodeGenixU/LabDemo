const difficultyStyles = {
  Beginner: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  Intermediate: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  Advanced: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
}

export function DifficultyBadge({ level }) {
  return (
    <span className={`chip ${difficultyStyles[level] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
      {level}
    </span>
  )
}

const typeStyles = {
  docs: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  course: 'bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
  video: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  practice: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  article: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  tool: 'bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  book: 'bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-300',
}

export function TypeBadge({ type }) {
  return (
    <span className={`chip font-mono uppercase tracking-wide ${typeStyles[type] ?? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
      {type}
    </span>
  )
}
