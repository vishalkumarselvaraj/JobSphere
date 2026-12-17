// Simple horizontal bar chart (one series). Values are labelled at the bar end;
// hovering a row highlights it and shows the detail line.
import { useState } from 'react'

export default function BarList({ rows, format = (v) => v, color = '#6366f1', emptyText = '—' }) {
  const [hover, setHover] = useState(null)
  if (!rows?.length) return <p className="py-6 text-center text-sm text-muted">{emptyText}</p>
  const max = Math.max(...rows.map((r) => r.value), 0) || 1
  return (
    <ul className="space-y-2" role="list">
      {rows.map((r, i) => (
        <li
          key={r.label}
          className={`rounded-md px-1 py-0.5 transition ${hover === i ? 'bg-surface-2' : ''}`}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          title={r.detail ? `${r.label}: ${format(r.value)} · ${r.detail}` : `${r.label}: ${format(r.value)}`}
        >
          <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate text-ink-2">{r.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-ink">{r.valueLabel ?? format(r.value)}</span>
          </div>
          <div className="h-2 w-full rounded bg-surface-2">
            <div
              className="h-2 rounded"
              style={{ width: `${Math.max(2, (r.value / max) * 100)}%`, background: color, opacity: hover === null || hover === i ? 1 : 0.55 }}
            />
          </div>
          {hover === i && r.detail && <div className="mt-1 text-xs text-muted">{r.detail}</div>}
        </li>
      ))}
    </ul>
  )
}
