import { useContext } from 'react'
import { LanguageContext, type LanguageContextValue } from './context'

export type { LangCode } from './translations'

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
