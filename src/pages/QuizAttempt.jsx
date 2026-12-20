import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import quizzes from '../data/quizzes.json'
import ProgressBar from '../components/ProgressBar.jsx'
import Sticker from '../components/Sticker.jsx'
import { DifficultyBadge } from '../components/Badges.jsx'
import { OPTION_LETTERS, shuffle } from '../utils/helpers.js'
import NotFound from './NotFound.jsx'

export default function QuizAttemptPage() {
  const { quizId } = useParams()
  const quiz = quizzes.find((q) => q.id === quizId)
  if (!quiz) return <NotFound message="We couldn't find that quiz." />
  return <QuizAttempt key={quiz.id} quiz={quiz} />
}

function QuizAttempt({ quiz }) {
  const navigate = useNavigate()
  const [questions] = useState(() => shuffle(quiz.questions))
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [confirming, setConfirming] = useState(false)

  const question = questions[current]
  const total = questions.length
  const answeredCount = Object.keys(answers).length
  const isLast = current === total - 1

  const select = (index) => {
    setAnswers((prev) => ({ ...prev, [question.id]: index }))
    setConfirming(false)
  }

  const submit = () =>
    navigate(`/quizzes/${quiz.id}/result`, {
      state: { order: questions.map((q) => q.id), answers },
    })

  const handleSubmit = () => (answeredCount < total ? setConfirming(true) : submit())

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/quizzes" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300">
        ← All quizzes
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
            {quiz.emoji}
          </span>
          <div>
            <h1 className="text-2xl font-bold">{quiz.title}</h1>
            <div className="mt-1 flex items-center gap-2">
              <DifficultyBadge level={quiz.difficulty} />
              <span className="font-mono text-xs text-slate-400">{total} questions</span>
            </div>
          </div>
        </div>
        <Sticker tone="violet" rotate={4}>🔀 shuffled for you</Sticker>
      </div>

      <div>
        <div className="mb-2 flex justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
          <span>
            Question {current + 1} / {total}
          </span>
          <span>{answeredCount} answered</span>
        </div>
        <ProgressBar value={(answeredCount / total) * 100} label="Quiz progress" />
      </div>

      <section key={question.id} className="card animate-fade-up p-6 sm:p-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
          Q{current + 1}
        </p>
        <h2 className="mt-2 text-xl font-bold leading-snug sm:text-2xl">{question.question}</h2>

        <div className="mt-6 space-y-3" role="radiogroup" aria-label="Answer options">
          {question.options.map((option, i) => {
            const selected = answers[question.id] === i
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => select(i)}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                  selected
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10'
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold transition ${
                    selected ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {OPTION_LETTERS[i]}
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-100">{option}</span>
              </button>
            )
          })}
        </div>
      </section>

      {confirming && (
        <div className="animate-fade-up rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
          <p className="font-semibold text-amber-900 dark:text-amber-200">
            ⚠️ {total - answeredCount} question{total - answeredCount > 1 ? 's are' : ' is'} still unanswered.
          </p>
          <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">Unanswered questions count as incorrect. Submit anyway?</p>
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn-ghost" onClick={() => setConfirming(false)}>
              Keep going
            </button>
            <button type="button" className="btn-primary" onClick={submit}>
              Submit anyway
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <button type="button" className="btn-ghost" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          ← Previous
        </button>

        <div className="hidden flex-wrap justify-center gap-1.5 sm:flex">
          {questions.map((q, i) => (
            <button
              key={q.id}
              type="button"
              aria-label={`Go to question ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition ${
                i === current ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-950' : ''
              } ${
                answers[q.id] !== undefined
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {isLast ? (
          <button type="button" className="btn-primary" onClick={handleSubmit}>
            Submit quiz 🚀
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={() => setCurrent((c) => c + 1)}>
            Next →
          </button>
        )}
      </div>
    </div>
  )
}
