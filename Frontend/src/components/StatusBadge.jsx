import { Send, Star, CalendarClock, CircleCheck, CircleX } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { STATUSES } from '../lib/jobs.js'

export const STATUS_STYLE = {
  APPLIED: { cls: 'bg-info-soft text-info-ink', icon: Send },
  SHORTLISTED: { cls: 'bg-accent-soft text-accent-ink', icon: Star },
  INTERVIEW: { cls: 'bg-warn-soft text-warn-ink', icon: CalendarClock },
  SELECTED: { cls: 'bg-ok-soft text-ok-ink', icon: CircleCheck },
  REJECTED: { cls: 'bg-bad-soft text-bad-ink', icon: CircleX },
}

export default function StatusBadge({ status }) {
  const t = useT()
  const s = STATUS_STYLE[status] || STATUS_STYLE.APPLIED
  const Icon = s.icon
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.cls}`}>
      <Icon size={13} /> {t(`status.${status}`)}
    </span>
  )
}

/** Applied → Shortlisted → Interview → Selected progress line. */
export function StatusSteps({ status }) {
  const t = useT()
  const steps = STATUSES.filter((s) => s !== 'REJECTED')
  const rejected = status === 'REJECTED'
  const reached = rejected ? 0 : steps.indexOf(status)
  return (
    <ol className="flex items-center gap-1 text-[11px] font-medium sm:text-xs">
      {steps.map((s, i) => {
        const done = !rejected && i <= reached
        return (
          <li key={s} className="flex flex-1 items-center gap-1">
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] ${
                done ? 'bg-indigo-600 text-white' : 'bg-surface-2 text-muted'
              }`}
            >
              {i + 1}
            </span>
            <span className={done ? 'text-ink' : 'text-muted'}>{t(`status.${s}`)}</span>
            {i < steps.length - 1 && <span className={`h-0.5 flex-1 rounded ${!rejected && i < reached ? 'bg-indigo-600' : 'bg-line'}`} />}
          </li>
        )
      })}
    </ol>
  )
}
