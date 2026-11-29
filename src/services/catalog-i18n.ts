import { characters } from '../data/people'
import { houseConnections } from '../data/house-connections'
import { characterRelations } from '../data/character-relations'
import type { Localized } from '../types'
import { houseAtmospheres } from '../data/house-atmospheres'
// Keep bilingual editorial content beside its typed entity while exposing it to
// the existing i18next engine. No duplicate translation catalog to maintain.
const keys = new WeakMap<object, string>()
export const catalogResources: { ru: Record<string, string>; en: Record<string, string> } = {
  ru: {},
  en: {},
}
function collect(value: unknown, path: string): void {
  if (!value || typeof value !== 'object') return
  if (
    'ru' in value &&
    'en' in value &&
    typeof value.ru === 'string' &&
    typeof value.en === 'string'
  ) {
    const key = path.replace(/[^a-zA-Z0-9_-]/g, '_')
    keys.set(value, key)
    catalogResources.ru[key] = value.ru
    catalogResources.en[key] = value.en
    return
  }
  Object.entries(value).forEach(([key, child]) => collect(child, `${path}_${key}`))
}
characters.forEach((c) => collect(c, `character_${c.id}`))
houseConnections.forEach((c) => collect(c, `connection_${c.id}`))
characterRelations.forEach((r) => collect(r, `relation_${r.id}`))
Object.entries(houseAtmospheres).forEach(([id, theme]) => collect(theme, `realm_${id}`))
export const localizedContentKey = (value: Localized) => keys.get(value)
