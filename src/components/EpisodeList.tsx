import { Link } from 'react-router-dom'
import { Play, Check, Eye, ChevronRight } from 'lucide-react'
import { FavoriteButton, Spoiler } from './common'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { mediaFor } from '../data/media'
import type { Episode } from '../types'
export default function EpisodeList({
  episodes,
  currentId,
  compact = false,
}: {
  episodes: Episode[]
  currentId?: string
  compact?: boolean
}) {
  const { txt, pick, date, t } = useLocale()
  const { watched, toggleWatched, progress } = usePreferences()
  return (
    <div className={`episode-list ${compact ? 'compact' : ''}`}>
      {episodes.map((e) => {
        const done = watched.includes(e.id)
        const available = mediaFor(e.id).sources.length > 0
        const p = progress[e.id]
        return (
          <article key={e.id} className={`episode-row ${currentId === e.id ? 'current' : ''}`}>
            <Link
              className="episode-number"
              to={`/watch/${e.season}/${e.number}`}
              aria-label={`${txt('Серия', 'Episode')} ${e.number}`}
            >
              <span>{String(e.number).padStart(2, '0')}</span>
              <Play size={18} />
            </Link>
            <div className="episode-content">
              <Link to={`/watch/${e.season}/${e.number}`}>
                <h3>{pick(e.title)}</h3>
                {!compact && <p className="original-title">{e.title.en}</p>}
              </Link>
              <div className="episode-facts">
                <span>{date(e.airDate)}</span>
                {e.runtime ? (
                  <>
                    <i />
                    {e.runtimeSource ? (
                      <a
                        href={e.runtimeSource}
                        target="_blank"
                        rel="noreferrer"
                        title={txt('Источник хронометража', 'Runtime source')}
                      >
                        {e.runtime} {txt('мин', 'min')}
                      </a>
                    ) : (
                      <span>
                        {e.runtime} {txt('мин', 'min')}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="unverified-runtime">
                    {txt('Длительность не подтверждена', 'Runtime unconfirmed')}
                  </span>
                )}
                <span className={`availability ${available ? 'available' : ''}`}>
                  {available
                    ? txt('Источник подключён', 'Source connected')
                    : txt('Без видео', 'No video')}
                </span>
              </div>
              {!compact && (
                <Spoiler>
                  <p>{pick(e.description)}</p>
                </Spoiler>
              )}
              {p && (
                <div className="progress-track">
                  <span style={{ width: `${Math.min(100, (p.position / p.duration) * 100)}%` }} />
                </div>
              )}
            </div>
            <div className="episode-actions">
              <button
                className={`icon-button watched-button ${done ? 'is-active' : ''}`}
                aria-label={t(done ? 'watched' : 'markWatched')}
                aria-pressed={done}
                onClick={() => toggleWatched(e.id)}
                title={t(done ? 'watched' : 'markWatched')}
              >
                {done ? <Check size={18} /> : <Eye size={18} />}
              </button>
              <FavoriteButton id={`episode:${e.id}`} />
              {!compact && (
                <Link
                  className="icon-button"
                  to={`/watch/${e.season}/${e.number}`}
                  aria-label={txt('Открыть серию', 'Open episode')}
                >
                  <ChevronRight size={19} />
                </Link>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
