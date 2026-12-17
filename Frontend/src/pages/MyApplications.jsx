import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useLoad } from '../lib/hooks.js'
import { api, errorMessage } from '../services/api.js'
import { Loading, ErrorBox, Empty, PageHeader, Card } from '../components/Status.jsx'
import StatusBadge, { StatusSteps } from '../components/StatusBadge.jsx'
import { MatchBadge } from '../components/JobCard.jsx'
import { timeAgo } from '../lib/jobs.js'

export default function MyApplications() {
  const t = useT()
  const { data: apps, loading, error, reload, setData } = useLoad(() => api.apps.mine(), [])

  const withdraw = async (app) => {
    if (!window.confirm(t('apps.withdrawConfirm'))) return
    try {
      await api.apps.withdraw(app.id)
      setData((list) => list.filter((a) => a.id !== app.id))
    } catch (err) {
      alert(errorMessage(err))
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <PageHeader title={t('apps.title')} sub={t('apps.sub')} />
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : apps.length === 0 ? (
        <Empty>
          <p>{t('apps.empty')}</p>
          <Link to="/jobs" className="mt-3 inline-block font-semibold text-indigo-600 hover:underline">
            {t('apps.browse')}
          </Link>
        </Empty>
      ) : (
        <div className="space-y-4">
          {apps.map((a) => (
            <Card key={a.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <Link to={`/jobs/${a.jobId}`} className="font-semibold text-ink hover:text-indigo-600">
                    {a.jobTitle}
                  </Link>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
                    <Building2 size={14} /> {a.company} · {t('apps.appliedOn', { date: timeAgo(a.appliedAt, t) })}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {a.matchScore > 0 && <MatchBadge score={a.matchScore} />}
                  <StatusBadge status={a.status} />
                </div>
              </div>
              <div className="mt-4">
                {a.status === 'REJECTED' ? <p className="text-sm text-muted">{t('apps.rejectedNote')}</p> : <StatusSteps status={a.status} />}
              </div>
              {(a.status === 'APPLIED' || a.status === 'REJECTED') && (
                <div className="mt-3 text-right">
                  <button onClick={() => withdraw(a)} className="text-xs font-medium text-bad-ink hover:underline">
                    {t('apps.withdraw')}
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
