import { useState } from 'react'
import { Search } from 'lucide-react'
import { characters, allegiance } from '../data/people'
import { houses } from '../data/catalog'
import { useLocale } from '../services/locale'
import { CharacterCard, PageHeading, EmptyState } from '../components/common'
import { usePreferences } from '../services/preferences'
import { connectionsForCharacter } from '../services/characters'
export default function Characters() {
  const { txt, pick, t } = useLocale()
  const { hideSpoilers } = usePreferences()
  const otherAffiliations = [...new Set(characters.map((c) => c.house))].filter(
    (id) => !houses.some((h) => h.slug === id),
  )
  const [query, setQuery] = useState('')
  const [house, setHouse] = useState('all')
  const filtered = characters.filter(
    (c) =>
      (house === 'all' ||
        c.house === house ||
        connectionsForCharacter(c.id, hideSpoilers).some((link) => link.houseId === house)) &&
      Object.values(c.name)
        .join(' ')
        .toLowerCase()
        .replaceAll('ё', 'е')
        .includes(query.toLowerCase().replaceAll('ё', 'е')),
  )
  return (
    <div className="container page">
      <PageHeading
        eyebrow={txt('ДЕЙСТВУЮЩИЕ ЛИЦА', 'THE PEOPLE OF THE REALM')}
        title={txt('У каждого — своя история', 'Everyone has a story')}
        description={t('characterCatalogIntro', { count: characters.length })}
      />
      <div className="catalog-controls">
        <label className="inline-search">
          <Search size={18} />
          <span className="sr-only">{txt('Поиск персонажа', 'Search characters')}</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={txt('Найти персонажа…', 'Find a character…')}
          />
        </label>
        <label className="select-field">
          <span>{txt('Принадлежность', 'Allegiance')}</span>
          <select value={house} onChange={(e) => setHouse(e.target.value)}>
            <option value="all">{txt('Все дома', 'All houses')}</option>
            {houses.map((h) => (
              <option key={h.slug} value={h.slug}>
                {pick(h.name)}
              </option>
            ))}
            {otherAffiliations.map((id) => (
              <option key={id} value={id}>
                {pick(allegiance(id)!)}
              </option>
            ))}
          </select>
        </label>
        <span className="muted result-total" aria-live="polite">
          {filtered.length} / {characters.length}
        </span>
      </div>
      {filtered.length ? (
        <div className="character-grid">
          {filtered.map((c) => (
            <CharacterCard character={c} key={c.slug} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={txt('Никого не найдено', 'No one found')}
          description={txt('Измените имя или фильтр дома.', 'Try another name or house filter.')}
        />
      )}
      <p className="content-note">{t('characterImageNotice')}</p>
    </div>
  )
}
