import { Link } from 'react-router-dom'
import resources from '../data/resources.json'
import PageHeader from '../components/PageHeader.jsx'
import Sticker from '../components/Sticker.jsx'

const accents = [
  'from-indigo-500 to-sky-400',
  'from-violet-500 to-pink-400',
  'from-emerald-400 to-teal-400',
  'from-amber-400 to-orange-400',
  'from-sky-400 to-cyan-400',
  'from-pink-400 to-rose-400',
]

export default function Resources() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="// resource library"
        title={
          <>
            Hand-picked <span className="gradient-text">resources</span> 📚
          </>
        }
        subtitle="Choose a domain to see curated links to docs, courses, videos and practice platforms."
      >
        <Sticker tone="emerald" rotate={7} float className="absolute right-8 top-6 hidden md:inline-flex">
          📖 read → build → repeat
        </Sticker>
        <Sticker tone="violet" rotate={-5} className="absolute bottom-6 right-28 hidden lg:inline-flex">
          ✨ stay curious
        </Sticker>
      </PageHeader>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((domain, i) => (
          <Link
            key={domain.id}
            to={`/resources/${domain.id}`}
            className="card group relative flex animate-fade-up flex-col overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accents[i % accents.length]}`} />
            <span
              className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-3xl shadow-md ${accents[i % accents.length]}`}
            >
              {domain.emoji}
            </span>
            <h3 className="mt-4 text-lg font-bold">{domain.domain}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{domain.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-slate-200 pt-4 dark:border-slate-800">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{domain.links.length} links</span>
              <span className="text-sm font-semibold text-indigo-600 transition group-hover:translate-x-1 dark:text-indigo-300">
                Explore →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
