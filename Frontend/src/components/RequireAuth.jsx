import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../lib/auth.jsx'
import { useT } from '../lib/prefs.jsx'
import { Loading } from './Status.jsx'

/** Shows children only for a logged-in user (optionally with a given role). */
export default function RequireAuth({ role, children }) {
  const { user, ready } = useAuth()
  const location = useLocation()
  const t = useT()
  if (!ready) return <Loading />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  if (role && user.role !== role) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center text-muted">
        {t('auth.needRole', { role: role === 'EMPLOYER' ? t('auth.employer') : t('auth.seeker') })}
      </div>
    )
  }
  return children
}
