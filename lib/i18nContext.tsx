'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { Lang, langMeta, translations } from './i18n'

interface I18nContextValue {
  lang: Lang
  t: (key: string) => string
  setLang: (lang: Lang) => void
  dir: 'ltr' | 'rtl'
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  t: (k) => k,
  setLang: () => {},
  dir: 'ltr',
})

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('linguarum-lang') as Lang | null
    if (saved && ['en', 'fr', 'ar'].includes(saved)) setLangState(saved)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('linguarum-lang', l)
    document.documentElement.lang = l
    document.documentElement.dir = langMeta[l].dir
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = langMeta[lang].dir
  }, [lang])

  const t = (key: string) => translations[lang][key] ?? key

  return (
    <I18nContext.Provider value={{ lang, t, setLang, dir: langMeta[lang].dir }}>
      {children}
    </I18nContext.Provider>
  )
}

export const useI18n = () => useContext(I18nContext)
