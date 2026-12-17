import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Home from './pages/Home.jsx'
import Feed from './pages/Feed.jsx'
import JobDetails from './pages/JobDetails.jsx'
import Create from './pages/Create.jsx'
import Edit from './pages/Edit.jsx'
import { Login, Register } from './pages/Auth.jsx'
import Profile from './pages/Profile.jsx'
import MyApplications from './pages/MyApplications.jsx'
import Saved from './pages/Saved.jsx'
import Fresher from './pages/Fresher.jsx'
import Insights from './pages/Insights.jsx'
import EmployerDashboard from './pages/EmployerDashboard.jsx'
import Applicants from './pages/Applicants.jsx'
import { DEMO_MODE } from './services/api.js'
import { useT } from './lib/prefs.jsx'

function NotFound() {
  const t = useT()
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-muted">{t('notfound.text')}</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
        {t('notfound.home')}
      </Link>
    </div>
  )
}

export default function App() {
  const t = useT()
  const seeker = (el) => <RequireAuth role="SEEKER">{el}</RequireAuth>
  const employer = (el) => <RequireAuth role="EMPLOYER">{el}</RequireAuth>

  return (
    <div className="flex min-h-screen flex-col">
      {DEMO_MODE && <div className="bg-warn-soft px-4 py-1.5 text-center text-xs text-warn-ink sm:text-sm">{t('demo.banner')}</div>}
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Feed />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/fresher" element={<Fresher />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={seeker(<Profile />)} />
          <Route path="/applications" element={seeker(<MyApplications />)} />
          <Route path="/employer" element={employer(<EmployerDashboard />)} />
          <Route path="/employer/applicants" element={employer(<Applicants />)} />
          <Route path="/create" element={employer(<Create />)} />
          <Route path="/edit/:id" element={employer(<Edit />)} />
          <Route path="/dashboard" element={employer(<EmployerDashboard />)} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-line bg-surface py-6 text-center text-sm text-muted">{t('footer.text')}</footer>
    </div>
  )
}
