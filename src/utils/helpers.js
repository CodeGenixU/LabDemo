export function shuffle(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const percent = (part, total) => (total ? Math.round((part / total) * 100) : 0)

export const scoreTone = (pct) => (pct >= 80 ? 'good' : pct >= 50 ? 'mid' : 'low')

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export function formatDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}
