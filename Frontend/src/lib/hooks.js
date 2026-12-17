import { useCallback, useEffect, useMemo, useState } from 'react'
import { api, errorMessage } from '../services/api.js'
import { useAuth } from './auth.jsx'
import { matchJob } from './skills.js'

/** Generic loader: const { data, loading, error, reload, setData } = useLoad(() => api.x()) */
export function useLoad(fn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const load = useCallback(fn, deps)

  const reload = useCallback(() => {
    setLoading(true)
    setError('')
    return Promise.resolve()
      .then(load)
      .then((d) => setData(d))
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false))
  }, [load])

  useEffect(() => {
    reload()
  }, [reload])

  return { data, loading, error, reload, setData }
}

export function useJobs() {
  const res = useLoad(() => api.jobs.list(), [])
  return { ...res, jobs: res.data || [] }
}

/** Returns a function job -> {score, matched, missing} for a logged-in seeker (else null). */
export function useMatcher() {
  const { user, isSeeker } = useAuth()
  const skills = useMemo(() => (isSeeker ? user?.skills || [] : null), [isSeeker, user])
  return useCallback((job) => (skills && skills.length ? matchJob(skills, job) : null), [skills])
}

/** Set of job ids the logged-in seeker has applied to. */
export function useAppliedIds() {
  const { isSeeker } = useAuth()
  const [ids, setIds] = useState(new Set())
  const refresh = useCallback(() => {
    if (!isSeeker) return setIds(new Set())
    api.apps
      .mine()
      .then((apps) => setIds(new Set(apps.map((a) => String(a.jobId)))))
      .catch(() => {})
  }, [isSeeker])
  useEffect(() => {
    refresh()
  }, [refresh])
  return { ids, refresh }
}
