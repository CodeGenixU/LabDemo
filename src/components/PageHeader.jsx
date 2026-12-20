export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative animate-fade-up overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-8 sm:p-10 dark:border-slate-800 dark:from-indigo-950/60 dark:via-slate-900 dark:to-sky-950/40">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">{subtitle}</p>}
      {children}
    </section>
  )
}
