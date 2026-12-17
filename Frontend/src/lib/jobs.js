// Helpers for job data: salary parsing, smart search, filtering, sorting.
import { canonical } from './skills.js'

export const JOB_TYPES = ['Full Time', 'Part Time', 'Internship', 'Contract', 'Remote']

/** "6-10 LPA" -> { min: 6, max: 10, mid: 8 } (lakhs per annum). */
export function parseSalary(text) {
  const nums = String(text || '').match(/\d+(\.\d+)?/g)
  if (!nums) return null
  const values = nums.map(Number).slice(0, 2)
  const min = Math.min(...values)
  const max = Math.max(...values)
  return { min, max, mid: (min + max) / 2 }
}

export function isFresherFriendly(job) {
  return (Number(job?.experience) || 0) <= 1 || job?.jobType === 'Internship'
}

/** Relative time; t is the translate function. */
export function timeAgo(date, t) {
  if (!date) return ''
  const diff = (Date.now() - new Date(date).getTime()) / 1000
  if (diff < 3600) return t('ago.justNow')
  if (diff < 86400) return t('ago.hours', { n: Math.floor(diff / 3600) })
  const days = Math.floor(diff / 86400)
  if (days < 30) return t('ago.days', { n: days })
  return t('ago.months', { n: Math.floor(days / 30) })
}

const CITY_ALIASES = { bengaluru: 'bangalore', gurugram: 'gurgaon', bombay: 'mumbai', madras: 'chennai', trichy: 'tiruchirappalli' }
const STOPWORDS = new Set(
  'jobs job in at near for with of the a an and or experience exp exps years year yrs yr openings opening vacancy vacancies role roles position positions looking find me show i want need any all opportunities opportunity work company companies salary lpa lakh lakhs above over minimum min more than least who where which'.split(' '),
)

/**
 * Natural-language search.
 * "react jobs in chennai 2 years above 5 lpa" ->
 * { tokens: ['react'], location: 'Chennai', maxExp: 2, minSalary: 5, ... }
 */
export function parseQuery(query, knownLocations = []) {
  let q = ' ' + String(query || '').toLowerCase().replace(/[,;]/g, ' ') + ' '
  const result = { tokens: [], location: '', minExp: null, maxExp: null, fresher: false, jobType: '', minSalary: null }
  const take = (re, fn) => {
    q = q.replace(re, (...m) => {
      fn(m)
      return ' '
    })
  }

  take(/\b(freshers?|entry[ -]level|no experience|graduates?)\b/g, () => (result.fresher = true))
  take(/\b(internships?|interns?)\b/g, () => (result.jobType = 'Internship'))
  take(/\b(part[ -]?time)\b/g, () => (result.jobType = 'Part Time'))
  take(/\b(full[ -]?time)\b/g, () => (result.jobType = 'Full Time'))
  take(/\b(contract|freelance)\b/g, () => (result.jobType = 'Contract'))
  take(/\b(remote|work from home|wfh)\b/g, () => (result.jobType = 'Remote'))

  // salary: "above 5 lpa", "8+ lpa", "10 lakhs"
  take(/(?:above|over|min(?:imum)?|more than|at least)?\s*(\d+(?:\.\d+)?)\s*\+?\s*(?:lpa|lakhs?|l\b)/g, (m) => (result.minSalary = Number(m[1])))
  // experience range "2-4 years", "2 to 4 yrs"
  take(/(\d+)\s*(?:-|to)\s*(\d+)\s*(?:yrs?|years?)\b/g, (m) => {
    result.minExp = Number(m[1])
    result.maxExp = Number(m[2])
  })
  // "3+ years"
  take(/(\d+)\s*\+\s*(?:yrs?|years?)\b/g, (m) => (result.minExp = Number(m[1])))
  // "2 years" -> jobs needing up to 2 years
  take(/(\d+)\s*(?:yrs?|years?)\b/g, (m) => (result.maxExp = Number(m[1])))

  const locs = knownLocations.map((l) => [l.toLowerCase(), l])
  for (const [alias, city] of Object.entries(CITY_ALIASES)) {
    const found = locs.find(([l]) => l === city)
    if (found) locs.push([alias, found[1]])
  }
  for (const [low, original] of locs.sort((a, b) => b[0].length - a[0].length)) {
    const re = new RegExp(`\\b(?:in|at|near)?\\s*${low.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`)
    if (re.test(q)) {
      result.location = original
      q = q.replace(re, ' ')
      break
    }
  }

  result.tokens = q
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w && !STOPWORDS.has(w))
  if (result.fresher && result.maxExp == null) result.maxExp = 1
  return result
}

function haystack(job) {
  return [job.title, job.company, job.profile, job.description, job.location, job.jobType, ...(job.technologies || []), ...(job.technologies || []).map(canonical)]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** Whole-word match ("java" does not match "javascript"); allows plural "developers". */
function wordIn(text, word) {
  const w = word.replace(/(es|s)$/, '')
  const base = w.length >= 3 ? w : word
  return new RegExp(`(^|[^a-z0-9+#])${esc(base)}(s|es)?(?![a-z0-9+#])`).test(text)
}

/** Apply parsed query + UI filters. */
export function filterJobs(jobs, f) {
  return jobs.filter((job) => {
    const exp = Number(job.experience) || 0
    if (f.location && (job.location || '').toLowerCase() !== f.location.toLowerCase()) return false
    if (f.jobType && job.jobType !== f.jobType) return false
    if (f.minExp != null && exp < f.minExp) return false
    if (f.maxExp != null && exp > f.maxExp) return false
    if (f.fresher && !isFresherFriendly(job)) return false
    if (f.minSalary != null) {
      const s = parseSalary(job.salary)
      if (!s || s.max < f.minSalary) return false
    }
    if (f.tokens?.length) {
      const h = ' ' + haystack(job) + ' '
      if (!f.tokens.every((tk) => wordIn(h, tk) || wordIn(h, canonical(tk)))) return false
    }
    return true
  })
}

export function sortJobs(jobs, sort, scoreOf) {
  const list = [...jobs]
  const time = (j) => (j.postedAt ? new Date(j.postedAt).getTime() : 0)
  const sal = (j) => parseSalary(j.salary)?.max ?? -1
  switch (sort) {
    case 'salary':
      return list.sort((a, b) => sal(b) - sal(a))
    case 'expLow':
      return list.sort((a, b) => (a.experience || 0) - (b.experience || 0))
    case 'expHigh':
      return list.sort((a, b) => (b.experience || 0) - (a.experience || 0))
    case 'popular':
      return list.sort((a, b) => (b.views || 0) - (a.views || 0))
    case 'match':
      return scoreOf ? list.sort((a, b) => (scoreOf(b) ?? -1) - (scoreOf(a) ?? -1)) : list
    default:
      return list.sort((a, b) => time(b) - time(a))
  }
}

export const STATUSES = ['APPLIED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED', 'REJECTED']
