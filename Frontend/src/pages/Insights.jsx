import { useMemo } from 'react'
import { useT } from '../lib/prefs.jsx'
import { useJobs } from '../lib/hooks.js'
import { parseSalary } from '../lib/jobs.js'
import { canonical, skillLabel } from '../lib/skills.js'
import BarList from '../components/BarList.jsx'
import { Loading, ErrorBox, PageHeader, Card } from '../components/Status.jsx'

function averageBy(jobs, keyOf) {
  const groups = {}
  for (const j of jobs) {
    const s = parseSalary(j.salary)
    const key = keyOf(j)
    if (!s || !key) continue
    ;(groups[key] ||= []).push(s.mid)
  }
  return Object.entries(groups)
    .map(([label, values]) => ({ label, value: Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10, count: values.length }))
    .sort((a, b) => b.value - a.value)
}

export default function Insights() {
  const t = useT()
  const { jobs, loading, error, reload } = useJobs()

  const data = useMemo(() => {
    const withCount = (rows) => rows.map((r) => ({ ...r, detail: t('insights.jobs', { n: r.count }) }))
    const byCity = withCount(averageBy(jobs, (j) => j.location))
    const byRole = withCount(averageBy(jobs, (j) => j.title)).slice(0, 8)
    const expBucket = (j) => {
      const e = Number(j.experience) || 0
      return e <= 1 ? '0–1 yrs' : e <= 3 ? '2–3 yrs' : e <= 5 ? '4–5 yrs' : '6+ yrs'
    }
    const order = ['0–1 yrs', '2–3 yrs', '4–5 yrs', '6+ yrs']
    const byExp = withCount(averageBy(jobs, expBucket)).sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label))
    const skillCount = {}
    jobs.forEach((j) => (j.technologies || []).forEach((s) => (skillCount[canonical(s)] = (skillCount[canonical(s)] || 0) + 1)))
    const skills = Object.entries(skillCount)
      .map(([s, n]) => ({ label: skillLabel(s), value: n }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
    return { byCity, byRole, byExp, skills }
  }, [jobs, t])

  const lpa = (v) => t('insights.lpa', { n: v })

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeader title={t('insights.title')} sub={t('insights.sub')} />
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorBox message={error} onRetry={reload} />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="mb-4 font-semibold">{t('insights.byCity')}</h2>
              <BarList rows={data.byCity} format={lpa} />
            </Card>
            <Card className="p-6">
              <h2 className="mb-4 font-semibold">{t('insights.byExp')}</h2>
              <BarList rows={data.byExp} format={lpa} />
            </Card>
            <Card className="p-6">
              <h2 className="mb-4 font-semibold">{t('insights.byRole')}</h2>
              <BarList rows={data.byRole} format={lpa} />
            </Card>
            <Card className="p-6">
              <h2 className="mb-4 font-semibold">{t('insights.topSkills')}</h2>
              <BarList rows={data.skills} format={(v) => t('insights.jobs', { n: v })} />
            </Card>
          </div>
          <p className="mt-4 text-xs text-muted">{t('insights.note')}</p>
        </>
      )}
    </div>
  )
}
