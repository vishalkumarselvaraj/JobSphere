import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Briefcase, Menu, X, Plus, Moon, Sun, Languages, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../lib/auth.jsx'
import { usePrefs } from '../lib/prefs.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, isEmployer, isSeeker, logout } = useAuth()
  const { t, theme, toggleTheme, toggleLang } = usePrefs()
  const navigate = useNavigate()

  const links = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/jobs', label: t('nav.jobs') },
    { to: '/fresher', label: t('nav.fresher') },
    { to: '/insights', label: t('nav.insights') },
    ...(isSeeker
      ? [
          { to: '/applications', label: t('nav.applications') },
          { to: '/saved', label: t('nav.saved') },
        ]
      : []),
    ...(isEmployer
      ? [
          { to: '/employer', label: t('nav.dashboard') },
          { to: '/employer/applicants', label: t('nav.applicants') },
        ]
      : []),
    ...(!user ? [{ to: '/saved', label: t('nav.saved') }] : []),
  ]

  const linkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition ${
      isActive ? 'bg-accent-soft text-accent-ink' : 'text-muted hover:bg-surface-2 hover:text-ink'
    }`

  const close = () => setOpen(false)
  const doLogout = () => {
    logout()
    close()
    navigate('/')
  }

  const iconBtn = 'rounded-md p-2 text-muted hover:bg-surface-2 hover:text-ink'

  return (
    <header className="sticky top-0 z-[1000] border-b border-line bg-surface/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-ink" onClick={close}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">
            <Briefcase size={18} />
          </span>
          JobSphere
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button onClick={toggleLang} className={`${iconBtn} flex items-center gap-1 text-sm font-medium`} title="Language">
            <Languages size={18} /> <span className="hidden sm:inline">{t('nav.lang')}</span>
          </button>
          <button onClick={toggleTheme} className={iconBtn} title={t('nav.theme')} aria-label={t('nav.theme')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {isEmployer && (
              <Link to="/create" className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                <Plus size={16} /> {t('nav.postJob')}
              </Link>
            )}
            {user ? (
              <>
                {isSeeker && (
                  <NavLink to="/profile" className={linkClass} title={t('nav.profile')}>
                    <span className="flex items-center gap-1.5">
                      <UserRound size={16} /> {user.name.split(' ')[0]}
                    </span>
                  </NavLink>
                )}
                {isEmployer && <span className="px-2 text-sm text-muted">{user.name.split(' ')[0]}</span>}
                <button onClick={doLogout} className={iconBtn} title={t('nav.logout')} aria-label={t('nav.logout')}>
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={linkClass}>
                  {t('nav.login')}
                </NavLink>
                <Link to="/register" className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>

          <button className={`${iconBtn} lg:hidden`} onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-line bg-surface px-4 py-3 lg:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={close}>
              {l.label}
            </NavLink>
          ))}
          {isSeeker && (
            <NavLink to="/profile" className={linkClass} onClick={close}>
              {t('nav.profile')}
            </NavLink>
          )}
          {isEmployer && (
            <Link to="/create" onClick={close} className="mt-1 rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white">
              {t('nav.postJob')}
            </Link>
          )}
          {user ? (
            <button onClick={doLogout} className="mt-1 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium">
              {t('nav.logout')}
            </button>
          ) : (
            <div className="mt-1 grid grid-cols-2 gap-2">
              <Link to="/login" onClick={close} className="rounded-lg border border-line-strong px-4 py-2 text-center text-sm font-medium">
                {t('nav.login')}
              </Link>
              <Link to="/register" onClick={close} className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white">
                {t('nav.register')}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
