import { useEffect, useRef, useState } from 'react'
import { Pause, Sparkles } from 'lucide-react'
import { useLocale } from '../services/locale'
import { readStored, writeStored } from '../services/storage'
import RealmEffects from './RealmEffects'
import './HomeAtmosphere.css'

// Articulated silhouettes stay sharp at every size; no video or image requests.
function FlyingDragon() {
  return (
    <svg viewBox="0 0 360 180" className="home-dragon" fill="currentColor">
      <g className="home-dragon-wing home-dragon-wing-far">
        <path d="M167 107Q171 55 224 17L214 54Q239 41 269 42L245 61Q273 62 290 78Q251 74 233 96Q215 86 200 111Z" />
        <path className="home-wing-bone" d="M168 107L224 17M168 107L245 61M168 107L233 96" />
      </g>
      <path d="M182 101Q160 111 130 111Q88 110 56 132Q32 149 9 132Q38 143 55 122Q93 87 148 93L178 87Z" />
      <path d="M135 101L130 91L143 95L146 83L155 92L163 79L170 91L181 80L185 96Z" />
      <g className="home-dragon-wing home-dragon-wing-near">
        <path d="M168 109Q146 61 91 12L99 49Q71 35 34 40L59 63Q30 62 15 84Q59 75 76 102Q102 88 117 121Z" />
        <path className="home-wing-bone" d="M168 109L91 12M168 109L59 63M168 109L76 102" />
      </g>
      <path d="M140 103Q158 84 182 87Q194 89 207 75L227 55L239 53L244 63L257 67L261 75L247 81L232 77Q218 105 196 114Q170 124 140 112Z" />
      <path d="M227 60L220 46L235 55L239 42L244 64M174 111L183 129L198 134L183 137L170 126L164 113M151 109L150 129L164 137L147 134L140 117Z" />
      <path className="home-dragon-ridge" d="M148 104Q176 96 191 101Q213 93 233 66" />
      <circle cx="246" cy="69" r="1.7" fill="#e5a36a" />
      <g className="home-dragon-fire">
        <path d="M257 75Q281 65 303 78L340 86L311 88L325 99L297 90Q276 94 257 77Z" fill="#cc6c35" />
        <path d="M259 76L312 84L286 86Z" fill="#f7cf88" />
      </g>
    </svg>
  )
}

function Warrior({ opponent = false }: { opponent?: boolean }) {
  return (
    <g transform={opponent ? 'translate(355 0) scale(-1 1)' : undefined}>
      <g className={`home-warrior ${opponent ? 'home-warrior-two' : 'home-warrior-one'}`}>
        <path className="home-warrior-cloak" d="M105 66Q79 60 66 87L47 139Q77 135 98 148L119 89Z" />
        <path d="M83 118Q93 114 101 122L97 145L85 163L88 169Q76 174 64 171L65 166L77 160L80 140ZM104 119Q115 115 119 126L124 144L137 161Q144 164 144 170L127 170L113 155L100 133Z" />
        <path d="M92 64Q104 61 113 67Q124 78 125 98L118 123Q98 126 78 122L81 92Q81 76 92 64Z" />
        <path
          className="home-warrior-plate"
          d="M87 74Q95 67 105 70L115 88Q116 100 109 109L84 107Q81 90 87 74Z"
        />
        <path d="M92 39Q96 30 107 33Q117 35 117 45L118 55L110 67L95 63L87 52Z" />
        <path
          className="home-warrior-helmet"
          d="M90 44Q92 34 102 35Q112 35 116 44L119 52L106 50L106 63L99 60L99 50L88 53Z"
        />
        <path className="home-warrior-visor" d="M108 51L119 50" />
        <path d="M82 80L67 93L66 115L76 119L82 99L94 88Z" />
        <path className="home-warrior-shield" d="M59 91L76 86L87 98L83 123L70 136L57 116Z" />
        <path className="home-warrior-shield-line" d="M72 95L74 123M62 107L81 105" />
        <g className="home-warrior-strike">
          <path d="M110 74L130 77L149 66L156 73L135 92L114 87Z" />
          <path className="home-warrior-sword" d="M147 71L198 17L200 12L195 16L143 68Z" />
          <path className="home-warrior-hilt" d="M137 62L153 78M146 70L136 82" />
        </g>
        <path className="home-warrior-trim" d="M82 118L116 119M84 139L92 143M117 143L123 146" />
      </g>
    </g>
  )
}

function Duel() {
  return (
    <svg className="home-duel" viewBox="0 0 355 185" fill="currentColor">
      <ellipse className="home-duel-ground" cx="177" cy="174" rx="141" ry="9" />
      <Warrior />
      <Warrior opponent />
      <g className="home-duel-sparks" stroke="#efbc77" strokeWidth="1.5" strokeLinecap="round">
        <path d="M177 52L177 38M183 56L194 45M184 63L201 65M171 57L159 46M170 63L154 67M180 69L186 81" />
        <circle cx="177" cy="60" r="3" fill="#f1c78f" stroke="none" />
      </g>
    </svg>
  )
}

export default function HomeAtmosphere() {
  const { txt } = useLocale()
  const root = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(() =>
    readStored('home-atmosphere', true, (value): value is boolean => typeof value === 'boolean'),
  )
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const motionChange = () => setReducedMotion(media.matches)
    const visibilityChange = () => setPageVisible(!document.hidden)
    media.addEventListener('change', motionChange)
    document.addEventListener('visibilitychange', visibilityChange)
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    if (root.current) observer.observe(root.current)
    return () => {
      media.removeEventListener('change', motionChange)
      document.removeEventListener('visibilitychange', visibilityChange)
      observer.disconnect()
    }
  }, [])
  const active = enabled && !reducedMotion
  return (
    <div className="home-atmosphere" ref={root} data-paused={!inView || !pageVisible}>
      {active && (
        <div className="home-atmosphere-art" aria-hidden="true">
          <div className="home-fantasy-sky">
            <div className="home-dragon-flight home-dragon-flight-near">
              <FlyingDragon />
            </div>
            <div className="home-dragon-flight home-dragon-flight-far">
              <FlyingDragon />
            </div>
            <div className="home-dragon-flight home-dragon-flight-distant">
              <FlyingDragon />
            </div>
          </div>
          <div className="home-battlefield">
            <Duel />
          </div>
          <div className="home-fantasy-mist home-fantasy-mist-one" />
          <div className="home-fantasy-mist home-fantasy-mist-two" />
          <div className="home-fantasy-firelight" />
          <RealmEffects effect="embers" />
        </div>
      )}
      <button
        className="home-atmosphere-toggle"
        type="button"
        aria-pressed={active}
        disabled={reducedMotion}
        title={
          reducedMotion
            ? txt(
                'Анимация отключена настройками вашего устройства',
                'Motion is reduced by your device settings',
              )
            : txt(
                'Включить или выключить драконов, поединок и эффекты',
                'Turn dragons, the duel and atmosphere on or off',
              )
        }
        onClick={() => {
          setEnabled(!enabled)
          writeStored('home-atmosphere', !enabled)
        }}
      >
        {active ? <Sparkles size={14} /> : <Pause size={14} />}
        {reducedMotion
          ? txt('Без анимации', 'Reduced motion')
          : active
            ? txt('Живой Вестерос', 'Westeros comes alive')
            : txt('Оживить Вестерос', 'Bring Westeros to life')}
      </button>
    </div>
  )
}
