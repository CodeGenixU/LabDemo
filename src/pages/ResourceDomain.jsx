import { Link, useParams } from 'react-router-dom'
import resources from '../data/resources.json'
import PageHeader from '../components/PageHeader.jsx'
import Sticker from '../components/Sticker.jsx'
import { TypeBadge } from '../components/Badges.jsx'
import NotFound from './NotFound.jsx'

function hostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export default function ResourceDomain() {
  const { domainId } = useParams()
  const domain = resources.find((d) => d.id === domainId)
  if (!domain) return <NotFound message="We couldn't find that resource domain." />

  return (
    <div className="space-y-8">
      <Link to="/resources" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300">
        ← All domains
      </Link>

      <PageHeader
        eyebrow={`// resources / ${domain.id}`}
        title={
          <>
            {domain.emoji} {domain.domain}
          </>
        }
        subtitle={domain.description}
      >
        <Sticker tone="sky" rotate={6} float className="absolute right-8 top-6 hidden md:inline-flex">
          🔗 {domain.links.length} links curated
        </Sticker>
      </PageHeader>

      <ul className="grid gap-4 md:grid-cols-2">
        {domain.links.map((link, i) => (
          <li key={link.url} className="animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:border-indigo-500/40"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 font-mono text-sm font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-300">{link.title}</h3>
                  <TypeBadge type={link.type} />
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{link.description}</p>
                <p className="mt-2 truncate font-mono text-xs text-slate-400">{hostname(link.url)}</p>
              </div>
              <span className="text-lg text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
