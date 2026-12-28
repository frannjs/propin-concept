import { createContext } from 'react'
import type { LangCode, TranslationDictionary } from './translations'

export interface LanguageContextValue {
  lang: LangCode
  setLang: (next: LangCode) => void
  t: TranslationDictionary
  withLangUrl: (baseUrl: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
