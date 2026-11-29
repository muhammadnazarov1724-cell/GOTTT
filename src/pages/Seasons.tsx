import { useLocale } from '../services/locale'
import { PageHeading, SeasonCard } from '../components/common'
import { seasons } from '../data/catalog'
import { Film, Layers, CalendarDays } from 'lucide-react'
export default function Seasons() {
  const { txt } = useLocale()
  return (
    <div className="container page">
      <PageHeading
        eyebrow={txt('ПОЛНАЯ КОЛЛЕКЦИЯ', 'THE COMPLETE COLLECTION')}
        title={txt('Восемь сезонов. Одна сага', 'Eight seasons. One saga')}
        description={txt(
          'Все 73 эпизода оригинального сериала. Начните с первой главы или вернитесь к любимой.',
          'All 73 episodes of the original series. Start with the first chapter or revisit a favorite.',
        )}
      />
      <div className="catalog-stats">
        <span>
          <Layers size={16} />8 {txt('сезонов', 'seasons')}
        </span>
        <span>
          <Film size={16} />
          73 {txt('эпизода', 'episodes')}
        </span>
        <span>
          <CalendarDays size={16} />
          2011 — 2019
        </span>
      </div>
      <div className="season-grid catalog-grid">
        {seasons.map((s) => (
          <SeasonCard season={s} key={s.number} />
        ))}
      </div>
      <p className="content-note">
        {txt(
          'Иллюстративные обложки созданы для проекта. Полные эпизоды не подключены. Русские названия приведены как редакционные переводы и могут отличаться у разных локализаторов.',
          'Illustrative covers were created for this project. Full episodes are not connected. Russian episode titles are editorial translations and may vary between localizations.',
        )}
      </p>
    </div>
  )
}
