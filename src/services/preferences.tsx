import { createContext, useContext, useEffect, useState, useRef, type ReactNode } from 'react'
import type { Language, Progress } from '../types'
import { isProgressMap, isStringArray, readStored, writeStored } from './storage'
import i18n from './i18n'
interface Preferences {
  language: Language
  setLanguage: (l: Language) => void
  hideSpoilers: boolean
  setHideSpoilers: (b: boolean) => void
  favorites: string[]
  toggleFavorite: (id: string) => void
  watched: string[]
  toggleWatched: (id: string) => void
  progress: Record<string, Progress>
  saveProgress: (id: string, p: Progress) => void
  storageAvailable: boolean
}
const Context = createContext<Preferences | null>(null)
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLang] = useState<Language>(() =>
    readStored('language', 'ru', (v): v is Language => v === 'ru' || v === 'en'),
  )
  const [hideSpoilers, setHideSpoilers] = useState(() =>
    readStored('spoilers', true, (v): v is boolean => typeof v === 'boolean'),
  )
  const [favorites, setFavorites] = useState(() => readStored('favorites', [], isStringArray))
  const [watched, setWatched] = useState(() => readStored('watched', [], isStringArray))
  const [progress, setProgress] = useState(() => readStored('progress', {}, isProgressMap))
  const progressRef = useRef(progress)
  const [storageAvailable, setStorageAvailable] = useState(true)
  const persist = (key: string, value: unknown) => {
    if (!writeStored(key, value)) setStorageAvailable(false)
  }
  useEffect(() => {
    void i18n.changeLanguage(language)
    document.documentElement.lang = language
    persist('language', language)
  }, [language])
  useEffect(() => persist('spoilers', hideSpoilers), [hideSpoilers])
  useEffect(() => persist('favorites', favorites), [favorites])
  useEffect(() => persist('watched', watched), [watched])
  const toggle = (id: string, set: React.Dispatch<React.SetStateAction<string[]>>) =>
    set((previous) =>
      previous.includes(id) ? previous.filter((x) => x !== id) : [...previous, id],
    )
  return (
    <Context.Provider
      value={{
        language,
        setLanguage: setLang,
        hideSpoilers,
        setHideSpoilers,
        favorites,
        toggleFavorite: (id) => toggle(id, setFavorites),
        watched,
        toggleWatched: (id) => toggle(id, setWatched),
        progress,
        saveProgress: (id, p) => {
          if (isProgressMap({ [id]: p })) {
            const updated = { ...progressRef.current, [id]: p }
            progressRef.current = updated
            persist('progress', updated)
            setProgress(updated)
          }
        },
        storageAvailable,
      }}
    >
      {children}
    </Context.Provider>
  )
}
export function usePreferences() {
  const value = useContext(Context)
  if (!value) throw new Error('PreferencesProvider missing')
  return value
}
