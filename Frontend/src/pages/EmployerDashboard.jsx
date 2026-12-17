import { Link } from 'react-router-dom'
import { Briefcase, Eye, Users, Percent, Plus, Pencil, Trash2, SquareKanban } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useLoad } from '../lib/hooks.js'
import { api, errorMessage } from '../services/api.js'
import { timeAgo, STATUSES } from '../lib/jobs.js'
import BarList from '../components/BarList.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { Loading, ErrorBox, Empty, PageHeader, Card } from '../components/Status.jsx'

export default function EmployerDashboard() {
  const t = useT()
  const { data, loading, error, reload } = useLoad(() => Promise.all([api.stats.employer(), api.jobs.mine()]), [])

  const remove = async (job) => {
    if (!window.confirm(t('job.deleteConfirm'))) return
    try {
      await api.jobs.remove(job.id)
      reload()
    } catch (err) {
      alert(errorMessage(err))
    }
  }

  if (loading) return <Loading />
  if (error)
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ErrorBox message={error} onRetry={reload} />
      </div>
    )

  const [stats, jobs] = data
  const rate = stats.views ? Math.round((stats.applications / stats.views) * 1000) / 10 : 0
  const byId = Object.fromEntries(stats.perJob.map((p) => [String(p.jobId), p]))
  const viewsRows = [...stats.perJob]
    .sort((a, b) => b.views - a.views)
    .slice(0, 8)
    .map((p) => ({ label: p.title, value: p.views, valueLabel: `${t('job.views', { n: p.views })} · ${p.applications} ${t('emp.col.apps').toLowerCase()}` }))
  const maxStatus = Math.max(1, ...STATUSES.map((s) => stats.statuses[s] || 0))

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHeader
        title={t('emp.title')}
        sub={t('emp.sub')}
        action={
          <div className="flex gap-2">
            <Link to="/employer/applicants" className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold hover:bg-surface-2">
              <SquareKanban size={16} /> {t('emp.manage')}
            </Link>
            <Link to="/create" className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
              <Plus size={16} /> {t('emp.newJob')}
            </Link>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Briefcase, label: t('emp.jobs'), value: stats.jobs },
          { icon: Eye, label: t('emp.views'), value: stats.views.toLocaleString() },
          { icon: Users, label: t('emp.applications'), value: stats.applications },
          { icon: Percent, label: t('emp.conversion'), value: `${rate}%` },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} className="flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-soft text-accent-ink">
              <Icon size={22} />
            </span>
            <div>
              <div className="text-2xl font-bold tabular-nums">{value}</div>
              <div className="text-sm text-muted">{label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h2 className="mb-4 font-semibold">{t('emp.perJob')}</h2>
          <BarList rows={viewsRows} format={(v) => t('job.views', { n: v })} />
        </Card>
        <Card className="p-6">
          <h2 className="mb-4 font-semibold">{t('emp.pipeline')}</h2>
          <ul className="space-y-3">
            {STATUSES.map((s) => (
              <li key={s}>
                <div className="mb-1 flex items-center justify-between">
                  <StatusBadge status={s} />
                  <span className="font-semibold tabular-nums">{stats.statuses[s] || 0}</span>
                </div>
                <div className="h-2 rounded bg-surface-2">
                  <div className="h-2 rounded bg-indigo-500" style={{ width: `${((stats.statuses[s] || 0) / maxStatus) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <h2 className="mb-3 mt-10 text-xl font-bold">{t('emp.myJobs')}</h2>
      {jobs.length === 0 ? (
        <Empty>{t('emp.noJobs')}</Empty>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-2 text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-3">{t('emp.col.title')}</th>
                <th className="px-4 py-3">{t('job.location')}</th>
                <th className="px-4 py-3 text-right">{t('emp.col.views')}</th>
                <th className="px-4 py-3 text-right">{t('emp.col.apps')}</th>
                <th className="px-4 py-3">{t('emp.col.posted')}</th>
                <th className="px-4 py-3 text-right">{t('emp.col.actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {jobs.map((job) => {
                const s = byId[String(job.id)]
                return (
                  <tr key={job.id} className="hover:bg-surface-2/60">
                    <td className="px-4 py-3 font-medium">
                      <Link to={`/jobs/${job.id}`} className="hover:text-indigo-600">
                        {job.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted">{job.location}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{job.views || 0}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      <Link to={`/employer/applicants?job=${job.id}`} className="font-semibold text-indigo-600 hover:underline">
                        {s?.applications || 0}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted">{timeAgo(job.postedAt, t)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Link to={`/edit/${job.id}`} title={t('common.edit')} className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-indigo-600">
                          <Pencil size={16} />
                        </Link>
                        <button onClick={() => remove(job)} title={t('common.delete')} className="rounded-md p-1.5 text-muted hover:bg-bad-soft hover:text-bad-ink">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
