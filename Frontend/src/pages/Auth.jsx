import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, UserRound } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { useT } from '../lib/prefs.jsx'
import { errorMessage } from '../services/api.js'
import { ErrorBox } from '../components/Status.jsx'

function Shell({ title, sub, children }) {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-muted">{sub}</p>
      <div className="mt-6 rounded-2xl border border-line bg-surface p-6 shadow-sm">{children}</div>
    </div>
  )
}

function homeFor(user) {
  return user.role === 'EMPLOYER' ? '/employer' : '/jobs'
}

export function Login() {
  const t = useT()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const doLogin = async (mail, pass) => {
    setBusy(true)
    setError('')
    try {
      const user = await login(mail, pass)
      navigate(location.state?.from || homeFor(user), { replace: true })
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <Shell title={t('auth.loginTitle')} sub={t('auth.loginSub')}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          doLogin(email, password)
        }}
      >
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.email')}</span>
          <input className="input" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.password')}</span>
          <input className="input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && <ErrorBox message={error} />}
        <button disabled={busy} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {busy ? t('common.loading') : t('auth.submitLogin')}
        </button>
      </form>

      <div className="mt-6 border-t border-line pt-5">
        <p className="mb-2 text-sm text-muted">{t('auth.demo')}</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => doLogin('seeker@jobsphere.dev', 'password123')}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium hover:bg-surface-2"
          >
            <UserRound size={16} /> {t('auth.demoSeeker')}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => doLogin('employer@jobsphere.dev', 'password123')}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium hover:bg-surface-2"
          >
            <Briefcase size={16} /> {t('auth.demoEmployer')}
          </button>
        </div>
      </div>

      <p className="mt-5 text-center text-sm text-muted">
        {t('auth.noAccount')}{' '}
        <Link to="/register" state={location.state} className="font-semibold text-indigo-600 hover:underline">
          {t('nav.register')}
        </Link>
      </p>
    </Shell>
  )
}

export function Register() {
  const t = useT()
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'SEEKER', company: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const user = await register(form)
      navigate(location.state?.from || (user.role === 'SEEKER' ? '/profile' : '/employer'), { replace: true })
    } catch (err) {
      setError(errorMessage(err))
      setBusy(false)
    }
  }

  return (
    <Shell title={t('auth.registerTitle')} sub={t('auth.registerSub')}>
      <form className="space-y-4" onSubmit={submit}>
        <div>
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.iam')}</span>
          <div className="grid grid-cols-2 gap-2">
            {[
              ['SEEKER', UserRound, t('auth.seeker')],
              ['EMPLOYER', Briefcase, t('auth.employer')],
            ].map(([role, Icon, label]) => (
              <button
                key={role}
                type="button"
                onClick={() => setForm((f) => ({ ...f, role }))}
                aria-pressed={form.role === role}
                className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium ${
                  form.role === role ? 'border-indigo-500 bg-accent-soft text-accent-ink' : 'border-line-strong text-muted hover:bg-surface-2'
                }`}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.name')}</span>
          <input className="input" required autoComplete="name" value={form.name} onChange={set('name')} />
        </label>
        {form.role === 'EMPLOYER' && (
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.company')}</span>
            <input className="input" required autoComplete="organization" value={form.company} onChange={set('company')} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.email')}</span>
          <input className="input" type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-ink-2">{t('auth.password')}</span>
          <input className="input" type="password" required minLength={6} autoComplete="new-password" value={form.password} onChange={set('password')} />
        </label>
        {error && <ErrorBox message={error} />}
        <button disabled={busy} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {busy ? t('common.loading') : t('auth.submitRegister')}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-muted">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" state={location.state} className="font-semibold text-indigo-600 hover:underline">
          {t('nav.login')}
        </Link>
      </p>
    </Shell>
  )
}
