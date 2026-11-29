import { Swords } from 'lucide-react'
import { useLocale } from '../services/locale'
import type { House } from '../types'
const sigils = {
  wolf: { id: 'stark', ru: 'Герб дома Старков', en: 'Sigil of House Stark' },
  lion: { id: 'lannister', ru: 'Герб дома Ланнистеров', en: 'Sigil of House Lannister' },
  dragon: { id: 'targaryen', ru: 'Герб дома Таргариенов', en: 'Sigil of House Targaryen' },
  stag: { id: 'baratheon', ru: 'Герб дома Баратеонов', en: 'Sigil of House Baratheon' },
  kraken: { id: 'greyjoy', ru: 'Герб дома Грейджоев', en: 'Sigil of House Greyjoy' },
  rose: { id: 'tyrell', ru: 'Герб дома Тиреллов', en: 'Sigil of House Tyrell' },
  sun: { id: 'martell', ru: 'Герб дома Мартеллов', en: 'Sigil of House Martell' },
  fish: { id: 'tully', ru: 'Герб дома Талли', en: 'Sigil of House Tully' },
  falcon: { id: 'arryn', ru: 'Герб дома Арренов', en: 'Sigil of House Arryn' },
} satisfies Record<House['icon'], { id: string; ru: string; en: string }>
export function Sigil({ kind, className = '' }: { kind: House['icon']; className?: string }) {
  const { txt } = useLocale()
  const sigil = sigils[kind]
  return (
    <img
      className={`house-sigil ${className}`}
      src={`/images/houses/${sigil.id}.svg`}
      alt={txt(sigil.ru, sigil.en)}
      width={160}
      height={160}
      loading="lazy"
      decoding="async"
    />
  )
}
export function BrandMark() {
  return <Swords size={24} strokeWidth={1.2} aria-hidden="true" />
}
