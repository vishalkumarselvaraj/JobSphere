import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobForm from '../components/JobForm.jsx'
import { ErrorBox, PageHeader } from '../components/Status.jsx'
import { api, errorMessage } from '../services/api.js'
import { useAuth } from '../lib/auth.jsx'
import { useT } from '../lib/prefs.jsx'

export default function Create() {
  const t = useT()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (job) => {
    setSaving(true)
    setError('')
    try {
      const created = await api.jobs.create(job)
      navigate(created?.id ? `/jobs/${created.id}` : '/employer')
    } catch (err) {
      setError(errorMessage(err))
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t('create.title')} sub={t('create.sub')} />
      {error && (
        <div className="mb-4">
          <ErrorBox message={error} />
        </div>
      )}
      <JobForm initial={{ company: user?.company || '' }} onSubmit={handleSubmit} submitLabel={t('create.submit')} saving={saving} />
    </div>
  )
}
