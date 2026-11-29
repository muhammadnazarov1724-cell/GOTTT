import { useState, type ReactNode, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Bookmark, EyeOff, UserRound, Check, Play } from 'lucide-react'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { allegiance } from '../data/people'
import { houses, seasonEpisodes } from '../data/catalog'
import type { Actor, Character, Season, HouseConnection } from '../types'
export function FavoriteButton({ id, className = '' }: { id: string; className?: string }) {
  const { favorites, toggleFavorite } = usePreferences()
  const { t } = useLocale()
  const active = favorites.includes(id)
  return (
    <button
      type="button"
      className={`icon-button favorite ${active ? 'is-active' : ''} ${className}`}
      onClick={() => toggleFavorite(id)}
      aria-pressed={active}
      aria-label={t(active ? 'removeFavorite' : 'addFavorite')}
      title={t(active ? 'removeFavorite' : 'addFavorite')}
    >
      <Bookmark size={18} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Spoiler({ children }: { children: ReactNode }) {
  const { hideSpoilers } = usePreferences()
  const { txt } = useLocale()
  const [revealed, setRevealed] = useState(false)
  if (!hideSpoilers || revealed)
    return (
      <div className="spoiler-content">
        {children}
        {hideSpoilers && (
          <button className="text-button" onClick={() => setRevealed(false)}>
            {txt('Снова скрыть', 'Hide again')}
          </button>
        )}
      </div>
    )
  return (
    <div className="spoiler-box">
      <EyeOff size={22} />
      <div>
        <strong>{txt('Дальше — спойлеры', 'Spoilers ahead')}</strong>
        <p>
          {txt(
            'Здесь раскрываются события сериала.',
            'This section reveals events from the series.',
          )}
        </p>
      </div>
      <button className="button secondary small" onClick={() => setRevealed(true)}>
        {txt('Показать', 'Reveal')}
      </button>
    </div>
  )
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  to,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  to?: string
  action?: string
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>
          {title}
          <span className="gold-dot">.</span>
        </h2>
        {description && <p className="muted">{description}</p>}
      </div>
      {to && (
        <Link className="section-link" to={to}>
          {action}
          <ArrowUpRight size={16} />
        </Link>
      )}
    </div>
  )
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>
        {title}
        <span className="gold-dot">.</span>
      </h1>
      {description && <p>{description}</p>}
    </div>
  )
}
export const romans = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
export function SeasonCard({ season }: { season: Season }) {
  const { pick, t } = useLocale()
  const { watched } = usePreferences()
  const eps = seasonEpisodes(season.number)
  const done = eps.filter((e) => watched.includes(e.id)).length
  return (
    <article className="season-card" style={{ '--card-color': season.color } as CSSProperties}>
      <Link to={`/seasons/${season.number}`} className="season-art">
        <img src={season.image ?? '/images/throne-small.jpg'} alt="" loading="lazy" />
        <span className="season-art-shade" />
        <span className="season-art-top">GAME OF THRONES</span>
        <span className="roman">{romans[season.number - 1]}</span>
        <span className="season-art-bottom">{pick(season.title)}</span>
        <span className="card-play">
          <ArrowUpRight size={23} />
        </span>
      </Link>
      <FavoriteButton id={`season:${season.number}`} className="card-favorite" />
      <div className="season-meta">
        <Link to={`/seasons/${season.number}`}>
          <h3>
            {t('season')} {season.number}
          </h3>
        </Link>
        <span>{season.year}</span>
      </div>
      <p className="season-sub">
        {eps.length} {t('episodes')}
        {done > 0 && (
          <span className="completed">
            <Check size={12} />
            {done}/{eps.length}
          </span>
        )}
      </p>
    </article>
  )
}
export function Portrait({
  actor,
  character,
  large = false,
}: {
  actor?: Actor
  character?: Character
  large?: boolean
}) {
  const { pick, t } = useLocale()
  const { hideSpoilers } = usePreferences()
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const characterPhoto = character?.image
  // Character images never fall back to the performer's real-life headshot.
  const photo = character
    ? characterPhoto?.rightsVerified === true &&
      characterPhoto.characterId === character.id &&
      (characterPhoto.kind === 'series-still' || characterPhoto.kind === 'official-promo') &&
      !(hideSpoilers && characterPhoto.spoiler)
      ? characterPhoto
      : undefined
    : actor?.image
  if (photo && failedSrc !== photo.src)
    return (
      <div
        className={`portrait ${large ? 'large' : ''}`}
        data-portrait={character ? 'character' : 'actor'}
      >
        <img
          src={photo.src}
          srcSet={photo.srcSet}
          sizes={
            large
              ? '(max-width: 700px) 270px, 380px'
              : '(max-width: 700px) 45vw, (max-width: 1150px) 30vw, 25vw'
          }
          style={{ objectPosition: photo.objectPosition ?? '50% 25%' }}
          width={600}
          height={800}
          alt={
            character && characterPhoto ? pick(characterPhoto.alt) : actor ? pick(actor.name) : ''
          }
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(photo.src)}
        />
      </div>
    )
  const house = houses.find((h) => h.slug === character?.house)
  return (
    <div
      className={`portrait portrait-placeholder ${large ? 'large' : ''}`}
      style={{ '--card-color': house?.color ?? '#a99476' } as CSSProperties}
      role="img"
      aria-label={
        character
          ? t('characterImageMissing', { name: pick(character.name) })
          : t('actorImageMissing')
      }
      data-portrait="placeholder"
    >
      <UserRound size={72} strokeWidth={0.7} aria-hidden="true" />
      <span>{t(character ? 'characterFrameMissing' : 'actorImageMissing')}</span>
    </div>
  )
}
export function CharacterCard({
  character,
  connection,
}: {
  character: Character
  connection?: HouseConnection
}) {
  const { pick, t } = useLocale()
  const house = houses.find((h) => h.slug === character.house)
  return (
    <article
      className={`character-card ${connection ? 'house-character-card' : ''}`}
      data-character-id={character.id}
    >
      <Link to={`/characters/${character.slug}`} className="character-art">
        <Portrait character={character} />
        <div className="character-overlay">
          <p className="eyebrow">
            {house
              ? pick(house.name)
              : allegiance(character.house)
                ? pick(allegiance(character.house)!)
                : ''}
          </p>
          <h3>{pick(character.name)}</h3>
          <p>{pick(character.role)}</p>
        </div>
        <ArrowUpRight className="character-arrow" size={21} />
      </Link>
      {connection && (
        <div className="character-card-detail">
          <p className="connection-role">{pick(connection.role)}</p>
          <p className="connection-timing">{pick(connection.timing)}</p>
          <Link
            className="button secondary small character-card-cta"
            to={`/characters/${character.slug}`}
          >
            {t('characterDetails')}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      )}
      <FavoriteButton id={`character:${character.slug}`} className="card-favorite" />
    </article>
  )
}
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="empty-state">
      <Bookmark size={32} strokeWidth={1} />
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  )
}
export function WatchLink({
  season,
  number,
  children,
}: {
  season: number
  number: number
  children: ReactNode
}) {
  return (
    <Link className="button primary" to={`/watch/${season}/${number}`}>
      <Play size={16} />
      {children}
    </Link>
  )
}
