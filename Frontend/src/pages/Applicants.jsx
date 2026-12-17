// Kanban board of applicants. Drag a card to another column (or use the dropdown) to change status.
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FileText, Mail, GripVertical } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useLoad } from '../lib/hooks.js'
import { api, errorMessage, openResume } from '../services/api.js'
import { STATUSES, timeAgo } from '../lib/jobs.js'
import StatusBadge, { STATUS_STYLE } from '../components/StatusBadge.jsx'
import { MatchBadge } from '../components/JobCard.jsx'
import { Loading, ErrorBox, PageHeader } from '../components/Status.jsx'

export default function Applicants() {
  const t = useT()
  const [params, setParams] = useSearchParams()
  const jobFilter = params.get('job') || ''
  const { data, loading, error, reload, setData } = useLoad(() => Promise.all([api.apps.received(), api.jobs.mine()]), [])
  const [dragId, setDragId] = useState(null)
  const [overCol, setOverCol] = useState(null)
  const [actionError, setActionError] = useState('')

  const apps = useMemo(() => (data ? data[0].filter((a) => !jobFilter || String(a.jobId) === jobFilter) : []), [data, jobFilter])
  const jobs = data ? data[1] : []

  const move = async (app, status) => {
    if (!app || app.status === status) return
    setActionError('')
    const before = data[0]
    // optimistic update
    setData(([list, js]) => [list.map((a) => (a.id === app.id ? { ...a, status } : a)), js])
    try {
      await api.apps.setStatus(app.id, status)
    } catch (err) {
      setData(([, js]) => [before, js])
      setActionError(errorMessage(err))
    }
  }

  if (loading) return <Loading />

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <PageHeader
        title={t('kanban.title')}
        sub={t('kanban.sub')}
        action={
          <select className="input max-w-xs" value={jobFilter} onChange={(e) => setParams(e.target.value ? { job: e.target.value } : {})}>
            <option value="">{t('kanban.allJobs')}</option>
            {jobs.map((j) => (
              <option key={j.id} value={String(j.id)}>
                {j.title}
              </option>
            ))}
          </select>
        }
      />
      {(error || actionError) && (
        <div className="mb-4">
          <ErrorBox message={error || actionError} onRetry={error ? reload : undefined} />
        </div>
      )}

      <div className="grid grid-flow-col auto-cols-[minmax(250px,1fr)] gap-4 overflow-x-auto pb-4">
        {STATUSES.map((status) => {
          const cards = apps.filter((a) => a.status === status)
          return (
            <section
              key={status}
              onDragOver={(e) => {
                e.preventDefault()
                setOverCol(status)
              }}
              onDragLeave={() => setOverCol((c) => (c === status ? null : c))}
              onDrop={(e) => {
                e.preventDefault()
                setOverCol(null)
                move(apps.find((a) => a.id === dragId), status)
                setDragId(null)
              }}
              className={`flex min-h-[420px] flex-col rounded-xl border-2 p-3 transition ${
                overCol === status ? 'border-dashed border-indigo-500 bg-accent-soft' : 'border-transparent bg-surface-2'
              }`}
              aria-label={t(`status.${status}`)}
            >
              <header className="mb-3 flex items-center justify-between px-1">
                <StatusBadge status={status} />
                <span className={`rounded-full px-2 text-xs font-bold ${STATUS_STYLE[status].cls}`}>{cards.length}</span>
              </header>
              <div className="flex flex-1 flex-col gap-3">
                {cards.length === 0 && <p className="mt-6 text-center text-xs text-muted">{dragId ? t('kanban.drop') : t('kanban.empty')}</p>}
                {cards.map((a) => (
                  <article
                    key={a.id}
                    draggable
                    onDragStart={(e) => {
                      setDragId(a.id)
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                    onDragEnd={() => setDragId(null)}
                    className={`cursor-grab rounded-lg border border-line bg-surface p-3 shadow-sm active:cursor-grabbing ${dragId === a.id ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start gap-1.5">
                      <GripVertical size={16} className="mt-0.5 shrink-0 text-muted" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="break-words font-semibold">{a.seekerName}</h3>
                          {a.matchScore > 0 && <MatchBadge score={a.matchScore} />}
                        </div>
                        <Link to={`/jobs/${a.jobId}`} className="block truncate text-xs text-indigo-600 hover:underline">
                          {a.jobTitle}
                        </Link>
                        <p className="mt-0.5 text-xs text-muted">{timeAgo(a.appliedAt, t)}</p>
                        {a.coverNote && <p className="mt-2 line-clamp-3 text-xs text-ink-2">“{a.coverNote}”</p>}
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <a href={`mailto:${a.seekerEmail}`} className="flex items-center gap-1 text-muted hover:text-indigo-600">
                            <Mail size={13} /> Email
                          </a>
                          {a.resumeFileId ? (
                            <button onClick={() => openResume(a.resumeFileId)} className="flex items-center gap-1 font-medium text-indigo-600 hover:underline">
                              <FileText size={13} /> {t('kanban.resume')}
                            </button>
                          ) : (
                            <span className="text-muted">{t('kanban.noResume')}</span>
                          )}
                        </div>
                        <select
                          className="mt-2 w-full rounded-md border border-line bg-surface-2 px-2 py-1 text-xs"
                          value={a.status}
                          onChange={(e) => move(a, e.target.value)}
                          aria-label={t('kanban.moveTo')}
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {t('kanban.moveTo')}: {t(`status.${s}`)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
