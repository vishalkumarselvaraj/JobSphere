// Demo backend that runs in the browser (VITE_DEMO_MODE=true).
// It behaves like the Spring Boot API so every feature can be tried without Java/MongoDB.
import demoJobs from '../data/demoJobs.js'
import { tokenStore } from './token.js'

const KEY = 'jobsphere_demo_db_v2'
const STATUSES = ['APPLIED', 'SHORTLISTED', 'INTERVIEW', 'SELECTED', 'REJECTED']

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const now = () => new Date().toISOString()
const hoursAgo = (h) => new Date(Date.now() - h * 3600e3).toISOString()
const uid = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

function fail(status, message) {
  const err = new Error(message)
  err.response = { status, data: { message } }
  throw err
}

function seed() {
  const users = [
    { id: 'u-employer', name: 'Demo Employer', email: 'employer@jobsphere.dev', password: 'password123', role: 'EMPLOYER', company: 'JobSphere Demo Co', skills: [] },
    { id: 'u-seeker', name: 'Demo Seeker', email: 'seeker@jobsphere.dev', password: 'password123', role: 'SEEKER', skills: ['java', 'spring', 'springboot', 'react', 'javascript', 'html', 'css', 'sql', 'git'] },
    { id: 'u-priya', name: 'Priya R', email: 'priya@example.com', password: 'password123', role: 'SEEKER', skills: ['react', 'javascript', 'css', 'html', 'tailwind'] },
    { id: 'u-arun', name: 'Arun K', email: 'arun@example.com', password: 'password123', role: 'SEEKER', skills: ['java', 'springboot', 'microservices', 'docker'] },
  ]
  const jobs = demoJobs.map((j, i) => ({
    ...j,
    employerId: 'u-employer',
    postedAt: hoursAgo(7 + i * 31),
    views: 15 + ((i * 37) % 140),
  }))
  const app = (id, jobId, user, status, score, h) => {
    const job = jobs.find((j) => j.id === jobId)
    return {
      id, jobId, jobTitle: job.title, company: job.company, employerId: 'u-employer',
      seekerId: user.id, seekerName: user.name, seekerEmail: user.email,
      coverNote: 'I have built similar projects and would love to contribute.', resumeFileId: null, resumeName: null,
      matchScore: score, status, appliedAt: hoursAgo(h), updatedAt: hoursAgo(h - 2),
    }
  }
  const apps = [
    app('a-1', '1', users[1], 'SHORTLISTED', 67, 40),
    app('a-2', '3', users[2], 'INTERVIEW', 100, 60),
    app('a-3', '3', users[1], 'APPLIED', 67, 20),
    app('a-4', '2', users[3], 'APPLIED', 50, 30),
    app('a-5', '14', users[3], 'SELECTED', 33, 90),
    app('a-6', '15', users[2], 'REJECTED', 83, 100),
  ]
  return { users, jobs, apps, files: {} }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  const db = seed()
  save(db)
  return db
}

function save(db) {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    fail(507, 'Browser storage is full. Try a smaller resume file.')
  }
}

const publicUser = (u) => {
  // eslint-disable-next-line no-unused-vars
  const { password, ...rest } = u
  return rest
}

function current(db, role) {
  const token = tokenStore.get()
  const id = token?.startsWith('demo-') ? token.slice(5) : null
  const user = db.users.find((u) => u.id === id)
  if (!user) fail(401, 'Please log in to continue')
  if (role && user.role !== role) fail(403, role === 'EMPLOYER' ? 'Only employers can do this' : 'Only job seekers can do this')
  return user
}

function email(to, subject) {
  console.info(`[demo email] to=${to} subject="${subject}"`)
}

async function run(fn) {
  await sleep(120)
  const db = load()
  const result = fn(db)
  save(db)
  return structuredClone(result)
}

