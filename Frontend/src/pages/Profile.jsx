import { useMemo, useState } from 'react'
import { FileText, Upload, X, Sparkles, CircleCheck } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { useT } from '../lib/prefs.jsx'
import { useJobs } from '../lib/hooks.js'
import { api, errorMessage, openResume } from '../services/api.js'
import { canonical, extractSkills, skillLabel } from '../lib/skills.js'
import { readPdfText } from '../lib/resume.js'
import { ErrorBox, PageHeader, Card } from '../components/Status.jsx'

export default function Profile() {
  const t = useT()
  const { user, setUser } = useAuth()
  const { jobs } = useJobs()
  const [name, setName] = useState(user.name)
  const [skills, setSkills] = useState(user.skills || [])
  const [skillInput, setSkillInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [reading, setReading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const addSkills = (list) => setSkills((cur) => [...new Set([...cur, ...list.map((s) => canonical(s)).filter(Boolean)])])

  // most requested skills the user does not have yet
  const suggestions = useMemo(() => {
    const count = {}
    jobs.forEach((j) => (j.technologies || []).forEach((s) => (count[canonical(s)] = (count[canonical(s)] || 0) + 1)))
    const have = new Set(skills.map(canonical))
    return Object.entries(count)
      .filter(([s]) => !have.has(s))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([s]) => s)
  }, [jobs, skills])

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf' || file.size > 2 * 1024 * 1024) return setError(t('profile.pdfOnly'))
    setError('')
    setNotice('')
    setReading(true)
    try {
      // 1. read skills from the PDF in the browser
      let found = []
      try {
        const text = await readPdfText(file)
        const allTechs = jobs.flatMap((j) => j.technologies || [])
        found = extractSkills(text, allTechs)
      } catch (err) {
        // scanned/image PDF - skip skill extraction
        console.warn('Could not read resume text:', err)
      }
      // 2. upload the file
      const updated = await api.resume.upload(file)
      setUser(updated)
      if (found.length) {
        addSkills(found)
        setNotice(t('profile.extracted', { n: found.length }))
      }
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setReading(false)
    }
  }

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const updated = await api.auth.updateMe({ name, skills })
      setUser(updated)
      setSkills(updated.skills || [])
      setNotice(t('profile.saved'))
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t('profile.title')} sub={t('profile.sub')} />

      {notice && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-ok-soft p-4 text-sm text-ok-ink">
          <CircleCheck size={18} /> {notice}
        </div>
      )}
      {error && (
        <div className="mb-4">
          <ErrorBox message={error} />
        </div>
      )}

      <Card className="p-6">
        <h2 className="font-semibold">{t('profile.resume')}</h2>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {user.resumeName ? (
            <button onClick={() => openResume(user.resumeFileId)} className="flex min-w-0 items-center gap-2 text-left text-sm text-indigo-600 hover:underline">
              <FileText size={18} className="shrink-0" />
              <span className="truncate">
                {t('profile.current')} {user.resumeName}
              </span>
            </button>
          ) : (
            <p className="text-sm text-muted">{t('profile.none')}</p>
          )}
          <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            <Upload size={16} /> {reading ? t('profile.reading') : user.resumeName ? t('profile.replace') : t('profile.upload')}
            <input type="file" accept="application/pdf" className="hidden" onChange={onFile} disabled={reading} />
          </label>
        </div>
      </Card>

      <Card className="mt-6 p-6">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('profile.name')}</span>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <h2 className="mt-6 font-semibold">{t('profile.skills')}</h2>
        <p className="text-sm text-muted">{t('profile.skillsHint')}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {skills.map((s) => (
            <button
              key={s}
              onClick={() => setSkills((cur) => cur.filter((x) => x !== s))}
              className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-ink hover:opacity-80"
            >
              {skillLabel(s)} <X size={13} />
            </button>
          ))}
        </div>
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault()
            if (skillInput.trim()) addSkills(skillInput.split(','))
            setSkillInput('')
          }}
        >
          <input className="input" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder={t('profile.skillPh')} />
        </form>

        {suggestions.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted">
              <Sparkles size={13} /> {t('profile.suggest')}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button key={s} onClick={() => addSkills([s])} className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs text-ink-2 hover:bg-surface-2">
                  + {skillLabel(s)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button onClick={save} disabled={busy} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {busy ? t('common.saving') : t('common.save')}
          </button>
        </div>
      </Card>
    </div>
  )
}
