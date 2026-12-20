import site from '../data/site.json'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/70 dark:border-slate-800/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-500 sm:flex-row dark:text-slate-400">
        <p>
          <span className="font-semibold text-slate-700 dark:text-slate-200">{site.name}</span> · {site.tagline}
        </p>
        <p className="font-mono text-xs">{'// keep learning, keep shipping ✨'}</p>
      </div>
    </footer>
  )
}
