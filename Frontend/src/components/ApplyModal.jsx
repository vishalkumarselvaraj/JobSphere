import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, FileText, Upload } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useAuth } from '../lib/auth.jsx'
import { api, errorMessage } from '../services/api.js'
import { MatchBadge } from './JobCard.jsx'
import { ErrorBox } from './Status.jsx'

export default function ApplyModal({ job, match, onClose, onApplied }) {
  const t = useT()
  const { user, setUser } = useAuth()
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const upload = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.type !== 'application/pdf' || file.size > 2 * 1024 * 1024) return setError(t('profile.pdfOnly'))
    setUploading(true)
    setError('')
    try {
      setUser(await api.resume.upload(file))
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setUploading(false)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const app = await api.apps.apply({ jobId: job.id, coverNote: note, matchScore: match?.score ?? 0 })
      onApplied(app)
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[2000] grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl border border-line bg-surface p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">{t('apply.title', { title: job.title })}</h2>
            <p className="text-sm text-muted">{job.company}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-muted hover:bg-surface-2" aria-label={t('common.close')}>
            <X size={20} />
          </button>
        </div>

        {match && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <MatchBadge score={match.score} />
            <span className="text-muted">{t('job.matchHint', { matched: match.matched.length, total: match.matched.length + match.missing.length })}</span>
          </div>
        )}

        <div className="mb-4">
          <div className="mb-1 text-sm font-medium text-ink-2">{t('apply.resume')}</div>
          {user?.resumeName ? (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-surface-2 px-3 py-2 text-sm">
              <span className="flex min-w-0 items-center gap-2">
                <FileText size={16} className="shrink-0 text-indigo-500" />
                <span className="truncate">{user.resumeName}</span>
              </span>
              <label className="cursor-pointer text-xs font-medium text-indigo-600 hover:underline">
                {t('profile.replace')}
                <input type="file" accept="application/pdf" className="hidden" onChange={upload} />
              </label>
            </div>
          ) : (
            <div className="rounded-lg bg-warn-soft p-3 text-sm text-warn-ink">
              <p>{t('apply.noResume')}</p>
              <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-surface px-3 py-1.5 font-medium text-ink ring-1 ring-line-strong">
                <Upload size={15} /> {uploading ? t('common.loading') : t('apply.uploadResume')}
                <input type="file" accept="application/pdf" className="hidden" onChange={upload} disabled={uploading} />
              </label>
            </div>
          )}
        </div>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('apply.cover')}</span>
          <textarea rows={4} maxLength={1000} className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('apply.coverPh')} />
        </label>

        {error && (
          <div className="mt-4">
            <ErrorBox message={error} />
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3">
          <Link to="/profile" className="text-sm text-indigo-600 hover:underline">
            {t('nav.profile')}
          </Link>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-line-strong px-4 py-2 text-sm font-medium hover:bg-surface-2">
              {t('common.cancel')}
            </button>
            <button disabled={busy || uploading} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
              {busy ? t('apply.submitting') : t('apply.submit')}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
