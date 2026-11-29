import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Film, CalendarDays } from 'lucide-react'
import { seasons, seasonEpisodes } from '../data/catalog'
import { mediaFor } from '../data/media'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { FavoriteButton, romans, WatchLink } from '../components/common'
import EpisodeList from '../components/EpisodeList'
import NotFound from './NotFound'
export default function Season() {
  const { seasonNumber } = useParams()
  const season = seasons.find((s) => String(s.number) === seasonNumber)
  const { txt, pick, t } = useLocale()
  const { watched } = usePreferences()
  if (!season) return <NotFound />
  const eps = seasonEpisodes(season.number)
  const hasVideo = eps.some((episode) => mediaFor(episode.id).sources.length > 0)
  return (
    <div className="container page">
      <Link to="/seasons" className="back-link">
        <ArrowLeft size={15} />
        {t('allSeasons')}
      </Link>
      <section className="season-intro">
        <div className="season-poster" style={{ borderColor: season.color }}>
          <img src={season.image ?? '/images/throne-small.jpg'} alt="" />
          <div />
          <span>GAME OF THRONES</span>
          <strong>{romans[season.number - 1]}</strong>
          <small>{pick(season.title)}</small>
        </div>
        <div>
          <p className="eyebrow">GAME OF THRONES · {season.year}</p>
          <h1>
            {t('season')} {season.number}
          </h1>
          <h2 className="season-tagline">{pick(season.title)}</h2>
          <div className="catalog-stats">
            <span>
              <CalendarDays size={15} />
              {season.year}
            </span>
            <span>
              <Film size={15} />
              {eps.length} {t('episodes')}
            </span>
            <span>
              {watched.filter((id) => eps.some((e) => e.id === id)).length}/{eps.length}{' '}
              {txt('просмотрено', 'watched')}
            </span>
          </div>
          <p className="lead">{pick(season.description)}</p>
          <div className="inline-actions">
            <WatchLink season={season.number} number={1}>
              {txt('К первой серии', 'Go to first episode')}
            </WatchLink>
            <FavoriteButton id={`season:${season.number}`} />
          </div>
          {!hasVideo && (
            <p className="content-note">
              {txt(
                'Источник видео для этого сезона пока не предоставлен.',
                'Video sources for this season have not been provided yet.',
              )}
            </p>
          )}
        </div>
      </section>
      <div className="list-heading">
        <h2>
          {txt('Эпизоды', 'Episodes')} <span className="muted">/ {eps.length}</span>
        </h2>
        <a
          className="text-button"
          href="https://www.tvmaze.com/shows/82/game-of-thrones/episodes"
          target="_blank"
          rel="noreferrer"
        >
          {txt('Источник каталога', 'Catalog source')} ↗
        </a>
      </div>
      <EpisodeList episodes={eps} />
      <div className="page-pagination">
        {season.number > 1 ? (
          <Link to={`/seasons/${season.number - 1}`}>
            <ArrowLeft size={16} />
            {t('season')} {season.number - 1}
          </Link>
        ) : (
          <span />
        )}
        {season.number < 8 && (
          <Link to={`/seasons/${season.number + 1}`}>
            {t('season')} {season.number + 1}
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  )
}
