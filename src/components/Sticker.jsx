const tones = {
  amber: 'bg-amber-200 text-amber-900',
  sky: 'bg-sky-200 text-sky-900',
  pink: 'bg-pink-200 text-pink-900',
  violet: 'bg-violet-200 text-violet-900',
  emerald: 'bg-emerald-200 text-emerald-900',
  indigo: 'bg-indigo-200 text-indigo-900',
  white: 'bg-white text-slate-800',
}

export default function Sticker({ children, tone = 'amber', rotate = 0, float = false, className = '' }) {
  return (
    <span
      aria-hidden="true"
      style={{ '--r': `${rotate}deg`, transform: `rotate(${rotate}deg)` }}
      className={`inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-xl border-[3px] border-white px-3 py-1.5 font-mono text-xs font-bold shadow-lg shadow-slate-900/10 dark:border-slate-700 dark:shadow-black/30 ${tones[tone]} ${float ? 'animate-float' : ''} ${className}`}
    >
      {children}
    </span>
  )
}
