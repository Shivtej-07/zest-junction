import { createContext, useContext, useEffect, useState } from 'react'
import { strings } from '../data/content.js'

const Ctx = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en')
  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en'
  }, [lang])
  return <Ctx.Provider value={{ lang, setLang, t: strings[lang] }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
