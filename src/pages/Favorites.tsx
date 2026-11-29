import { Link } from 'react-router-dom'
import { ArrowUpRight, UserRound } from 'lucide-react'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { characters, actors } from '../data/people'
import { seasons, episodes, houses } from '../data/catalog'
import {
  PageHeading,
  SectionHeading,
  SeasonCard,
  CharacterCard,
  EmptyState,
  FavoriteButton,
} from '../components/common'
import { Sigil } from '../components/Sigil'
import EpisodeList from '../components/EpisodeList'
export default function Favorites() {
  const { txt, pick } = useLocale()
  const { favorites } = usePreferences()
  const savedSeasons = seasons.filter((s) => favorites.includes(`season:${s.number}`))
  const savedCharacters = characters.filter((c) => favorites.includes(`character:${c.slug}`))
  const savedEpisodes = episodes.filter((e) => favorites.includes(`episode:${e.id}`))
  const savedActors = actors.filter((a) => favorites.includes(`actor:${a.slug}`))
  const savedHouses = houses.filter((h) => favorites.includes(`house:${h.slug}`))
  const total =
    savedSeasons.length +
    savedCharacters.length +
    savedEpisodes.length +
    savedActors.length +
    savedHouses.length
  return (
    <div className="container page">
      <PageHeading
        eyebrow={txt('ВАША ЛИЧНАЯ КОЛЛЕКЦИЯ', 'YOUR PERSONAL COLLECTION')}
        title={txt('Избранное', 'Favorites')}
        description={txt(
          'Сохранённые главы, лица и дома. Эта коллекция хранится только в вашем браузере.',
          'Saved chapters, faces, and houses. This collection lives only in your browser.',
        )}
      />
      {total === 0 ? (
        <EmptyState
          title={txt('Ваша история ещё не началась', 'Your story is yet to begin')}
          description={txt(
            'Нажимайте на закладку рядом с сезонами, сериями или персонажами — они появятся здесь.',
            'Bookmark seasons, episodes, or characters and they will appear here.',
          )}
        >
          <Link to="/seasons" className="button primary">
            {txt('Открыть сезоны', 'Explore the seasons')}
            <ArrowUpRight size={16} />
          </Link>
        </EmptyState>
      ) : (
        <>
          {savedSeasons.length > 0 && (
            <section className="favorites-section">
              <SectionHeading title={txt('Сезоны', 'Seasons')} />
              <div className="season-grid">
                {savedSeasons.map((s) => (
                  <SeasonCard key={s.number} season={s} />
                ))}
              </div>
            </section>
          )}
          {savedCharacters.length > 0 && (
            <section className="favorites-section">
              <SectionHeading title={txt('Персонажи', 'Characters')} />
              <div className="character-grid">
                {savedCharacters.map((c) => (
                  <CharacterCard key={c.slug} character={c} />
                ))}
              </div>
            </section>
          )}
          {savedEpisodes.length > 0 && (
            <section className="favorites-section">
              <SectionHeading title={txt('Эпизоды', 'Episodes')} />
              <EpisodeList episodes={savedEpisodes} />
            </section>
          )}
          {savedActors.length > 0 && (
            <section className="favorites-section">
              <SectionHeading title={txt('Актёры', 'Actors')} />
              <div className="saved-link-grid">
                {savedActors.map((a) => (
                  <div className="saved-link" key={a.slug}>
                    <UserRound size={22} />
                    <Link to={`/actors/${a.slug}`}>{pick(a.name)}</Link>
                    <FavoriteButton id={`actor:${a.slug}`} />
                  </div>
                ))}
              </div>
            </section>
          )}
          {savedHouses.length > 0 && (
            <section className="favorites-section">
              <SectionHeading title={txt('Дома', 'Houses')} />
              <div className="saved-link-grid">
                {savedHouses.map((h) => (
                  <div className="saved-link" key={h.slug}>
                    <Sigil kind={h.icon} />
                    <Link to={`/houses/${h.slug}`}>{pick(h.name)}</Link>
                    <FavoriteButton id={`house:${h.slug}`} />
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
