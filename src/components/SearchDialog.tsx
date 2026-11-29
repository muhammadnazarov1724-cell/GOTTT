import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Search, X, ArrowUpRight, Film, Users, UserRound } from 'lucide-react'
import { useLocale } from '../services/locale'
import { searchCatalog, type SearchResult } from '../services/search'
export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const { txt, pick } = useLocale()
  const [query, setQuery] = useState('')
  const [type, setType] = useState<SearchResult['type'] | undefined>()
  const ref = useRef<HTMLDialogElement>(null)
  const results = searchCatalog(query, type)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      dialog?.close()
    }
  }, [])
  return createPortal(
    <dialog
      ref={ref}
      className="search-dialog"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      aria-label={txt('Поиск по Вестеросу', 'Search Westeros')}
    >
      <div className="search-inner">
        <div className="search-input-row">
          <Search size={22} />
          <label className="sr-only" htmlFor="global-search">
            {txt('Поиск', 'Search')}
          </label>
          <input
            id="global-search"
            autoFocus
            placeholder={txt('Персонаж, актёр или серия…', 'A character, actor, or episode…')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={200}
          />
          <button
            className="icon-button"
            onClick={onClose}
            aria-label={txt('Закрыть поиск', 'Close search')}
          >
            <X size={21} />
          </button>
        </div>
        <div className="filter-tabs">
          {([undefined, 'character', 'actor', 'episode'] as const).map((v, i) => (
            <button
              key={v ?? 'all'}
              onClick={() => setType(v)}
              aria-pressed={type === v}
              className={type === v ? 'active' : ''}
            >
              {
                [
                  txt('Всё', 'All'),
                  txt('Персонажи', 'Characters'),
                  txt('Актёры', 'Actors'),
                  txt('Серии', 'Episodes'),
                ][i]
              }
            </button>
          ))}
        </div>
        <div className="search-results" aria-live="polite">
          {query.trim().length < 2 ? (
            <div className="search-hint">
              <Search size={30} />
              <p>{txt('В каждой истории есть своё имя.', 'Every story has a name.')}</p>
              <span>
                {txt(
                  'Введите хотя бы два символа на русском или английском.',
                  'Enter at least two characters in Russian or English.',
                )}
              </span>
            </div>
          ) : results.length === 0 ? (
            <p className="search-hint">
              {txt(
                'Ничего не найдено. Попробуйте другое имя или название.',
                'No matches. Try another name or title.',
              )}
            </p>
          ) : (
            <>
              <p className="result-count">
                {txt('Найдено', 'Results')}: {results.length}
              </p>
              {results.map((r) => (
                <Link key={r.id} to={r.path} onClick={onClose} className="search-result">
                  {r.type === 'episode' ? (
                    <Film size={20} />
                  ) : r.type === 'actor' ? (
                    <UserRound size={20} />
                  ) : (
                    <Users size={20} />
                  )}
                  <span>
                    <strong>{pick(r.title)}</strong>
                    <small>{pick(r.detail)}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </>
          )}
        </div>
        <div className="search-foot">
          <kbd>ESC</kbd> {txt('закрыть', 'to close')}
        </div>
      </div>
    </dialog>,
    document.body,
  )
}
