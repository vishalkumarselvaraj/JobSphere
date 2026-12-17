import { useState } from 'react'
import { JOB_TYPES } from '../lib/jobs.js'
import { useT } from '../lib/prefs.jsx'

const empty = {
  title: '',
  company: '',
  profile: '',
  location: '',
  jobType: 'Full Time',
  experience: 0,
  salary: '',
  description: '',
  technologies: [],
}

function Field({ label, required, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-ink-2">
        {label} {required && <span className="text-bad-ink">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  )
}

export default function JobForm({ initial, onSubmit, submitLabel, saving = false }) {
  const t = useT()
  const [form, setForm] = useState({ ...empty, ...initial })
  const [techText, setTechText] = useState((initial?.technologies || []).join(', '))
  const [error, setError] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return setError(t('form.err.title'))
    if (!String(form.company || '').trim()) return setError(t('form.err.company'))
    const experience = Number(form.experience)
    if (Number.isNaN(experience) || experience < 0) return setError(t('form.err.exp'))
    setError('')
    const technologies = [...new Set(techText.split(',').map((x) => x.trim().toLowerCase()).filter(Boolean))]
    onSubmit({
      ...form,
      title: form.title.trim(),
      company: form.company.trim(),
      profile: form.profile.trim() || form.title.trim().toLowerCase(),
      location: form.location.trim(),
      salary: form.salary.trim(),
      description: form.description.trim(),
      experience,
      technologies,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border border-line bg-surface p-6 shadow-sm">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t('form.title')} required>
          <input className="input" value={form.title} onChange={set('title')} placeholder="e.g. Java Full Stack Developer" />
        </Field>
        <Field label={t('form.company')} required>
          <input className="input" value={form.company} onChange={set('company')} placeholder="e.g. Tech Solutions Pvt Ltd" />
        </Field>
        <Field label={t('form.profile')}>
          <input className="input" value={form.profile} onChange={set('profile')} placeholder="e.g. backend developer" />
        </Field>
        <Field label={t('form.location')}>
          <input className="input" value={form.location} onChange={set('location')} placeholder="e.g. Chennai" />
        </Field>
        <Field label={t('form.type')}>
          <select className="input" value={form.jobType} onChange={set('jobType')}>
            {JOB_TYPES.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </Field>
        <Field label={t('form.exp')}>
          <input type="number" min="0" max="50" className="input" value={form.experience} onChange={set('experience')} />
        </Field>
        <Field label={t('form.salary')}>
          <input className="input" value={form.salary} onChange={set('salary')} placeholder="e.g. 6-10 LPA" />
        </Field>
        <Field label={t('form.techs')} hint={t('form.techsHint')}>
          <input className="input" value={techText} onChange={(e) => setTechText(e.target.value)} />
        </Field>
      </div>

      <Field label={t('form.desc')}>
        <textarea rows={5} className="input" value={form.description} onChange={set('description')} placeholder={t('form.descPh')} />
      </Field>

      {error && <p className="rounded-lg bg-bad-soft px-3 py-2 text-sm text-bad-ink">{error}</p>}

      <div className="flex justify-end">
        <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {saving ? t('common.saving') : submitLabel}
        </button>
      </div>
    </form>
  )
}
