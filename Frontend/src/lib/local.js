// Browser-only lists: saved (bookmarked) jobs and recently viewed jobs.
import { useEffect, useState, useCallback } from 'react'

const EVENT = 'jobsphere-local-change'

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]')
  } catch {
    return []
  }
}

function write(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }))
}

function useLocalList(key) {
  const [list, setList] = useState(() => read(key))
  useEffect(() => {
    const sync = (e) => {
      if (!e.detail || e.detail === key || e.key === key) setList(read(key))
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [key])
  return list
}

const SAVED = 'js_saved'
const RECENT = 'js_recent'

export function useSaved() {
  const ids = useLocalList(SAVED)
  const toggle = useCallback((id) => {
    const cur = read(SAVED)
    const sid = String(id)
    write(SAVED, cur.includes(sid) ? cur.filter((x) => x !== sid) : [sid, ...cur])
  }, [])
  const isSaved = useCallback((id) => ids.includes(String(id)), [ids])
  return { ids, toggle, isSaved }
}

export function useRecent() {
  return useLocalList(RECENT)
}

export function addRecent(id) {
  const sid = String(id)
  write(RECENT, [sid, ...read(RECENT).filter((x) => x !== sid)].slice(0, 6))
}