export const mockApi = {
  auth: {
    register: (body) =>
      run((db) => {
        const mail = String(body.email || '').trim().toLowerCase()
        if (!body.name?.trim()) fail(400, 'Name is required')
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) fail(400, 'Please enter a valid email')
        if (!body.password || body.password.length < 6) fail(400, 'Password must be at least 6 characters')
        if (!['EMPLOYER', 'SEEKER'].includes(body.role)) fail(400, 'Please choose Employer or Job Seeker')
        if (body.role === 'EMPLOYER' && !body.company?.trim()) fail(400, 'Company name is required for employers')
        if (db.users.some((u) => u.email === mail)) fail(409, 'This email is already registered')
        const user = { id: uid('u'), name: body.name.trim(), email: mail, password: body.password, role: body.role, company: body.role === 'EMPLOYER' ? body.company.trim() : null, skills: [], createdAt: now() }
        db.users.push(user)
        return { token: `demo-${user.id}`, user: publicUser(user) }
      }),
    login: (body) =>
      run((db) => {
        const mail = String(body.email || '').trim().toLowerCase()
        const user = db.users.find((u) => u.email === mail)
        if (!user || user.password !== body.password) fail(401, 'Invalid email or password')
        return { token: `demo-${user.id}`, user: publicUser(user) }
      }),
    me: () => run((db) => publicUser(current(db))),
    updateMe: (body) =>
      run((db) => {
        const user = current(db)
        if (body.name?.trim()) user.name = body.name.trim()
        if (user.role === 'EMPLOYER' && body.company?.trim()) user.company = body.company.trim()
        if (Array.isArray(body.skills)) user.skills = [...new Set(body.skills.map((s) => s.trim().toLowerCase()).filter(Boolean))].slice(0, 60)
        return publicUser(user)
      }),
  },

  jobs: {
    list: () => run((db) => db.jobs),
    get: (id) =>
      run((db) => {
        const job = db.jobs.find((j) => String(j.id) === String(id))
        if (!job) fail(404, 'Job not found')
        return job
      }),
    mine: () => run((db) => db.jobs.filter((j) => j.employerId === current(db, 'EMPLOYER').id)),
    view: (id) =>
      run((db) => {
        const job = db.jobs.find((j) => String(j.id) === String(id))
        if (job) job.views = (job.views || 0) + 1
        return null
      }),
    create: (body) =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        if (!body.title?.trim()) fail(400, 'title is required')
        const job = { ...body, id: uid('job'), employerId: user.id, postedAt: now(), views: 0, company: body.company || user.company }
        db.jobs.unshift(job)
        return job
      }),
    update: (body) =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        const idx = db.jobs.findIndex((j) => String(j.id) === String(body.id))
        if (idx === -1) fail(404, 'Job not found')
        const old = db.jobs[idx]
        if (old.employerId && old.employerId !== user.id) fail(403, 'You can only change jobs you posted')
        db.jobs[idx] = { ...body, employerId: old.employerId || user.id, postedAt: old.postedAt || now(), views: old.views || 0 }
        return db.jobs[idx]
      }),
    remove: (id) =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        const job = db.jobs.find((j) => String(j.id) === String(id))
        if (!job) fail(404, 'Job not found')
        if (job.employerId && job.employerId !== user.id) fail(403, 'You can only change jobs you posted')
        db.jobs = db.jobs.filter((j) => j !== job)
        db.apps = db.apps.filter((a) => String(a.jobId) !== String(id))
        return null
      }),
  },

  apps: {
    apply: (body) =>
      run((db) => {
        const user = current(db, 'SEEKER')
        const job = db.jobs.find((j) => String(j.id) === String(body.jobId))
        if (!job) fail(404, 'Job not found')
        if (db.apps.some((a) => a.jobId === job.id && a.seekerId === user.id)) fail(409, 'You have already applied to this job')
        const app = {
          id: uid('a'), jobId: job.id, jobTitle: job.title, company: job.company, employerId: job.employerId,
          seekerId: user.id, seekerName: user.name, seekerEmail: user.email, coverNote: (body.coverNote || '').trim(),
          resumeFileId: user.resumeFileId || null, resumeName: user.resumeName || null,
          matchScore: Math.max(0, Math.min(100, body.matchScore || 0)), status: 'APPLIED', appliedAt: now(), updatedAt: now(),
        }
        db.apps.unshift(app)
        const employer = db.users.find((u) => u.id === job.employerId)
        if (employer) email(employer.email, `New application: ${job.title}`)
        return app
      }),
    mine: () => run((db) => db.apps.filter((a) => a.seekerId === current(db, 'SEEKER').id)),
    received: (jobId) =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        return db.apps.filter((a) => a.employerId === user.id && (!jobId || String(a.jobId) === String(jobId)))
      }),
    setStatus: (id, status) =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        if (!STATUSES.includes(status)) fail(400, 'status is required')
        const app = db.apps.find((a) => a.id === id)
        if (!app) fail(404, 'Application not found')
        if (app.employerId !== user.id) fail(403, 'This application is not for your job')
        if (app.status !== status) {
          app.status = status
          app.updatedAt = now()
          email(app.seekerEmail, `Update on your application: ${app.jobTitle}`)
        }
        return app
      }),
    withdraw: (id) =>
      run((db) => {
        const user = current(db, 'SEEKER')
        const app = db.apps.find((a) => a.id === id)
        if (!app) fail(404, 'Application not found')
        if (app.seekerId !== user.id) fail(403, 'This is not your application')
        db.apps = db.apps.filter((a) => a !== app)
        return null
      }),
  },

  resume: {
    upload: async (file) => {
      if (!file || file.size > 1024 * 1024) fail(400, 'In demo mode the resume must be smaller than 1 MB')
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = reject
        reader.readAsDataURL(file)
      })
      return run((db) => {
        const user = current(db, 'SEEKER')
        const id = uid('file')
        db.files[id] = { name: file.name, ownerId: user.id, dataUrl }
        user.resumeFileId = id
        user.resumeName = file.name
        return publicUser(user)
      })
    },
    blob: async (fileId) => {
      const db = load()
      const user = current(db)
      const f = db.files[fileId]
      if (!f) fail(404, 'Resume not found (demo applications have no real resume)')
      const allowed = f.ownerId === user.id || db.apps.some((a) => a.employerId === user.id && a.resumeFileId === fileId)
      if (!allowed) fail(403, 'You cannot view this resume')
      return (await fetch(f.dataUrl)).blob()
    },
  },

  stats: {
    employer: () =>
      run((db) => {
        const user = current(db, 'EMPLOYER')
        const jobs = db.jobs.filter((j) => j.employerId === user.id)
        const apps = db.apps.filter((a) => a.employerId === user.id)
        const empty = () => Object.fromEntries(STATUSES.map((s) => [s, 0]))
        const statuses = empty()
        apps.forEach((a) => statuses[a.status]++)
        const perJob = jobs.map((j) => {
          const st = empty()
          const mine = apps.filter((a) => String(a.jobId) === String(j.id))
          mine.forEach((a) => st[a.status]++)
          return { jobId: j.id, title: j.title, views: j.views || 0, applications: mine.length, statuses: st }
        })
        return { jobs: jobs.length, views: jobs.reduce((s, j) => s + (j.views || 0), 0), applications: apps.length, statuses, perJob }
      }),
  },
}
