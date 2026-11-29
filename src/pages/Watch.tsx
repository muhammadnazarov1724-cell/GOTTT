import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Eye } from 'lucide-react'
import { getEpisode, getAdjacentEpisode, seasonEpisodes } from '../data/catalog'
import { mediaFor } from '../data/media'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { FavoriteButton, Spoiler } from '../components/common'
import VideoPlayer from '../components/VideoPlayer'
import EpisodeList from '../components/EpisodeList'
import NotFound from './NotFound'
export default function Watch() {
  const { seasonNumber, episodeNumber } = useParams()
  const { txt, pick, date, t } = useLocale()
  const { watched, toggleWatched } = usePreferences()
  const episode = getEpisode(Number(seasonNumber), Number(episodeNumber))
  if (
    !episode ||
    String(episode.season) !== seasonNumber ||
    String(episode.number) !== episodeNumber
  )
    return <NotFound />
  const previous = getAdjacentEpisode(episode, -1),
    next = getAdjacentEpisode(episode, 1)
  const done = watched.includes(episode.id)
  return (
    <div className="container page watch-page">
      <div className="watch-topbar">
        <Link to={`/seasons/${episode.season}`} className="back-link">
          <ArrowLeft size={15} />
          {t('season')} {episode.season}
        </Link>
        <FavoriteButton id={`episode:${episode.id}`} />
      </div>
      <div className="watch-title">
        <p className="eyebrow">
          GAME OF THRONES · S{episode.season} · E{episode.number}
        </p>
        <h1>{pick(episode.title)}</h1>
        <p className="original-title">{episode.title.en}</p>
      </div>
      <VideoPlayer key={episode.id} episode={episode} media={mediaFor(episode.id)} />
      <div className="watch-navigation">
        {previous ? (
          <Link to={`/watch/${previous.season}/${previous.number}`}>
            <ArrowLeft size={17} />
            <span>
              <small>{txt('Предыдущая серия', 'Previous episode')}</small>S{previous.season} · E
              {previous.number}
            </span>
          </Link>
        ) : (
          <span />
        )}
        <button
          className={`button secondary small ${done ? 'is-watched' : ''}`}
          aria-pressed={done}
          onClick={() => toggleWatched(episode.id)}
        >
          {done ? <Check size={16} /> : <Eye size={16} />}
          <span>{t(done ? 'watched' : 'markWatched')}</span>
        </button>
        {next ? (
          <Link to={`/watch/${next.season}/${next.number}`}>
            <span>
              <small>{txt('Следующая серия', 'Next episode')}</small>S{next.season} · E{next.number}
            </span>
            <ArrowRight size={17} />
          </Link>
        ) : (
          <span />
        )}
      </div>
      <div className="watch-bottom">
        <section>
          <p className="eyebrow">{txt('ОБ ЭПИЗОДЕ', 'ABOUT THE EPISODE')}</p>
          <h2>{txt('Эта глава истории', 'This chapter of the story')}</h2>
          <div className="episode-facts">
            <span>{date(episode.airDate)}</span>
            {episode.runtime ? (
              <>
                <i />
                {episode.runtimeSource ? (
                  <a
                    href={episode.runtimeSource}
                    target="_blank"
                    rel="noreferrer"
                    title={txt('Источник хронометража', 'Runtime source')}
                  >
                    {episode.runtime} {txt('мин', 'min')}
                  </a>
                ) : (
                  <span>
                    {episode.runtime} {txt('мин', 'min')}
                  </span>
                )}
              </>
            ) : (
              <span>{txt('Длительность не подтверждена', 'Runtime unconfirmed')}</span>
            )}
          </div>
          <Spoiler>
            <p className="biography">{pick(episode.description)}</p>
          </Spoiler>
          <a href={episode.source} target="_blank" rel="noreferrer" className="text-button">
            {txt('Данные эпизода на TVmaze', 'Episode details on TVmaze')} ↗
          </a>
        </section>
        <aside className="watch-information">
          <p className="eyebrow">{txt('СЕРИЯ', 'EPISODE')}</p>
          <div className="watch-meta-episode">
            <strong>{String(episode.number).padStart(2, '0')}</strong>
            <div>
              <span>
                {txt('Сезон', 'Season')} {episode.season}
              </span>
              <span>
                {txt('Серия', 'Episode')} {episode.number}
              </span>
            </div>
          </div>
          <p className="watch-meta-runtime">
            {episode.runtime
              ? `${episode.runtime} ${txt('мин', 'min')}`
              : txt('Длительность не подтверждена', 'Runtime unconfirmed')}
          </p>
        </aside>
      </div>
      <div className="list-heading">
        <h2>
          {t('season')} {episode.season}
        </h2>
        <Link className="text-button" to={`/seasons/${episode.season}`}>
          {txt('Страница сезона', 'Season details')}
        </Link>
      </div>
      <EpisodeList episodes={seasonEpisodes(episode.season)} currentId={episode.id} compact />
    </div>
  )
}
