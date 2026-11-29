import { describe, it, expect } from 'vitest'
import { characters, actors } from '../src/data/people'
import { houses } from '../src/data/catalog'
import { characterIds } from '../src/types/ids'
import { houseConnections } from '../src/data/house-connections'
import { characterRelations } from '../src/data/character-relations'
import { characterImages } from '../src/data/character-images'
import {
  connectionsForHouse,
  connectionsForCharacter,
  relationsForCharacter,
} from '../src/services/characters'
import { searchCatalog } from '../src/services/search'
import { localizedContentKey } from '../src/services/catalog-i18n'
import i18n from '../src/services/i18n'
import type { CharacterId, HouseId } from '../src/types'
const connection = (id: CharacterId, houseId: HouseId) =>
  houseConnections.filter((c) => c.characterId === id && c.houseId === houseId)
describe('HBO character catalog and house graph', () => {
  it('has 70 canonical profiles, stable IDs, and meaningful bilingual content', () => {
    expect(characters).toHaveLength(70)
    expect(characters.map((c) => c.id)).toEqual([...characterIds])
    expect(new Set(characters.map((c) => c.slug)).size).toBe(70)
    for (const c of characters) {
      expect(c.id).toBe(c.slug)
      expect(c.name.ru).toBeTruthy()
      expect(c.name.en).toBeTruthy()
      expect(c.intro.ru.length).toBeGreaterThan(50)
      expect(c.intro.en.length).toBeGreaterThan(50)
      expect(c.story.ru.length).toBeGreaterThan(50)
      expect(c.titles.length).toBeGreaterThan(0)
      expect(c.sources.length).toBeGreaterThan(0)
      if (c.appearance === 'on-screen') {
        expect(c.cast.length).toBeGreaterThan(0)
        for (const actor of c.cast) {
          expect(actor.name.ru).toBeTruthy()
          expect(actor.name.en).toBeTruthy()
          expect(actor.source).toMatch(/^https:\/\//)
        }
      } else {
        expect(c.castNote?.ru).toBeTruthy()
        expect(c.seasons).toEqual([])
      }
    }
  })
  it('fills all nine houses and validates every reference without duplicating profiles', () => {
    expect(new Set(houseConnections.map((c) => c.id)).size).toBe(houseConnections.length)
    for (const h of houses) {
      const safe = connectionsForHouse(h.slug, true)
      expect(safe.some((c) => c.group === 'family')).toBe(true)
      expect(safe.length).toBeGreaterThanOrEqual(3)
    }
    for (const c of houseConnections) {
      expect(characters.some((p) => p.id === c.characterId)).toBe(true)
      expect(houses.some((h) => h.slug === c.houseId)).toBe(true)
      expect(c.role.ru).toBeTruthy()
      expect(c.role.en).toBeTruthy()
      expect(c.timing.ru).toBeTruthy()
      expect(c.source).toMatch(/^https:\/\//)
    }
    expect(new Set(characterRelations.map((r) => r.id)).size).toBe(characterRelations.length)
    for (const r of characterRelations) {
      expect(characters.some((c) => c.id === r.fromId)).toBe(true)
      expect(characters.some((c) => c.id === r.toId)).toBe(true)
      expect(r.fromId).not.toBe(r.toId)
      expect(r.fromLabel.ru).toBeTruthy()
      expect(r.toLabel.en).toBeTruthy()
    }
    for (const c of characters) expect(relationsForCharacter(c.id, false).length).toBeGreaterThan(0)
  })
  it('distinguishes birth, marriage, wards, partners and temporary service', () => {
    expect(connection('catelyn-stark', 'tully')[0].group).toBe('family')
    expect(connection('catelyn-stark', 'stark')[0].group).toBe('marriage')
    expect(connection('lysa-arryn', 'tully')[0].group).toBe('family')
    expect(connection('lysa-arryn', 'arryn')[0].group).toBe('marriage')
    expect(connection('olenna-tyrell', 'tyrell')[0].group).toBe('marriage')
    expect(connection('theon-greyjoy', 'stark')[0].group).toBe('service')
    expect(connection('theon-greyjoy', 'greyjoy')[0].group).toBe('family')
    expect(connection('ellaria-sand', 'martell').every((c) => c.group === 'service')).toBe(true)
    expect(connection('myrcella-baratheon', 'martell').every((c) => c.group === 'service')).toBe(
      true,
    )
    expect(connection('davos-seaworth', 'baratheon')[0].group).toBe('service')
    expect(connection('sandor-clegane', 'lannister')[0].group).toBe('service')
  })
  it('keeps parentage, later marriages and changing allegiances behind spoilers', () => {
    for (const id of ['jon-snow', 'maester-aemon'] as const) {
      expect(connectionsForHouse('targaryen', true).some((c) => c.characterId === id)).toBe(false)
      expect(connectionsForHouse('targaryen', false).some((c) => c.characterId === id)).toBe(true)
    }
    expect(connectionsForHouse('baratheon', true).some((c) => c.characterId === 'gendry')).toBe(
      false,
    )
    expect(
      connectionsForCharacter('sansa-stark', true).some((c) => c.houseId === 'lannister'),
    ).toBe(false)
    expect(
      connectionsForHouse('lannister', true).some((c) => c.characterId === 'randyll-tarly'),
    ).toBe(false)
    expect(
      relationsForCharacter('jon-snow', true).some((r) => r.character.id === 'rhaegar-targaryen'),
    ).toBe(false)
    for (const child of ['joffrey-baratheon', 'tommen-baratheon', 'myrcella-baratheon'] as const) {
      expect(
        relationsForCharacter(child, true).some((r) => r.character.id === 'jaime-lannister'),
      ).toBe(false)
      expect(
        relationsForCharacter(child, true).some((r) => r.character.id === 'robert-baratheon'),
      ).toBe(true)
    }
  })
  it('includes multiple HBO performers and explicitly marks an uncast mentioned character', () => {
    expect(
      characters.find((c) => c.id === 'myrcella-baratheon')?.cast.map((c) => c.name.en),
    ).toEqual(['Aimee Richardson', 'Nell Tiger Free'])
    expect(characters.find((c) => c.id === 'gregor-clegane')?.cast).toHaveLength(3)
    const elia = characters.find((c) => c.id === 'elia-martell')!
    expect(elia.appearance).toBe('mentioned')
    expect(elia.cast).toEqual([])
    for (const name of [
      'Arianne Martell',
      'Quentyn Martell',
      'Willas Tyrell',
      'Garlan Tyrell',
      'Victarion Greyjoy',
    ])
      expect(characters.some((c) => c.name.en === name)).toBe(false)
  })
  it('searches new characters and performers in both languages without indexing secret titles', () => {
    expect(searchCatalog('Маргери')[0].path).toBe('/characters/margaery-tyrell')
    expect(searchCatalog('Oberyn')[0].path).toBe('/characters/oberyn-martell')
    expect(searchCatalog('Pedro Pascal', 'actor')[0].path).toBe('/characters/oberyn-martell#cast')
    expect(searchCatalog('Lord of Storm’s End').some((r) => r.path === '/characters/gendry')).toBe(
      false,
    )
  })
  it('registers new data with i18next and retains separate real actor portraits', async () => {
    const c = characters.find((c) => c.id === 'margaery-tyrell')!
    const key = localizedContentKey(c.intro)!
    expect(key).toBeTruthy()
    expect(i18n.t(key, { ns: 'catalog', lng: 'ru' })).toBe(c.intro.ru)
    expect(i18n.t(key, { ns: 'catalog', lng: 'en' })).toBe(c.intro.en)
    expect(actors).toHaveLength(20)
    expect(actors.every((a) => Boolean(a.image))).toBe(true)
    for (const [id, image] of Object.entries(characterImages)) {
      expect(image.characterId).toBe(id)
      expect(image.rightsVerified).toBe(true)
      expect(['series-still', 'official-promo']).toContain(image.kind)
      expect(image.source).toBeTruthy()
      expect(image.licenseUrl).toBeTruthy()
      expect(image.alt.ru).toBeTruthy()
      expect(actors.some((a) => a.image?.src === image.src)).toBe(false)
    }
  })
})
