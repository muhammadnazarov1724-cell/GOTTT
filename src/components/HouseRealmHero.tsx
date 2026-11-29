import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft, Sparkles, Wind, Pause } from 'lucide-react'
import { useLocale } from '../services/locale'
import { readStored, writeStored } from '../services/storage'
import { houseAtmospheres } from '../data/house-atmospheres'
import { FavoriteButton } from './common'
import { Sigil } from './Sigil'
import RealmEffects from './RealmEffects'
import type { House } from '../types'
export default function HouseRealmHero({ house }: { house: House }) {
  const { txt, pick } = useLocale()
  const theme = houseAtmospheres[house.slug]
  const [effects, setEffects] = useState(() =>
    readStored('house-effects', true, (v): v is boolean => typeof v === 'boolean'),
  )
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setReducedMotion(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  const active = effects && !reducedMotion
  const toggle = () => {
    setEffects(!effects)
    writeStored('house-effects', !effects)
  }
  return (
    <section
      className={`realm-hero ${active ? 'realm-is-animated' : ''}`}
      aria-label={txt('Владения дома: ', 'The realm of House ') + pick(house.name)}
      data-realm={house.slug}
      style={
        {
          '--realm-image': `url("${theme.image}")`,
          '--realm-image-mobile': `url("${theme.image.replace('.jpg', '-small.jpg')}")`,
        } as CSSProperties
      }
    >
      <div className="realm-scene-fill" aria-hidden="true" />
      <div className="realm-scene" aria-hidden="true" />
      <div className="realm-shade" aria-hidden="true" />
      {active && <RealmEffects effect={theme.effect} />}
      <div className="realm-topbar">
        <Link className="back-link" to="/houses">
          <ArrowLeft size={15} />
          {txt('Великие дома', 'Great houses')}
        </Link>
        <button
          type="button"
          className="realm-effects-toggle"
          onClick={toggle}
          aria-pressed={active}
          disabled={reducedMotion}
          title={
            reducedMotion
              ? txt(
                  'Анимация отключена настройками вашего устройства',
                  'Motion is reduced by your device settings',
                )
              : txt('Включить или выключить эффекты', 'Turn atmosphere effects on or off')
          }
        >
          {active ? <Wind size={14} /> : <Pause size={14} />}
          <span>
            {reducedMotion
              ? txt('Без анимации', 'Reduced motion')
              : active
                ? txt('Атмосфера включена', 'Atmosphere on')
                : txt('Эффекты выключены', 'Effects off')}
          </span>
        </button>
      </div>
      <div className="realm-hero-copy">
        <div className="realm-house-identity">
          <Sigil kind={house.icon} />
          <div>
            <span className="eyebrow">
              {txt('ВЕЛИКИЙ ДОМ ВЕСТЕРОСА', 'A GREAT HOUSE OF WESTEROS')}
            </span>
            <span className="realm-location">{pick(house.region)}</span>
          </div>
        </div>
        <div className="realm-name-row">
          <h1>{pick(house.name)}</h1>
          <FavoriteButton id={`house:${house.slug}`} />
        </div>
        <p className="realm-motto">{pick(house.words)}</p>
        <p className="realm-intro">{pick(theme.title)}</p>
        <p className="realm-description">{pick(house.description)}</p>
        <a className="realm-explore" href="#house-characters">
          {txt('Познакомиться с домом', 'Meet the house')}
          <ArrowDown size={15} />
        </a>
      </div>
      <div className="realm-scene-caption">
        <span />
        {pick(theme.creature)}
      </div>
      <div className="realm-hero-bottom">
        <div className="realm-elements">
          {theme.elements.map((element) => (
            <span key={element.en}>{pick(element)}</span>
          ))}
        </div>
        <span className="realm-chapter">
          <Sparkles size={13} />
          {theme.chapter} <i /> IX
        </span>
      </div>
    </section>
  )
}
