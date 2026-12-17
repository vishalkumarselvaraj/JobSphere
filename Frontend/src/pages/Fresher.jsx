import { Lightbulb, GraduationCap } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useJobs, useMatcher } from '../lib/hooks.js'
import { isFresherFriendly, sortJobs } from '../lib/jobs.js'
import JobCard from '../components/JobCard.jsx'
import { Loading, ErrorBox, Empty, PageHeader, Card } from '../components/Status.jsx'

export default function Fresher() {
  const t = useT()
  const { jobs, loading, error, reload } = useJobs()
  const matcher = useMatcher()
  const list = sortJobs(jobs.filter(isFresherFriendly), 'newest')

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHeader title={t('fresher.title')} sub={t('fresher.sub')} />

      <Card className="mb-8 bg-info-soft p-6">
        <h2 className="flex items-center gap-2 font-semibold text-info-ink">
          <Lightbulb size={20} /> {t('fresher.tipsTitle')}
        </h2>
        <ol className="mt-3 grid gap-2 text-sm text-ink-2 sm:grid-cols-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <li key={n} className="flex gap-2">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">{n}</span>
              {t(`fresher.tip${n}`)}
            </li>
          ))}
        </ol>
      </Card>

      <h2 className="mb-4 flex items-center gap-2 text-xl font-bold">
        <GraduationCap size={22} className="text-indigo-500" /> {t('fresher.jobs')} ({list.length})
      </h2>
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : list.length === 0 ? (
        <Empty>{t('feed.noMatch')}</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((job) => (
            <JobCard key={job.id} job={job} match={matcher(job)} />
          ))}
        </div>
      )}
    </div>
  )
}
