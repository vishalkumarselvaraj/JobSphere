// One API for the whole app.
// VITE_DEMO_MODE=true  -> mockBackend (everything stored in this browser)
// VITE_DEMO_MODE=false -> Spring Boot backend at VITE_API_URL
import axios from 'axios'
import { mockApi } from './mockBackend.js'
import { tokenStore } from './token.js'

export const DEMO_MODE = String(import.meta.env.VITE_DEMO_MODE).toLowerCase() === 'true'
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '')

const http = axios.create({ baseURL: API_URL, timeout: 60000 })
http.interceptors.request.use((config) => {
  const token = tokenStore.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

const data = (p) => p.then((r) => r.data)
const enc = encodeURIComponent

const realApi = {
  auth: {
    register: (body) => data(http.post('/auth/register', body)),
    login: (body) => data(http.post('/auth/login', body)),
    me: () => data(http.get('/auth/me')),
    updateMe: (body) => data(http.put('/auth/me', body)),
  },
  jobs: {
    list: () => data(http.get('/allPosts')),
    get: (id) => data(http.get(`/post/${enc(id)}`)),
    create: (job) => data(http.post('/post', job)),
    update: (job) => data(http.put('/post', job)),
    remove: (id) => data(http.delete(`/post/${enc(id)}`)),
    view: (id) => data(http.post(`/post/${enc(id)}/view`)),
    mine: () => data(http.get('/my/posts')),
  },
  apps: {
    apply: (body) => data(http.post('/applications', body)),
    mine: () => data(http.get('/applications/me')),
    received: (jobId) => data(http.get('/applications/employer', { params: jobId ? { jobId } : {} })),
    setStatus: (id, status) => data(http.put(`/applications/${enc(id)}/status`, { status })),
    withdraw: (id) => data(http.delete(`/applications/${enc(id)}`)),
  },
  resume: {
    upload: (file) => {
      const form = new FormData()
      form.append('file', file)
      return data(http.post('/resume', form))
    },
    blob: (fileId) => data(http.get(`/resume/${enc(fileId)}`, { responseType: 'blob' })),
  },
  stats: {
    employer: () => data(http.get('/employer/stats')),
  },
}

export const api = DEMO_MODE ? mockApi : realApi

/** Open a resume PDF in a new tab (works with the login token). */
export async function openResume(fileId) {
  const win = window.open('', '_blank')
  try {
    const blob = await api.resume.blob(fileId)
    const url = URL.createObjectURL(blob)
    if (win) win.location.href = url
    else window.open(url, '_blank')
    setTimeout(() => URL.revokeObjectURL(url), 60_000)
  } catch (err) {
    win?.close()
    alert(errorMessage(err))
  }
}

/** Turn any axios / JS error into a readable message. */
export function errorMessage(err) {
  const d = err?.response?.data
  if (d && typeof d === 'object' && (d.message || d.error)) {
    const msg = d.message || d.error
    if (msg && !/^(Not Found|Bad Request|Forbidden|Unauthorized|Internal Server Error)$/.test(msg)) return msg
  }
  const status = err?.response?.status
  if (status === 401) return 'Please log in again.'
  if (status === 403) return 'You are not allowed to do this.'
  if (status === 404) return 'Not found.'
  if (status === 413) return 'File is too large (max 2 MB).'
  if (err?.code === 'ERR_NETWORK' || err?.code === 'ECONNABORTED') {
    return `Cannot reach the backend at ${API_URL}. Is it running? (Free Render servers can take ~1 minute to wake up.)`
  }
  return err?.message || 'Something went wrong.'
}
