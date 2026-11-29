import { Link } from 'react-router-dom'
import { Compass, ArrowLeft } from 'lucide-react'
import { useLocale } from '../services/locale'
export default function NotFound() {
  const { txt } = useLocale()
  return (
    <div className="container not-found">
      <Compass size={90} strokeWidth={0.6} />
      <p className="eyebrow">404 · TERRA INCOGNITA</p>
      <h1>{txt('За краем карты', 'Beyond the map')}</h1>
      <p>
        {txt(
          'Такой страницы нет в наших хрониках. Возможно, путь был указан неверно.',
          'This page is missing from our chronicles. The path may have been mistyped.',
        )}
      </p>
      <Link to="/" className="button primary">
        <ArrowLeft size={17} />
        {txt('Вернуться домой', 'Return home')}
      </Link>
    </div>
  )
}
