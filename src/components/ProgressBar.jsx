const tones = {
  brand: 'from-indigo-500 via-violet-500 to-sky-400',
  good: 'from-emerald-400 to-teal-400',
  mid: 'from-amber-400 to-orange-400',
  low: 'from-rose-400 to-pink-400',
}

export default function ProgressBar({ value, tone = 'brand', size = 'md', label }) {
  const width = Math.min(100, Math.max(0, value))
  return (
    <div
      role="progressbar"
      aria-valuenow={width}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800 ${size === 'sm' ? 'h-2' : 'h-3'}`}
    >
      <div
        className={`h-full rounded-full bg-gradient-to-r transition-[width] duration-700 ${tones[tone]}`}
        style={{ width: `${width}%` }}
      />
    </div>
  )
}
