import { Link } from 'react-router-dom'
import { MapPin, Building2, Clock, Wallet, Heart, GraduationCap, Eye } from 'lucide-react'
import { useT } from '../lib/prefs.jsx'
import { useSaved } from '../lib/local.js'
import { isFresherFriendly, timeAgo } from '../lib/jobs.js'
import { skillLabel } from '../lib/skills.js'

export function TechTags({ techs = [], max, highlight }) {
  const list = max ? techs.slice(0, max) : techs
  return (
    <div className="flex flex-wrap gap-1.5">
      {list.map((tech) => {
        const have = highlight?.has(tech)
        return (
          <span
            key={tech}
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${have ? 'bg-ok-soft text-ok-ink' : 'bg-accent-soft text-accent-ink'}`}
          >
            {skillLabel(tech)}
          </span>
        )
      })}
      {max && techs.length > max && <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs text-muted">+{techs.length - max}</span>}
    </div>
  )
}

export function useExpLabel() {
  const t = useT()
  return (exp) => {
    const n = Number(exp) || 0
    return n === 0 ? t('exp.fresher') : t('exp.years', { n })
  }
}

export function MatchBadge({ score, large }) {
  const t = useT()
  if (score == null) return null
  const cls = score >= 75 ? 'bg-ok-soft text-ok-ink' : score >= 40 ? 'bg-warn-soft text-warn-ink' : 'bg-bad-soft text-bad-ink'
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md font-semibold ${cls} ${large ? 'px-3 py-1 text-base' : 'px-2 py-0.5 text-xs'}`}>
      {t('job.match', { n: score })}
    </span>
  )
}

export function SaveButton({ id, withLabel }) {
  const t = useT()
  const { isSaved, toggle } = useSaved()
  const saved = isSaved(id)
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(id)
      }}
      aria-pressed={saved}
      aria-label={saved ? t('job.saved') : t('job.save')}
      className={`inline-flex items-center gap-1.5 rounded-lg p-2 text-sm font-medium transition hover:bg-surface-2 ${
        saved ? 'text-rose-500' : 'text-muted'
      } ${withLabel ? 'border border-line-strong px-3' : ''}`}
    >
      <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
      {withLabel && (saved ? t('job.saved') : t('job.save'))}
    </button>
  )
}

export default function JobCard({ job, match }) {
  const t = useT()
  const expLabel = useExpLabel()
  return (
    <article className="group relative flex flex-col rounded-xl border border-line bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-ink group-hover:text-indigo-600">
            {/* the ::after makes the whole card clickable */}
            <Link to={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:rounded-xl focus:outline-none">
              {job.title || job.profile}
            </Link>
          </h3>
          {job.company && (
            <p className="mt-0.5 flex items-center gap-1 text-sm text-muted">
              <Building2 size={14} /> {job.company}
            </p>
          )}
        </div>
        <div className="relative z-10">
          <SaveButton id={job.id} />
        </div>
      </div>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {job.jobType && <span className="rounded-md bg-ok-soft px-2 py-0.5 text-xs font-medium text-ok-ink">{job.jobType}</span>}
        {isFresherFriendly(job) && (
          <span className="inline-flex items-center gap-1 rounded-md bg-info-soft px-2 py-0.5 text-xs font-medium text-info-ink">
            <GraduationCap size={13} /> {t('job.fresher')}
          </span>
        )}
        {match && <MatchBadge score={match.score} />}
      </div>

      {job.description && <p className="mt-3 line-clamp-2 text-sm text-muted">{job.description}</p>}

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {job.location && (
          <span className="flex items-center gap-1">
            <MapPin size={14} /> {job.location}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Clock size={14} /> {expLabel(job.experience)}
        </span>
        {job.salary && (
          <span className="flex items-center gap-1">
            <Wallet size={14} /> {job.salary}
          </span>
        )}
      </div>

      <div className="mt-4">
        <TechTags techs={job.technologies} max={4} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs text-muted">
        <span>{timeAgo(job.postedAt, t)}</span>
        <span className="flex items-center gap-1">
          <Eye size={13} /> {t('job.views', { n: job.views || 0 })}
        </span>
      </div>
    </article>
  )
}
