import { useT } from '../lib/prefs.jsx'
import { useJobs, useMatcher } from '../lib/hooks.js'
import { useSaved } from '../lib/local.js'
import JobCard from '../components/JobCard.jsx'
import { Loading, ErrorBox, Empty, PageHeader } from '../components/Status.jsx'

export default function Saved() {
  const t = useT()
  const { jobs, loading, error, reload } = useJobs()
  const { ids } = useSaved()
  const matcher = useMatcher()
  const saved = ids.map((id) => jobs.find((j) => String(j.id) === id)).filter(Boolean)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <PageHeader title={t('saved.title')} sub={t('saved.sub')} />
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : saved.length === 0 ? (
        <Empty>{t('saved.empty')}</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((job) => (
            <JobCard key={job.id} job={job} match={matcher(job)} />
          ))}
        </div>
      )}
    </div>
  )
}
