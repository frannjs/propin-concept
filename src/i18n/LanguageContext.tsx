import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { TRANSLATIONS, type LangCode } from './translations'
import { LanguageContext } from './context'

const STORAGE_KEY = 'propin_lang'
const VALID_LANGS: readonly LangCode[] = ['ES', 'EN', 'PT']

function parseLang(raw: string | null | undefined): LangCode | null {
  if (!raw) return null
  const normalized = raw.trim().toUpperCase().slice(0, 2)
  if (normalized === 'ES' || normalized === 'EN' || normalized === 'PT') {
    return normalized
  }
  return null
}

function getInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'EN'

  // 1. Explicit URL parameter (?lang=es|en|pt)
  try {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = parseLang(params.get('lang'))
    if (fromUrl) return fromUrl
  } catch {
    // ignore URL parsing errors
  }

  // 2. Persisted user preference in localStorage
  try {
    const stored = parseLang(window.localStorage.getItem(STORAGE_KEY))
    if (stored) return stored
  } catch {
    // ignore storage access errors
  }

  // 3. Default to English
  return 'EN'
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LangCode>(getInitialLang)
  const t = TRANSLATIONS[lang]

  const setLang = useCallback((next: LangCode) => {
    if (!VALID_LANGS.includes(next)) return
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage access errors
    }
    try {
      const url = new URL(window.location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', next.toLowerCase())
        window.history.replaceState({}, '', url.toString())
      }
    } catch {
      // ignore history errors
    }
  }, [])

  // Keep <html lang>, <title>, and <meta name="description"> synced with active language
  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang
    document.title = t.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description)
    }
  }, [t])

  // Sync across browser tabs if localStorage changes
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      const next = parseLang(e.newValue)
      if (next) setLangState(next)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const withLangUrl = useCallback(
    (baseUrl: string) => {
      try {
        const url = new URL(baseUrl)
        url.searchParams.set('lang', t.meta.urlParam)
        return url.toString()
      } catch {
        const sep = baseUrl.includes('?') ? '&' : '?'
        return `${baseUrl}${sep}lang=${t.meta.urlParam}`
      }
    },
    [t.meta.urlParam],
  )

  const value = useMemo(
    () => ({ lang, setLang, t, withLangUrl }),
    [lang, setLang, t, withLangUrl],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
