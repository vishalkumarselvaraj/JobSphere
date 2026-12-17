import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import JobForm from '../components/JobForm.jsx'
import { Loading, ErrorBox, PageHeader } from '../components/Status.jsx'
import { api, errorMessage } from '../services/api.js'
import { useT } from '../lib/prefs.jsx'

export default function Edit() {
  const t = useT()
  const { id } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.jobs
      .get(id)
      .then(setJob)
      .catch((err) => setError(errorMessage(err)))
  }, [id])

  const handleSubmit = async (data) => {
    setSaving(true)
    setError('')
    try {
      await api.jobs.update({ ...data, id: job.id })
      navigate(`/jobs/${job.id}`)
    } catch (err) {
      setError(errorMessage(err))
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageHeader title={t('edit.title')} sub={t('edit.sub')} />
      {error && (
        <div className="mb-4">
          <ErrorBox message={error} />
        </div>
      )}
      {job ? <JobForm initial={job} onSubmit={handleSubmit} submitLabel={t('edit.submit')} saving={saving} /> : !error && <Loading />}
    </div>
  )
}
