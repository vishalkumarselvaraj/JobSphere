// Theme (light/dark) and language (en/ta) preferences, saved in localStorage.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { translate } from './i18n.js'

const PrefsContext = createContext(null)

function initialTheme() {
  try {
    const saved = localStorage.getItem('js_theme')
    if (saved) return saved
  } catch {
    /* ignore */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function initialLang() {
  try {
    return localStorage.getItem('js_lang') || 'en'
  } catch {
    return 'en'
  }
}

export function PrefsProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme)
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('js_theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('js_lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = useCallback((key, params) => translate(lang, key, params), [lang])

  const value = useMemo(
    () => ({
      theme,
      lang,
      t,
      toggleTheme: () => setTheme((x) => (x === 'dark' ? 'light' : 'dark')),
      toggleLang: () => setLang((x) => (x === 'ta' ? 'en' : 'ta')),
    }),
    [theme, lang, t],
  )
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>
}

export function usePrefs() {
  return useContext(PrefsContext)
}

export function useT() {
  return useContext(PrefsContext).t
}
