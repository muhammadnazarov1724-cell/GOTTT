import { characters, actors } from '../data/people'
import { episodes } from '../data/catalog'
import type { Localized } from '../types'
export interface SearchResult {
  id: string
  title: Localized
  detail: Localized
  path: string
  type: 'episode' | 'character' | 'actor'
}
const normalize = (s: string) =>
  s
    .toLocaleLowerCase()
    .replaceAll('ё', 'е')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
const index: SearchResult[] = [
  ...characters.map((c) => ({
    id: 'character:' + c.slug,
    title: c.name,
    detail: c.role,
    path: '/characters/' + c.slug,
    type: 'character' as const,
  })),
  ...actors.map((a) => ({
    id: 'actor:' + a.slug,
    title: a.name,
    detail: { ru: 'Актёр / актриса', en: 'Cast member' },
    path: '/actors/' + a.slug,
    type: 'actor' as const,
  })),
  ...characters.flatMap((c) =>
    c.cast
      .filter((credit) => !credit.actorSlug)
      .map((credit) => ({
        id: `cast:${c.id}:${credit.name.en}`,
        title: credit.name,
        detail: { ru: `В роли: ${c.name.ru}`, en: `As: ${c.name.en}` },
        path: `/characters/${c.slug}#cast`,
        type: 'actor' as const,
      })),
  ),
  ...episodes.map((e) => ({
    id: e.id,
    title: e.title,
    detail: {
      ru: `Сезон ${e.season} · Серия ${e.number}`,
      en: `Season ${e.season} · Episode ${e.number}`,
    },
    path: `/watch/${e.season}/${e.number}`,
    type: 'episode' as const,
  })),
]
export function searchCatalog(query: string, type?: SearchResult['type']) {
  const q = normalize(query.trim()).slice(0, 200)
  return q.length < 2
    ? []
    : index.filter(
        (r) =>
          (!type || r.type === type) &&
          normalize(
            Object.values(r.title).join(' ') + ' ' + Object.values(r.detail).join(' '),
          ).includes(q),
      )
}
