import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import ProgressBar from '../components/ProgressBar.jsx'
import Sticker from '../components/Sticker.jsx'
import { formatDate, percent, scoreTone } from '../utils/helpers.js'

function StatCard({ emoji, label, value, hint, delay }) {
  return (
    <div className="card animate-fade-up p-5" style={{ animationDelay: delay }}>
      <div className="flex items-center justify-between">
        <span className="text-2xl" aria-hidden="true">{emoji}</span>
        {hint && <span className="font-mono text-xs text-slate-400">{hint}</span>}
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  )
}

function SectionTitle({ emoji, children }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-bold">
      <span aria-hidden="true">{emoji}</span>
      {children}
    </h2>
  )
}

export default function Profile() {
  const { progress } = profile
  const history = progress.quizHistory
  const attempted = history.length
  const scores = history.map((h) => percent(h.score, h.total))
  const averageScore = attempted ? Math.round(scores.reduce((a, b) => a + b, 0) / attempted) : 0
  const remaining = Math.max(0, progress.totalQuizzes - attempted)
  const initials = profile.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="space-y-8">
      <section className="card relative animate-fade-up overflow-hidden p-6 sm:p-10">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400" />
        <div className="absolute inset-x-0 top-0 h-28 bg-grid opacity-40" />
        <Sticker tone="amber" rotate={6} float className="absolute right-6 top-5 hidden sm:inline-flex">
          🚀 shipping daily
        </Sticker>
        <Sticker tone="white" rotate={-8} float className="absolute right-44 top-14 hidden md:inline-flex">
          {'</> code mode: ON'}
        </Sticker>
        <Sticker tone="pink" rotate={-4} className="absolute left-40 top-6 hidden lg:inline-flex">
          🔥 {progress.streakDays}-day streak
        </Sticker>

        <div className="relative flex flex-col gap-6 pt-10 sm:flex-row sm:items-end">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-28 w-28 rounded-3xl border-4 border-white object-cover shadow-xl dark:border-slate-900"
            />
          ) : (
            <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl border-4 border-white bg-gradient-to-br from-amber-300 via-pink-400 to-violet-500 font-display text-4xl font-bold text-white shadow-xl dark:border-slate-900">
              {initials}
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-3xl font-bold sm:text-4xl">{profile.name}</h1>
            <p className="mt-1 font-semibold text-indigo-600 dark:text-indigo-300">{profile.role}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
              <span>📍 {profile.location}</span>
              <a href={`mailto:${profile.email}`} className="hover:text-indigo-600 dark:hover:text-indigo-300">
                ✉️ {profile.email}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.links.map((link) => (
              <a key={link.label} href={link.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-300">{profile.bio}</p>
        <span className="chip mt-4 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {profile.status}
        </span>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard emoji="🧩" label="Quizzes available" value={progress.totalQuizzes} delay="0.05s" />
        <StatCard emoji="✅" label="Quizzes attempted" value={attempted} hint={`${percent(attempted, progress.totalQuizzes)}%`} delay="0.1s" />
        <StatCard emoji="🎯" label="Average score" value={`${averageScore}%`} delay="0.15s" />
        <StatCard emoji="📚" label="Resources in progress" value={progress.resourceProgress.length} delay="0.2s" />
      </section>

      <section className="relative animate-fade-up overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400 p-6 text-white shadow-lg shadow-indigo-500/20 sm:p-8">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/80">Quiz journey</p>
            <p className="mt-1 font-display text-xl font-bold sm:text-2xl">
              {attempted} of {progress.totalQuizzes} quizzes done —{' '}
              {remaining > 0 ? `${remaining} more to go. You've got this! 💪` : 'all done. Legend! 🏆'}
            </p>
          </div>
          <Link to="/quizzes" className="btn shrink-0 bg-white text-indigo-600 hover:bg-indigo-50">
            Continue learning →
          </Link>
        </div>
        <div className="relative mt-5 h-3 w-full overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-white" style={{ width: `${percent(attempted, progress.totalQuizzes)}%` }} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <SectionTitle emoji="🏁">Quiz scores</SectionTitle>
          <ul className="mt-5 space-y-5">
            {history.map((h, i) => {
              const pct = scores[i]
              return (
                <li key={`${h.quiz}-${h.date}`}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">
                        {h.emoji}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-800 dark:text-slate-100">{h.quiz}</p>
                        <p className="font-mono text-xs text-slate-400">{formatDate(h.date)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display font-bold text-slate-900 dark:text-white">
                        {h.score}/{h.total}
                      </p>
                      <p className="font-mono text-xs text-slate-400">{pct}%{pct >= 80 ? ' 🏆' : ''}</p>
                    </div>
                  </div>
                  <ProgressBar value={pct} tone={scoreTone(pct)} size="sm" label={`${h.quiz} score`} />
                </li>
              )
            })}
          </ul>
        </section>

        <section className="card p-6">
          <SectionTitle emoji="📖">Resource progress</SectionTitle>
          <ul className="mt-5 space-y-5">
            {progress.resourceProgress.map((r) => (
              <li key={r.resource}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">
                      {r.emoji}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-800 dark:text-slate-100">{r.resource}</p>
                      <p className="text-xs text-slate-400">{r.domain}</p>
                    </div>
                  </div>
                  <span
                    className={`chip shrink-0 font-mono ${
                      r.completed >= 100
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                        : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300'
                    }`}
                  >
                    {r.completed >= 100 ? 'Done 🎉' : `${r.completed}%`}
                  </span>
                </div>
                <ProgressBar value={r.completed} tone={r.completed >= 100 ? 'good' : 'brand'} size="sm" label={`${r.resource} progress`} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <SectionTitle emoji="🛠️">Skills</SectionTitle>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
        <section className="card p-6">
          <SectionTitle emoji="🎓">Education</SectionTitle>
          <ol className="mt-4 space-y-4 border-l-2 border-dashed border-indigo-200 pl-5 dark:border-indigo-500/30">
            {profile.education.map((e) => (
              <li key={e.title} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 ring-4 ring-white dark:ring-slate-900" />
                <p className="font-semibold text-slate-800 dark:text-slate-100">{e.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {e.place} · <span className="font-mono text-xs">{e.period}</span>
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
