import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, List, Map as MapIcon, Sparkles } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useAuth } from '../lib/auth.jsx'
import { useJobs, useMatcher } from '../lib/hooks.js'
import { JOB_TYPES, parseQuery, filterJobs, sortJobs } from '../lib/jobs.js'
import JobCard from '../components/JobCard.jsx'
import { Loading, ErrorBox, Empty } from '../components/Status.jsx'

const JobsMap = lazy(() => import('../components/JobsMap.jsx'))

const EXP_OPTIONS = { '': null, '0-1': [0, 1], '2-4': [2, 4], '5+': [5, null] }

export default function Feed() {
  const t = useT()
  const { isSeeker } = useAuth()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [input, setInput] = useState(q)
  const [location, setLocation] = useState('')
  const [jobType, setJobType] = useState('')
  const [exp, setExp] = useState('')
  const [minSalary, setMinSalary] = useState('')
  const [fresher, setFresher] = useState(false)
  const [sort, setSort] = useState('newest')
  const [view, setView] = useState('list')
  const { jobs, loading, error, reload } = useJobs()
  const matcher = useMatcher()

  useEffect(() => setInput(q), [q])

  const locations = useMemo(() => [...new Set(jobs.map((j) => j.location).filter(Boolean))].sort(), [jobs])
  const parsed = useMemo(() => parseQuery(q, locations), [q, locations])

  // dropdowns override what was understood from the text
  const filters = useMemo(() => {
    const [eMin, eMax] = EXP_OPTIONS[exp] || [parsed.minExp, parsed.maxExp]
    return {
      tokens: parsed.tokens,
      location: location || parsed.location,
      jobType: jobType || parsed.jobType,
      minExp: exp ? eMin : parsed.minExp,
      maxExp: exp ? eMax : parsed.maxExp,
      minSalary: minSalary ? Number(minSalary) : parsed.minSalary,
      fresher: fresher || parsed.fresher,
    }
  }, [parsed, location, jobType, exp, minSalary, fresher])

  const results = useMemo(() => {
    const list = filterJobs(jobs, filters)
    return sortJobs(list, sort, (j) => matcher(j)?.score)
  }, [jobs, filters, sort, matcher])

  const chips = []
  if (parsed.location) chips.push([t('chip.location'), parsed.location])
  if (parsed.jobType) chips.push([t('chip.type'), parsed.jobType])
  if (parsed.fresher) chips.push([t('chip.fresher'), '✓'])
  if (parsed.minExp != null && parsed.maxExp != null && !parsed.fresher) chips.push([t('chip.exp'), t('chip.range', { a: parsed.minExp, b: parsed.maxExp })])
  else if (parsed.minExp != null) chips.push([t('chip.exp'), t('chip.from', { n: parsed.minExp })])
  else if (parsed.maxExp != null && !parsed.fresher) chips.push([t('chip.exp'), t('chip.upTo', { n: parsed.maxExp })])
  if (parsed.minSalary != null) chips.push([t('chip.salary'), t('chip.salaryMin', { n: parsed.minSalary })])
  if (parsed.tokens.length) chips.push([t('chip.keywords'), parsed.tokens.join(', ')])

  const submit = (e) => {
    e.preventDefault()
    setParams(input.trim() ? { q: input.trim() } : {})
  }

  const clear = () => {
    setInput('')
    setLocation('')
    setJobType('')
    setExp('')
    setMinSalary('')
    setFresher(false)
    setParams({})
  }

  const hasFilters = q || location || jobType || exp || minSalary || fresher

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">{t('feed.title')}</h1>
      <p className="mt-1 text-muted">{t('feed.subtitle')}</p>

      <div className="mt-6 rounded-xl border border-line bg-surface p-4 shadow-sm">
        <form onSubmit={submit} className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
            <Search size={18} className="shrink-0 text-muted" />
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t('feed.placeholder')} className="w-full bg-transparent py-2.5 text-sm outline-none" />
          </div>
          <button className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">{t('common.search')}</button>
        </form>

        {chips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="flex items-center gap-1 font-medium text-accent-ink">
              <Sparkles size={14} /> {t('feed.understood')}
            </span>
            {chips.map(([k, v]) => (
              <span key={k} className="rounded-full bg-accent-soft px-2.5 py-1 text-accent-ink">
                <span className="opacity-70">{k}:</span> <b>{v}</b>
              </span>
            ))}
          </div>
        )}

        <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-6">
          <select className="input" value={location} onChange={(e) => setLocation(e.target.value)} aria-label={t('chip.location')}>
            <option value="">{t('feed.allLocations')}</option>
            {locations.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
          <select className="input" value={jobType} onChange={(e) => setJobType(e.target.value)} aria-label={t('chip.type')}>
            <option value="">{t('feed.allTypes')}</option>
            {JOB_TYPES.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select className="input" value={exp} onChange={(e) => setExp(e.target.value)} aria-label={t('chip.exp')}>
            <option value="">{t('feed.anyExp')}</option>
            <option value="0-1">{t('feed.exp01')}</option>
            <option value="2-4">{t('feed.exp24')}</option>
            <option value="5+">{t('feed.exp5')}</option>
          </select>
          <select className="input" value={minSalary} onChange={(e) => setMinSalary(e.target.value)} aria-label={t('chip.salary')}>
            <option value="">{t('feed.anySalary')}</option>
            {[3, 5, 8, 10, 15].map((n) => (
              <option key={n} value={n}>
                {t('feed.salaryMin', { n })}
              </option>
            ))}
          </select>
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)} aria-label={t('feed.sortBy')}>
            {['newest', 'salary', 'expLow', 'expHigh', 'popular', ...(isSeeker ? ['match'] : [])].map((s) => (
              <option key={s} value={s}>
                {t('feed.sortBy')}: {t(`feed.sort.${s}`)}
              </option>
            ))}
          </select>
          <label className="flex items-center gap-2 rounded-lg border border-line-strong px-3 py-2 text-sm">
            <input type="checkbox" checked={fresher} onChange={(e) => setFresher(e.target.checked)} className="accent-indigo-600" />
            {t('feed.fresherOnly')}
          </label>
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <Loading />
        ) : error ? (
          <ErrorBox message={error} onRetry={reload} />
        ) : (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
              <div className="flex items-center gap-3">
                <span>{t('feed.found', { n: results.length })}</span>
                {hasFilters && (
                  <button onClick={clear} className="font-medium text-indigo-600 hover:text-indigo-500">
                    {t('common.clear')}
                  </button>
                )}
              </div>
              <div className="flex rounded-lg border border-line-strong p-0.5">
                {[
                  ['list', List, t('feed.list')],
                  ['map', MapIcon, t('feed.map')],
                ].map(([v, Icon, label]) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium ${view === v ? 'bg-indigo-600 text-white' : 'text-muted hover:text-ink'}`}
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>
            </div>
            {results.length === 0 ? (
              <Empty>{t('feed.noMatch')}</Empty>
            ) : view === 'map' ? (
              <Suspense fallback={<Loading />}>
                <JobsMap jobs={results} />
              </Suspense>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((job) => (
                  <JobCard key={job.id} job={job} match={matcher(job)} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
