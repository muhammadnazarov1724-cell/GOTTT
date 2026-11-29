import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Shield, UserRound, Link2, BookOpen } from 'lucide-react'
import { characters, allegiance } from '../data/people'
import { houses } from '../data/catalog'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { connectionsForCharacter, relationsForCharacter } from '../services/characters'
import { Portrait, FavoriteButton, Spoiler } from '../components/common'
import { groupTranslationKey } from '../components/HouseCharacters'
import NotFound from './NotFound'
import type { CharacterId, HouseConnection } from '../types'
function HouseLinks({ connections }: { connections: HouseConnection[] }) {
  const { pick, t } = useLocale()
  return (
    <div className="character-house-links">
      {connections.map((c) => {
        const house = houses.find((h) => h.slug === c.houseId)!
        return (
          <Link key={c.id} to={`/houses/${c.houseId}`} className="character-house-link">
            <div>
              <small>{t(groupTranslationKey[c.group])}</small>
              <strong>{pick(house.name)}</strong>
              <p>{pick(c.role)}</p>
              <span>{pick(c.timing)}</span>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        )
      })}
    </div>
  )
}
function RelationLinks({ id, onlyLate = false }: { id: CharacterId; onlyLate?: boolean }) {
  const { pick } = useLocale()
  const relations = relationsForCharacter(id, !onlyLate).filter((r) =>
    onlyLate ? r.spoiler : true,
  )
  return (
    <div className="character-relations">
      {relations.map((r) => (
        <Link key={r.id} to={`/characters/${r.character.slug}`} className="character-relation">
          <Link2 size={15} />
          <span>
            <small>{pick(r.label)}</small>
            <strong>{pick(r.character.name)}</strong>
          </span>
          <ArrowUpRight size={14} />
        </Link>
      ))}
    </div>
  )
}
export default function CharacterPage() {
  const { slug } = useParams()
  const { txt, pick, t, language } = useLocale()
  const { hideSpoilers } = usePreferences()
  const character = characters.find((c) => c.slug === slug)
  if (!character) return <NotFound />
  const primaryHouse = houses.find((h) => h.slug === character.house)
  const visibleConnections = connectionsForCharacter(character.id, true)
  const lateConnections = connectionsForCharacter(character.id, false).filter((c) => c.spoiler)
  const visibleTitles = character.titles.filter((title) => !title.spoiler)
  const lateTitles = character.titles.filter((title) => title.spoiler)
  const safeRelations = relationsForCharacter(character.id, true)
  const lateRelations = relationsForCharacter(character.id, false).filter((r) => r.spoiler)
  return (
    <div className="container page">
      <Link to="/characters" className="back-link">
        <ArrowLeft size={15} />
        {txt('Все персонажи', 'All characters')}
      </Link>
      <div className="profile-layout">
        <aside>
          <Portrait character={character} large />
          {character.image && !(hideSpoilers && character.image.spoiler) ? (
            <p className="image-attribution">
              <a href={character.image.source} target="_blank" rel="noreferrer">
                {character.image.author}
              </a>{' '}
              ·{' '}
              <a href={character.image.licenseUrl} target="_blank" rel="noreferrer">
                {character.image.license}
              </a>
            </p>
          ) : (
            <p className="content-note">{t('characterImageNotice')}</p>
          )}
        </aside>
        <article className="profile-content">
          <p className="eyebrow">
            {primaryHouse ? pick(primaryHouse.name) : pick(allegiance(character.house)!)}
          </p>
          <div className="profile-heading">
            <h1>{pick(character.name)}</h1>
            <FavoriteButton id={`character:${character.slug}`} />
          </div>
          <p className="character-original-name" lang={language === 'ru' ? 'en' : 'ru'}>
            {character.name[language === 'ru' ? 'en' : 'ru']}
          </p>
          <p className="profile-role">{pick(character.role)}</p>
          {character.appearance === 'mentioned' && (
            <p className="mentioned-badge">
              <BookOpen size={13} />
              {t('mentionedOnly')}
            </p>
          )}
          <p className="lead">{pick(character.intro)}</p>
          <div className="profile-facts">
            <div>
              <Shield size={18} />
              <span>
                <small>{txt('Исходная принадлежность', 'Initial affiliation')}</small>
                {primaryHouse ? (
                  <Link to={`/houses/${primaryHouse.slug}`}>
                    {pick(primaryHouse.name)}
                    <ArrowUpRight size={13} />
                  </Link>
                ) : (
                  pick(allegiance(character.house)!)
                )}
              </span>
            </div>
            <div>
              <UserRound size={18} />
              <span>
                <small>{txt('Исполнитель роли', 'Portrayed by')}</small>
                {character.cast.length
                  ? character.cast.map((credit, i) => (
                      <span key={credit.name.en}>
                        {i > 0 ? ', ' : ''}
                        {pick(credit.name)}
                      </span>
                    ))
                  : txt('Только упоминания', 'Mentioned only')}
              </span>
            </div>
          </div>
          <h2>{t('characterTitles')}</h2>
          <ul className="character-titles">
            {visibleTitles.map((title) => (
              <li key={title.text.en}>{pick(title.text)}</li>
            ))}
          </ul>
          {visibleConnections.length > 0 && (
            <section aria-labelledby="character-houses">
              <h2 id="character-houses">{t('houseConnections')}</h2>
              <HouseLinks connections={visibleConnections} />
            </section>
          )}
          <section aria-labelledby="character-relations">
            <h2 id="character-relations">{t('connections')}</h2>
            {safeRelations.length ? (
              <RelationLinks id={character.id} />
            ) : (
              <p className="content-note">
                {txt(
                  'Эти связи раскрываются в разделе «Путь персонажа» под предупреждением о спойлерах.',
                  'These connections are revealed in the character’s journey section behind a spoiler warning.',
                )}
              </p>
            )}
          </section>
          <section className="character-cast" id="cast" aria-labelledby="cast-heading">
            <h2 id="cast-heading">{t('castHeading')}</h2>
            {character.castNote && <p className="biography">{pick(character.castNote)}</p>}
            {character.cast.map((credit) => (
              <div className="cast-credit" key={credit.name.en}>
                <UserRound size={20} />
                <div>
                  <strong>{pick(credit.name)}</strong>
                  {credit.note && <p>{pick(credit.note)}</p>}
                  <p>
                    {txt('В роли', 'As')} {pick(character.name)}
                  </p>
                </div>
                {credit.actorSlug ? (
                  <Link to={`/actors/${credit.actorSlug}`} className="section-link">
                    {txt('Страница актёра', 'Actor profile')}
                    <ArrowUpRight size={15} />
                  </Link>
                ) : (
                  <a href={credit.source} target="_blank" rel="noreferrer" className="section-link">
                    {txt('Об актёре', 'About the performer')}
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            ))}
          </section>
          <section className="character-story" id="character-story">
            <h2>{txt('Путь персонажа', 'The character’s journey')}</h2>
            <Spoiler key={character.id}>
              <p className="biography">{pick(character.story)}</p>
              {lateTitles.length > 0 && (
                <>
                  <h3>{t('characterTitles')}</h3>
                  <ul className="character-titles">
                    {lateTitles.map((title) => (
                      <li key={title.text.en}>{pick(title.text)}</li>
                    ))}
                  </ul>
                </>
              )}
              {lateConnections.length > 0 && (
                <>
                  <h3>{t('laterConnections')}</h3>
                  <HouseLinks connections={lateConnections} />
                </>
              )}
              {lateRelations.length > 0 && (
                <>
                  <h3>{t('connections')}</h3>
                  <RelationLinks id={character.id} onlyLate />
                </>
              )}
              {character.seasons.length > 0 && (
                <div className="season-appearances">
                  <span>{txt('Сезоны появления', 'Appears in seasons')}</span>
                  {character.seasons.map((s) => (
                    <Link key={s} to={`/seasons/${s}`}>
                      {s}
                    </Link>
                  ))}
                </div>
              )}
            </Spoiler>
          </section>
          <p className="content-note">
            {t('sourceReference')}:{' '}
            {character.sources.map((source, i) => (
              <a key={source} href={source} target="_blank" rel="noreferrer">
                {i > 0 ? ' · ' : ''}
                {txt('Телевизионные персонажи HBO', 'HBO television characters')} ↗
              </a>
            ))}
          </p>
        </article>
      </div>
    </div>
  )
}
