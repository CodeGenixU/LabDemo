import { useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import quizzes from '../data/quizzes.json'
import Sticker from '../components/Sticker.jsx'
import { OPTION_LETTERS, percent } from '../utils/helpers.js'
import NotFound from './NotFound.jsx'

const bands = [
  { min: 80, emoji: '🏆', title: 'Outstanding!', message: 'You really know your stuff. Time to take on the next challenge!' },
  { min: 50, emoji: '🚀', title: 'Nice work!', message: 'Solid effort — review the misses below and go again.' },
  { min: 0, emoji: '🌱', title: 'Great start!', message: 'Every expert was once a beginner. Read the explanations and retry.' },
]

const statusStyles = {
  correct: {
    border: 'border-l-emerald-500',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    label: '✓ Correct',
  },
  wrong: {
    border: 'border-l-rose-500',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    label: '✗ Wrong',
  },
  skipped: {
    border: 'border-l-slate-400',
    badge: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    label: '– Not answered',
  },
}

function ScoreRing({ pct, correct, total }) {
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="score-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} strokeWidth="10" className="fill-none stroke-slate-200 dark:stroke-slate-800" />
        {pct > 0 && (
          <circle
            cx="60"
            cy="60"
            r={r}
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            stroke="url(#score-gradient)"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct / 100)}
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-4xl font-bold text-slate-900 dark:text-white">{pct}%</p>
          <p className="font-mono text-xs text-slate-500">
            {correct}/{total} correct
          </p>
        </div>
      </div>
    </div>
  )
}

export default function QuizResult() {
  const { quizId } = useParams()
  const { state } = useLocation()
  const [filter, setFilter] = useState('all')

  const quiz = quizzes.find((q) => q.id === quizId)
  if (!quiz) return <NotFound message="We couldn't find that quiz." />
  if (!state?.order) return <Navigate to={`/quizzes/${quizId}`} replace />

  const results = state.order
    .map((id) => quiz.questions.find((q) => q.id === id))
    .filter(Boolean)
    .map((q, index) => {
      const chosen = state.answers[q.id]
      const status = chosen === undefined ? 'skipped' : chosen === q.correctIndex ? 'correct' : 'wrong'
      return { ...q, index, chosen, status }
    })

  const counts = {
    correct: results.filter((r) => r.status === 'correct').length,
    wrong: results.filter((r) => r.status === 'wrong').length,
    skipped: results.filter((r) => r.status === 'skipped').length,
  }
  const pct = percent(counts.correct, results.length)
  const band = bands.find((b) => pct >= b.min)

  const filters = [
    { id: 'all', label: 'All', count: results.length },
    { id: 'correct', label: 'Correct', count: counts.correct },
    { id: 'incorrect', label: 'Incorrect', count: counts.wrong + counts.skipped },
  ]
  const visible = results.filter((r) =>
    filter === 'all' ? true : filter === 'correct' ? r.status === 'correct' : r.status !== 'correct',
  )

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <section className="card relative animate-fade-up overflow-hidden p-6 sm:p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-transparent to-sky-50 dark:from-indigo-950/40 dark:to-sky-950/30" />
        <Sticker tone="amber" rotate={8} float className="absolute right-5 top-5 hidden sm:inline-flex">
          {pct >= 80 ? '⭐ top scorer' : '📈 +1 XP earned'}
        </Sticker>
        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <ScoreRing pct={pct} correct={counts.correct} total={results.length} />
          <div className="flex-1">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
              {quiz.emoji} {quiz.title}
            </p>
            <h1 className="mt-1 text-3xl font-bold">
              {band.title} {band.emoji}
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{band.message}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className={`chip ${statusStyles.correct.badge}`}>✓ {counts.correct} correct</span>
              <span className={`chip ${statusStyles.wrong.badge}`}>✗ {counts.wrong} wrong</span>
              {counts.skipped > 0 && <span className={`chip ${statusStyles.skipped.badge}`}>– {counts.skipped} skipped</span>}
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Link to={`/quizzes/${quiz.id}`} className="btn-primary">
                🔁 Retake quiz
              </Link>
              <Link to="/quizzes" className="btn-ghost">
                More quizzes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Review your answers 🔍</h2>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  filter === f.id
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-800 dark:text-indigo-300'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {f.label} <span className="font-mono text-xs opacity-70">{f.count}</span>
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 && (
          <p className="card p-6 text-center text-slate-500 dark:text-slate-400">
            {filter === 'incorrect' ? 'Nothing here — you got every question right! 🎉' : 'No correct answers yet — you will next time! 💪'}
          </p>
        )}

        {visible.map((r) => {
          const style = statusStyles[r.status]
          return (
            <article key={r.id} className={`card animate-fade-up border-l-4 p-5 sm:p-6 ${style.border}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-400">Q{r.index + 1}</span>
                <span className={`chip ${style.badge}`}>{style.label}</span>
              </div>
              <h3 className="mt-2 text-lg font-bold leading-snug">{r.question}</h3>

              <ul className="mt-4 space-y-2">
                {r.options.map((option, i) => {
                  const isCorrect = i === r.correctIndex
                  const isChosen = i === r.chosen
                  let cls = 'border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-400'
                  if (isCorrect)
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200'
                  else if (isChosen)
                    cls = 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200'
                  return (
                    <li key={option} className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm ${cls}`}>
                      <span className="font-mono text-xs font-bold opacity-70">{OPTION_LETTERS[i]}</span>
                      <span className="flex-1 font-medium">{option}</span>
                      {isChosen && <span className="font-mono text-[11px] font-semibold uppercase opacity-80">your answer</span>}
                      {isCorrect && <span aria-label="correct answer">✓</span>}
                      {isChosen && !isCorrect && <span aria-label="wrong answer">✗</span>}
                    </li>
                  )
                })}
              </ul>

              <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-100">
                <p className="font-semibold">💡 Explanation</p>
                <p className="mt-1 leading-relaxed">{r.explanation}</p>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
