import { useState } from 'react'
import { Link } from 'react-router-dom'
import quizzes from '../data/quizzes.json'
import PageHeader from '../components/PageHeader.jsx'
import Sticker from '../components/Sticker.jsx'
import { DifficultyBadge } from '../components/Badges.jsx'

const topics = ['All', ...new Set(quizzes.map((q) => q.topic))]

export default function QuizCentre() {
  const [topic, setTopic] = useState('All')
  const visible = topic === 'All' ? quizzes : quizzes.filter((q) => q.topic === topic)

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="// quiz centre"
        title={
          <>
            Test yourself, <span className="gradient-text">level up</span> 🧩
          </>
        }
        subtitle="Pick a quiz, answer the multiple-choice questions (shuffled every time) and review each answer with a short explanation."
      >
        <Sticker tone="sky" rotate={8} float className="absolute right-8 top-6 hidden md:inline-flex">
          🧠 brain.exe running
        </Sticker>
        <Sticker tone="amber" rotate={-6} className="absolute bottom-6 right-24 hidden lg:inline-flex">
          💡 mistakes = XP
        </Sticker>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              topic === t
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-indigo-600 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((quiz, i) => (
          <Link
            key={quiz.id}
            to={`/quizzes/${quiz.id}`}
            className="card group flex animate-fade-up flex-col p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:border-indigo-500/40"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 text-2xl ring-1 ring-indigo-100 dark:from-indigo-500/10 dark:to-sky-500/10 dark:ring-indigo-500/20">
                {quiz.emoji}
              </span>
              <DifficultyBadge level={quiz.difficulty} />
            </div>
            <h3 className="mt-4 text-lg font-bold">{quiz.title}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{quiz.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-slate-200 pt-4 dark:border-slate-800">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {quiz.questions.length} Qs · ~{quiz.timeMinutes} min
              </span>
              <span className="text-sm font-semibold text-indigo-600 transition group-hover:translate-x-1 dark:text-indigo-300">
                Start quiz →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
