import { LoaderCircle, CircleAlert } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'

export function Loading({ text }) {
  const t = useT()
  return (
    <div className="flex items-center justify-center gap-2 py-16 text-muted">
      <LoaderCircle className="animate-spin" size={20} /> {text || t('common.loading')}
    </div>
  )
}

export function ErrorBox({ message, onRetry }) {
  const t = useT()
  return (
    <div className="flex items-start gap-3 rounded-xl border border-bad-ink/30 bg-bad-soft p-4 text-bad-ink" role="alert">
      <CircleAlert className="mt-0.5 shrink-0" size={18} />
      <div className="flex-1 text-sm">{message}</div>
      {onRetry && (
        <button onClick={onRetry} className="rounded-md bg-surface px-3 py-1 text-sm font-medium ring-1 ring-bad-ink/30 hover:opacity-80">
          {t('common.retry')}
        </button>
      )}
    </div>
  )
}

export function Empty({ children }) {
  return <div className="rounded-xl border border-dashed border-line-strong py-14 text-center text-muted">{children}</div>
}

export function PageHeader({ title, sub, action }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        {sub && <p className="mt-1 text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  )
}

export function Card({ className = '', children }) {
  return <div className={`rounded-xl border border-line bg-surface shadow-sm ${className}`}>{children}</div>
}
