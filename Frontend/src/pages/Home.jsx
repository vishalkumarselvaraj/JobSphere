import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Briefcase, Building2, MapPin, ArrowRight, Target, ListChecks, MessageCircleQuestion, GraduationCap } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useJobs, useMatcher } from '../lib/hooks.js'
import { useRecent } from '../lib/local.js'
import { sortJobs } from '../lib/jobs.js'
import JobCard from '../components/JobCard.jsx'
import { Loading } from '../components/Status.jsx'

export default function Home() {
  const t = useT()
  const [query, setQuery] = useState('')
  const { jobs, loading } = useJobs()
  const recentIds = useRecent()
  const matcher = useMatcher()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    navigate(query.trim() ? `/jobs?q=${encodeURIComponent(query.trim())}` : '/jobs')
  }

  const latest = useMemo(() => sortJobs(jobs, 'newest').slice(0, 6), [jobs])
  const recent = useMemo(() => recentIds.map((id) => jobs.find((j) => String(j.id) === id)).filter(Boolean), [recentIds, jobs])
  const companies = new Set(jobs.map((j) => j.company).filter(Boolean)).size
  const cities = new Set(jobs.map((j) => j.location).filter(Boolean)).size
  const examples = ['react jobs in chennai', 'fresher java', 'python above 7 lpa', 'remote', 'devops 3+ years']

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 text-center sm:pt-20">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{t('home.title')}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100">{t('home.subtitle')}</p>

          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-2xl gap-2 rounded-xl bg-white p-2 shadow-lg">
            <div className="flex flex-1 items-center gap-2 px-3 text-slate-400">
              <Search size={20} className="shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('home.placeholder')}
                className="w-full bg-transparent py-2 text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>
            <button className="rounded-lg bg-indigo-600 px-6 py-2 font-semibold text-white hover:bg-indigo-700">{t('common.search')}</button>
          </form>

          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm">
            <span className="text-indigo-200">{t('home.popular')}</span>
            {examples.map((p) => (
              <Link key={p} to={`/jobs?q=${encodeURIComponent(p)}`} className="rounded-full bg-white/15 px-3 py-0.5 hover:bg-white/25">
                {p}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-12 grid max-w-4xl gap-4 px-4 sm:grid-cols-3">
        {[
          { icon: Briefcase, value: jobs.length, label: t('home.openJobs') },
          { icon: Building2, value: companies, label: t('home.companies') },
          { icon: MapPin, value: cities, label: t('home.cities') },
        ].map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5 shadow-sm">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent-soft text-accent-ink">
              <Icon size={22} />
            </span>
            <div>
              <div className="text-2xl font-bold">{loading ? '–' : value}</div>
              <div className="text-sm text-muted">{label}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-12 grid max-w-6xl gap-4 px-4 md:grid-cols-3">
        {[
          { icon: Target, title: t('home.f1.title'), text: t('home.f1.text') },
          { icon: ListChecks, title: t('home.f2.title'), text: t('home.f2.text') },
          { icon: MessageCircleQuestion, title: t('home.f3.title'), text: t('home.f3.text') },
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-line bg-surface p-5">
            <Icon className="text-indigo-500" size={24} />
            <h3 className="mt-3 font-semibold">{title}</h3>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </div>
        ))}
      </section>

      {recent.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-14">
          <h2 className="mb-5 text-2xl font-bold">{t('home.recent')}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.slice(0, 3).map((job) => (
              <JobCard key={job.id} job={job} match={matcher(job)} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-bold">{t('home.latest')}</h2>
          <Link to="/jobs" className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500">
            {t('home.viewAll')} <ArrowRight size={16} />
          </Link>
        </div>
        {loading ? (
          <Loading />
        ) : latest.length === 0 ? (
          <p className="text-muted">{t('home.noJobs')}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((job) => (
              <JobCard key={job.id} job={job} match={matcher(job)} />
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-info-soft p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <GraduationCap className="mt-1 shrink-0 text-info-ink" size={32} />
            <div>
              <h3 className="text-lg font-bold text-info-ink">{t('home.fresherTitle')}</h3>
              <p className="text-sm text-ink-2">{t('home.fresherText')}</p>
            </div>
          </div>
          <Link to="/fresher" className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            {t('home.fresherCta')}
          </Link>
        </div>
      </section>
    </>
  )
}
