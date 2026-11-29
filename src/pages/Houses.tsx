import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, ArrowLeft, ArrowRight, MapPin, Flag, Castle } from 'lucide-react'
import { houses } from '../data/catalog'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { houseConnections } from '../data/house-connections'
import { PageHeading, FavoriteButton, Spoiler } from '../components/common'
import HouseCharacters from '../components/HouseCharacters'
import { Sigil } from '../components/Sigil'
import NotFound from './NotFound'
import HouseRealmHero from '../components/HouseRealmHero'
import { houseAtmospheres } from '../data/house-atmospheres'
import type { CSSProperties } from 'react'
export default function Houses() {
  const { txt, pick, t } = useLocale()
  return (
    <div className="container page">
      <PageHeading
        eyebrow={txt('РОДОСЛОВНАЯ ВЛАСТИ', 'THE BLOODLINES OF POWER')}
        title={txt('Кровь. Честь. Наследие', 'Blood. Honor. Legacy')}
        description={t('houseCatalogIntro')}
      />
      <div className="house-grid">
        {houses.map((h, i) => (
          <article
            className="house-card"
            key={h.slug}
            style={{ '--house-color': h.color } as CSSProperties}
          >
            <FavoriteButton id={`house:${h.slug}`} className="card-favorite" />
            <Link to={`/houses/${h.slug}`}>
              <span className="house-index">{String(i + 1).padStart(2, '0')}</span>
              <Sigil kind={h.icon} />
              <p className="eyebrow">{pick(h.region)}</p>
              <h2>{pick(h.name)}</h2>
              <p className="house-motto">«{pick(h.words)}»</p>
              <span className="house-explore">
                {txt('История дома', 'Explore the house')}
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </article>
        ))}
      </div>
      <p className="content-note">
        {txt(
          'Геральдика домов Вестероса. Исходные изображения и ссылки на материалы — в разделе «Источники».',
          'Heraldry of the houses of Westeros. Image sources and references are listed in Sources & credits.',
        )}
      </p>
    </div>
  )
}
export function HousePage() {
  const { slug } = useParams()
  const { txt, pick, t } = useLocale()
  const { hideSpoilers } = usePreferences()
  const house = houses.find((h) => h.slug === slug)
  if (!house) return <NotFound />
  const theme = houseAtmospheres[house.slug]
  const index = houses.findIndex((h) => h.slug === house.slug)
  const previous = houses[(index + houses.length - 1) % houses.length]
  const next = houses[(index + 1) % houses.length]
  const connections = houseConnections.filter((c) => c.houseId === house.slug)
  const visible = hideSpoilers ? connections.filter((c) => !c.spoiler) : connections
  const later = connections.filter((c) => c.spoiler)
  return (
    <div
      className={`house-realm realm-${house.slug}`}
      style={
        {
          '--realm-accent': theme.accent,
          '--realm-glow': theme.glow,
          '--house-color': house.color,
        } as CSSProperties
      }
    >
      <div className="container page realm-page">
        <HouseRealmHero key={house.slug} house={house} />
        <div className="house-facts realm-facts">
          <div>
            <MapPin size={22} />
            <small>{txt('Территория', 'Region')}</small>
            <strong>{pick(house.region)}</strong>
          </div>
          <div>
            <Castle size={22} />
            <small>{txt('Резиденция', 'Seat')}</small>
            <strong>{pick(house.seat)}</strong>
          </div>
          <div>
            <Flag size={22} />
            <small>{txt('Символ', 'Heraldry')}</small>
            <strong>{pick(house.symbol)}</strong>
          </div>
        </div>
        <section className="realm-lore">
          <div>
            <p className="eyebrow">{txt('ДУХ ВЛАДЕНИЙ', 'THE SPIRIT OF THE REALM')}</p>
            <h2>{pick(theme.landscape)}</h2>
          </div>
          <p>{pick(theme.spirit)}</p>
        </section>
        <div className="section-heading" id="house-characters">
          <div>
            <p className="eyebrow">{txt('РОДСТВО И ПРИСЯГА', 'KINSHIP AND ALLEGIANCE')}</p>
            <h2>{t('houseCharacters')}</h2>
            <p className="muted">{t('connectionTiming')}</p>
          </div>
        </div>
        <HouseCharacters connections={visible} />
        {hideSpoilers && later.length > 0 && (
          <section className="later-connections">
            <h3>{t('laterConnections')}</h3>
            <Spoiler key={house.slug}>
              <HouseCharacters connections={later} idPrefix="later" />
            </Spoiler>
          </section>
        )}
        <nav
          className="realm-navigation"
          aria-label={txt('Другие великие дома', 'Other great houses')}
        >
          <Link to={`/houses/${previous.slug}`}>
            <ArrowLeft size={17} />
            <span>
              <small>{txt('Предыдущий дом', 'Previous house')}</small>
              {pick(previous.name)}
            </span>
          </Link>
          <Link to="/houses" className="realm-navigation-all">
            {txt('Все девять домов', 'All nine houses')}
          </Link>
          <Link to={`/houses/${next.slug}`}>
            <span>
              <small>{txt('Следующий дом', 'Next house')}</small>
              {pick(next.name)}
            </span>
            <ArrowRight size={17} />
          </Link>
        </nav>
        <p className="content-note">
          {txt('Сведения о домах:', 'House reference:')}{' '}
          <a
            href="https://awoiaf.westeros.org/index.php/Houses_of_Westeros"
            target="_blank"
            rel="noreferrer"
          >
            A Wiki of Ice and Fire
          </a>
          .{' '}
          {txt(
            'Исторические территории указаны для начала саги. Период каждой связи подписан отдельно.',
            'Historical territories reflect the start of the saga. Each connection has its own time context.',
          )}
        </p>
      </div>
    </div>
  )
}
