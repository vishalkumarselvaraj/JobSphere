import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Building2, MapPin, Clock, Wallet, Briefcase, Pencil, Trash2, Eye, GraduationCap, Target, BookOpen,
  MessageCircleQuestion, ChevronDown, CircleCheck, Users,
} from 'lucide-react'
import { api, errorMessage } from '../services/api.js'
import { useT } from '../lib/prefs.jsx'
import { useAuth } from '../lib/auth.jsx'
import { useAppliedIds, useMatcher } from '../lib/hooks.js'
import { addRecent } from '../lib/local.js'
import { isFresherFriendly, timeAgo } from '../lib/jobs.js'
import { interviewQuestions, learnLink, skillLabel, canonical } from '../lib/skills.js'
import { TechTags, useExpLabel, MatchBadge, SaveButton } from '../components/JobCard.jsx'
import { Loading, ErrorBox, Card } from '../components/Status.jsx'
import ShareButtons from '../components/ShareButtons.jsx'
import ApplyModal from '../components/ApplyModal.jsx'

export default function JobDetails() {
  const { id } = useParams()
  const t = useT()
  const navigate = useNavigate()
  const expLabel = useExpLabel()
  const { user, isSeeker, isEmployer } = useAuth()
  const matcher = useMatcher()
  const { ids: appliedIds, refresh: refreshApplied } = useAppliedIds()
  const [job, setJob] = useState(null)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [applyOpen, setApplyOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const counted = useRef(null)

  useEffect(() => {
    setJob(null)
    setError('')
    api.jobs
      .get(id)
      .then((j) => {
        setJob(j)
        addRecent(j.id)
      })
      .catch((err) => setError(errorMessage(err)))
    // count one view per page visit (the ref stops React StrictMode double counting)
    if (counted.current !== id) {
      counted.current = id
      api.jobs.view(id).catch(() => {})
    }
  }, [id])

  const match = useMemo(() => (job ? matcher(job) : null), [job, matcher])
  const questions = useMemo(() => (job ? interviewQuestions(job) : []), [job])
  const applied = job && appliedIds.has(String(job.id))
  const canManage = isEmployer && job && (!job.employerId || job.employerId === user.id)

  const remove = async () => {
    if (!window.confirm(t('job.deleteConfirm'))) return
    setDeleting(true)
    try {
      await api.jobs.remove(id)
      navigate('/employer')
    } catch (err) {
      setError(errorMessage(err))
      setDeleting(false)
    }
  }

  const onApplied = () => {
    setApplyOpen(false)
    refreshApplied()
    setNotice(t('apply.success'))
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <ErrorBox message={error} />
      </div>
    )
  }
  if (!job) return <Loading />

  const haveSet = new Set((match?.matched || []).map(canonical))
  const highlight = new Set((job.technologies || []).filter((x) => haveSet.has(canonical(x))))

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/jobs" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-indigo-600">
        <ArrowLeft size={16} /> {t('job.back')}
      </Link>

      {notice && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-ok-soft p-4 text-sm text-ok-ink">
          <CircleCheck size={18} /> {notice}
          <Link to="/applications" className="ml-auto font-semibold underline">
            {t('nav.applications')}
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold sm:text-3xl">{job.title || job.profile}</h1>
                {job.company && (
                  <p className="mt-1 flex items-center gap-1.5 text-muted">
                    <Building2 size={16} /> {job.company}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted">
                  {isFresherFriendly(job) && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-info-soft px-2 py-0.5 font-medium text-info-ink">
                      <GraduationCap size={13} /> {t('job.fresher')}
                    </span>
                  )}
                  <span>{timeAgo(job.postedAt, t)}</span>
                  <span className="flex items-center gap-1">
                    <Eye size={13} /> {t('job.views', { n: job.views || 0 })}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <SaveButton id={job.id} withLabel />
                {canManage && (
                  <>
                    <Link to={`/edit/${job.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium hover:bg-surface-2">
                      <Pencil size={15} /> {t('common.edit')}
                    </Link>
                    <button
                      onClick={remove}
                      disabled={deleting}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-bad-ink/30 px-3 py-2 text-sm font-medium text-bad-ink hover:bg-bad-soft disabled:opacity-60"
                    >
                      <Trash2 size={15} /> {t('common.delete')}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-lg bg-surface-2 p-4 text-sm sm:grid-cols-4">
              <Info icon={MapPin} label={t('job.location')} value={job.location || '—'} />
              <Info icon={Briefcase} label={t('job.type')} value={job.jobType || '—'} />
              <Info icon={Clock} label={t('job.experience')} value={expLabel(job.experience)} />
              <Info icon={Wallet} label={t('job.salary')} value={job.salary || t('job.notDisclosed')} />
            </div>

            {job.profile && (
              <p className="mt-6 text-sm text-muted">
                {t('job.profile')}: <span className="font-medium capitalize text-ink-2">{job.profile}</span>
              </p>
            )}

            <h2 className="mt-6 text-lg font-semibold">{t('job.description')}</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-2">{job.description || '—'}</p>

            {job.technologies?.length > 0 && (
              <>
                <h2 className="mt-6 text-lg font-semibold">{t('job.skills')}</h2>
                <div className="mt-3">
                  <TechTags techs={job.technologies} highlight={highlight} />
                </div>
              </>
            )}

            <div className="mt-8 border-t border-line pt-5">
              <ShareButtons job={job} />
            </div>
          </Card>

          <Card className="p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <MessageCircleQuestion size={20} className="text-indigo-500" /> {t('job.interview')}
            </h2>
            <p className="mt-1 text-sm text-muted">{t('job.interviewHint')}</p>
            <div className="mt-4 space-y-2">
              {questions.map((g, i) => (
                <details key={g.skill} open={i === 0} className="group rounded-lg border border-line bg-surface-2/50 px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                    {g.skill} <span className="text-xs text-muted">({g.questions.length})</span>
                    <ChevronDown size={16} className="ml-auto text-muted transition group-open:rotate-180" />
                  </summary>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink-2">
                    {g.questions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card className="p-6">
            {canManage ? (
              <>
                <p className="text-sm text-muted">{t('job.yourJob')}</p>
                <Link
                  to={`/employer/applicants?job=${job.id}`}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
                >
                  <Users size={18} /> {t('job.applicants')}
                </Link>
              </>
            ) : isEmployer ? null : applied ? (
              <button disabled className="w-full rounded-lg bg-ok-soft px-4 py-2.5 font-semibold text-ok-ink">
                {t('job.applied')}
              </button>
            ) : isSeeker ? (
              <button onClick={() => setApplyOpen(true)} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700">
                {t('job.apply')}
              </button>
            ) : (
              <Link to="/login" state={{ from: `/jobs/${job.id}` }} className="block w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-center font-semibold text-white hover:bg-indigo-700">
                {t('job.loginToApply')}
              </Link>
            )}
          </Card>

          {!isEmployer && (
            <Card className="p-6">
              <h2 className="flex items-center gap-2 font-semibold">
                <Target size={18} className="text-indigo-500" /> {t('job.matchTitle')}
              </h2>
              {!user ? (
                <p className="mt-3 text-sm text-muted">{t('job.loginForMatch')}</p>
              ) : !match ? (
                <div className="mt-3 text-sm text-muted">
                  <p>{t('job.addSkills')}</p>
                  <Link to="/profile" className="mt-2 inline-block font-medium text-indigo-600 hover:underline">
                    {t('job.goProfile')}
                  </Link>
                </div>
              ) : (
                <div className="mt-4">
                  <ScoreRing score={match.score} />
                  <p className="mt-3 text-center text-sm text-muted">
                    {t('job.matchHint', { matched: match.matched.length, total: match.matched.length + match.missing.length })}
                  </p>
                  {match.matched.length > 0 && (
                    <div className="mt-4">
                      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">{t('job.youHave')}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {match.matched.map((s) => (
                          <span key={s} className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-medium text-ok-ink">
                            ✓ {skillLabel(s)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-4">
                    {match.missing.length === 0 ? (
                      <p className="rounded-lg bg-ok-soft p-3 text-sm text-ok-ink">{t('job.gapGreat')}</p>
                    ) : (
                      <>
                        <div className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted">
                          <BookOpen size={13} /> {t('job.missing')}
                        </div>
                        <ul className="space-y-1.5">
                          {match.missing.map((s) => (
                            <li key={s} className="flex items-center justify-between rounded-lg bg-surface-2 px-3 py-1.5 text-sm">
                              <span>{skillLabel(s)}</span>
                              <a href={learnLink(s)} target="_blank" rel="noreferrer" className="text-xs font-semibold text-indigo-600 hover:underline">
                                {t('job.learn')} →
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              )}
            </Card>
          )}
        </aside>
      </div>

      {applyOpen && <ApplyModal job={job} match={match} onClose={() => setApplyOpen(false)} onApplied={onApplied} />}
    </div>
  )
}

function ScoreRing({ score }) {
  const r = 42
  const c = 2 * Math.PI * r
  const color = score >= 75 ? '#10b981' : score >= 40 ? '#f59e0b' : '#ef4444'
  return (
    <div className="flex flex-col items-center">
      <svg width="110" height="110" viewBox="0 0 110 110" role="img" aria-label={`${score}%`}>
        <circle cx="55" cy="55" r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth="10" />
        <circle
          cx="55"
          cy="55"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
          transform="rotate(-90 55 55)"
        />
        <text x="55" y="61" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--color-ink)">
          {score}%
        </text>
      </svg>
      <MatchBadge score={score} />
    </div>
  )
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <Icon size={18} className="shrink-0 text-indigo-500" />
      <div>
        <div className="text-xs text-muted">{label}</div>
        <div className="font-medium text-ink">{value}</div>
      </div>
    </div>
  )
}
