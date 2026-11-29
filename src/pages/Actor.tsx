import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'
import { characters, actors } from '../data/people'
import { useLocale } from '../services/locale'
import { Portrait, FavoriteButton } from '../components/common'
import NotFound from './NotFound'
export default function ActorPage() {
  const { slug } = useParams()
  const { txt, pick, date } = useLocale()
  const actor = actors.find((a) => a.slug === slug)
  if (!actor) return <NotFound />
  const character = characters.find((c) => c.actorSlug === actor.slug)!
  return (
    <div className="container page">
      <Link to={`/characters/${character.slug}`} className="back-link">
        <ArrowLeft size={15} />
        {pick(character.name)}
      </Link>
      <div className="profile-layout actor-profile">
        <aside>
          <Portrait actor={actor} large />
          {actor.image ? (
            <p className="image-attribution">
              <a href={actor.image.source} target="_blank" rel="noreferrer">
                {actor.image.author}
              </a>
              <br />
              <a href={actor.image.licenseUrl} target="_blank" rel="noreferrer">
                {actor.image.license}
              </a>{' '}
              · {txt('Кадрирование в интерфейсе', 'Cropped in the interface')}
            </p>
          ) : (
            <p className="content-note">
              {txt(
                'Лицензированная фотография пока не добавлена.',
                'A licensed photograph has not been added yet.',
              )}
            </p>
          )}
        </aside>
        <article className="profile-content">
          <p className="eyebrow">{txt('АКТЁРСКИЙ СОСТАВ', 'THE CAST')}</p>
          <div className="profile-heading">
            <h1>{pick(actor.name)}</h1>
            <FavoriteButton id={`actor:${actor.slug}`} />
          </div>
          <p className="profile-role">
            {txt('В роли', 'As')}{' '}
            <Link to={`/characters/${character.slug}`}>{pick(character.name)}</Link>
          </p>
          <div className="profile-facts">
            <div>
              <CalendarDays size={18} />
              <span>
                <small>{txt('Дата рождения', 'Date of birth')}</small>
                {actor.birthDate
                  ? date(actor.birthDate)
                  : txt('Точная дата не подтверждена', 'Exact date unconfirmed')}
              </span>
            </div>
            <div>
              <MapPin size={18} />
              <span>
                <small>{txt('Место рождения', 'Place of birth')}</small>
                {actor.birthplace ? pick(actor.birthplace) : txt('Не подтверждено', 'Unconfirmed')}
              </span>
            </div>
          </div>
          <h2>{txt('Биография', 'Biography')}</h2>
          <p className="biography">{pick(actor.bio)}</p>
          <h2>{txt('Известные работы', 'Notable work')}</h2>
          <ol className="works-list">
            {actor.works.map((work, i) => (
              <li key={work.en}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {pick(work)}
              </li>
            ))}
          </ol>
          <Link to={`/characters/${character.slug}`} className="actor-crosslink">
            <div>
              <p className="eyebrow">GAME OF THRONES</p>
              <h3>{pick(character.name)}</h3>
              <p>{txt('Познакомиться с персонажем', 'Meet the character')}</p>
            </div>
            <ArrowUpRight size={25} />
          </Link>
          <p className="content-note">
            {txt('Биографические сведения проверены по', 'Biographical details checked against')}{' '}
            <a href={actor.source} target="_blank" rel="noreferrer">
              Wikipedia ↗
            </a>
            . {txt('Дата проверки: 25 октября 2026.', 'Checked: October 25, 2026.')}
          </p>
        </article>
      </div>
    </div>
  )
}
