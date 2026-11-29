import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, Compass, Play, Shield, Snowflake } from 'lucide-react'
import { useLocale } from '../services/locale'
import { usePreferences } from '../services/preferences'
import { seasons, houses, episodes } from '../data/catalog'
import { characters } from '../data/people'
import { mediaFor } from '../data/media'
import { SectionHeading, SeasonCard, CharacterCard } from '../components/common'
import { Sigil } from '../components/Sigil'
import HomeAtmosphere from '../components/HomeAtmosphere'
export default function Home() {
  const { txt, pick, t } = useLocale()
  const { progress } = usePreferences()
  const resume = Object.entries(progress)
    .filter(
      ([id, p]) =>
        p.position > 0 && p.position / p.duration < 0.95 && episodes.some((e) => e.id === id),
    )
    .sort((a, b) => b[1].updatedAt - a[1].updatedAt)[0]
  const resumeEpisode = resume && episodes.find((e) => e.id === resume[0])
  return (
    <>
      <section className="hero">
        <picture className="hero-picture">
          <source media="(max-width: 600px)" srcSet="/images/throne-small.jpg" />
          <img src="/images/throne.jpg" alt="" fetchPriority="high" />
        </picture>
        <div className="hero-gradient" />
        <HomeAtmosphere />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span />
              {txt('МИР ЛЬДА И ПЛАМЕНИ', 'A WORLD OF ICE AND FIRE')}
            </div>
            <p className="hero-original">GAME OF THRONES</p>
            <h1>
              {txt('Игра', 'Game of')}
              <br />
              <span>{txt('престолов', 'Thrones')}</span>
            </h1>
            <div className="hero-details">
              <span>2011 — 2019</span>
              <i />
              <span>8 {txt('сезонов', 'seasons')}</span>
              <i />
              <span>73 {txt('серии', 'episodes')}</span>
              <span className="age-badge">18+</span>
            </div>
            <p className="hero-description">
              {txt('Семь королевств. Один Железный трон.', 'Seven kingdoms. One Iron Throne.')}
              <br />
              {txt(
                'Войдите в мир, где честь имеет цену, власть — последствия, а зима всегда близко.',
                'Enter a world where honor has a price, power has consequences, and winter is always coming.',
              )}
            </p>
            <div className="hero-actions">
              <Link to="/seasons" className="button primary">
                <Play size={16} fill="currentColor" />
                {t('allSeasons')}
              </Link>
              <Link to="/about" className="button secondary">
                <BookOpen size={17} />
                {t('about')}
              </Link>
            </div>
            <div className="hero-note">
              <Shield size={13} />
              {txt(
                'Фанатский путеводитель по оригинальному сериалу',
                'A fan’s guide to the original series',
              )}
            </div>
          </div>
          <div className="hero-side-note">
            <span>VALAR MORGHULIS</span>
            <span className="vertical-rule" />
            <small>{txt('ХРОНИКИ ВЕСТЕРОСА', 'THE WESTEROS CHRONICLES')}</small>
          </div>
          <div className="hero-bottom">
            <span>
              01 <span className="hero-bottom-line" /> 08
            </span>
            <span>
              <Snowflake size={13} />
              {txt('ЗИМА БЛИЗКО', 'WINTER IS COMING')}
            </span>
            <a href="#seasons" aria-label={txt('К сезонам', 'Go to seasons')}>
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
      <div className="container">
        {resumeEpisode && (
          <section className="resume-section">
            <SectionHeading title={txt('Продолжить историю', 'Continue the story')} />
            <Link
              to={`/watch/${resumeEpisode.season}/${resumeEpisode.number}`}
              className="resume-card"
            >
              <span className="resume-play">
                <Play size={22} />
              </span>
              <div>
                <p className="eyebrow">
                  {t('season')} {resumeEpisode.season} · {txt('Серия', 'Episode')}{' '}
                  {resumeEpisode.number}
                </p>
                <h3>{pick(resumeEpisode.title)}</h3>
                <div className="progress-track">
                  <span
                    style={{
                      width: `${Math.min(100, (resume[1].position / resume[1].duration) * 100)}%`,
                    }}
                  />
                </div>
                <small>
                  {Math.floor(resume[1].position / 60)} {txt('мин просмотрено', 'min watched')}
                  {mediaFor(resumeEpisode.id).sources.length === 0 && ` · ${t('unavailable')}`}
                </small>
              </div>
              <ArrowUpRight size={23} />
            </Link>
          </section>
        )}
        <section className="section seasons-section" id="seasons">
          <SectionHeading
            eyebrow={txt('ВОСЕМЬ ГЛАВ ОДНОЙ ЛЕГЕНДЫ', 'EIGHT CHAPTERS. ONE LEGEND.')}
            title={txt('Все сезоны', 'All seasons')}
            description={txt(
              'От первого снега до последней битвы. Вся история — по порядку.',
              'From the first snowfall to the final battle. The complete story, in order.',
            )}
            to="/seasons"
            action={txt('Открыть каталог', 'Explore the collection')}
          />
          <div className="season-grid">
            {seasons.map((s) => (
              <SeasonCard key={s.number} season={s} />
            ))}
          </div>
        </section>
        <section className="section characters-section">
          <SectionHeading
            eyebrow={txt('ИМЕНА, КОТОРЫЕ СТАЛИ ЛЕГЕНДОЙ', 'NAMES THAT BECAME LEGENDS')}
            title={txt('Лица Семи Королевств', 'Faces of the Seven Kingdoms')}
            description={txt(
              'Герои, чьи решения меняют судьбу целого мира.',
              'The people whose choices shape an entire world.',
            )}
            to="/characters"
            action={t('allCharacters')}
          />
          <div className="home-character-grid">
            {characters.slice(0, 6).map((c) => (
              <CharacterCard key={c.slug} character={c} />
            ))}
          </div>
        </section>
      </div>
      <section className="houses-band">
        <div className="container">
          <SectionHeading
            eyebrow={txt('КРОВЬ. ЧЕСТЬ. НАСЛЕДИЕ.', 'BLOOD. HONOR. LEGACY.')}
            title={txt('Великие дома', 'The great houses')}
            to="/houses"
            action={t('allHouses')}
          />
          <div className="home-house-grid">
            {houses.slice(0, 5).map((h) => (
              <Link to={`/houses/${h.slug}`} key={h.slug} className="home-house">
                <Sigil kind={h.icon} />
                <h3>{pick(h.name)}</h3>
                <p>{pick(h.words)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container section world-section">
        <div className="world-art" aria-hidden="true">
          <div className="world-orbit orbit-one" />
          <div className="world-orbit orbit-two" />
          <Compass strokeWidth={0.45} />
          <span>WESTEROS · ESSOS</span>
        </div>
        <div className="world-copy">
          <p className="eyebrow">{txt('ЗА ПРЕДЕЛАМИ ЖЕЛЕЗНОГО ТРОНА', 'BEYOND THE IRON THRONE')}</p>
          <h2>
            {txt('Целый мир.', 'A whole world.')}
            <br />
            <em>{txt('Бесконечные истории.', 'Endless stories.')}</em>
          </h2>
          <p>
            {txt(
              'От ледяной Стены до залитого солнцем Дорна. От вольных городов до бескрайнего Дотракийского моря. Откройте мир, созданный Джорджем Р. Р. Мартином и воплощённый на экране HBO.',
              'From the frozen Wall to sunlit Dorne. From the Free Cities to the endless Dothraki Sea. Discover the world created by George R. R. Martin and brought to the screen by HBO.',
            )}
          </p>
          <Link to="/about" className="section-link">
            {txt('Узнать больше о сериале', 'Discover the series')}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  )
}
