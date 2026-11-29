import { describe, it, expect } from 'vitest'
import { episodes, seasons, houses, getAdjacentEpisode, seasonEpisodes } from '../src/data/catalog'
import { characters, actors } from '../src/data/people'
import { episodeMedia } from '../src/data/media'
import { searchCatalog } from '../src/services/search'
describe('original series catalog', () => {
  it('contains exactly eight seasons and 73 regular episodes', () => {
    expect(seasons.map((s) => s.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    expect(episodes).toHaveLength(73)
    expect(seasons.map((s) => seasonEpisodes(s.number).length)).toEqual([
      10, 10, 10, 10, 10, 10, 7, 6,
    ])
  })
  it('has unique IDs and consecutive episode numbers in every season', () => {
    expect(new Set(episodes.map((e) => e.id)).size).toBe(73)
    for (const season of seasons) {
      const list = seasonEpisodes(season.number)
      expect(list.map((e) => e.number)).toEqual(
        Array.from({ length: list.length }, (_, i) => i + 1),
      )
      for (const e of list) expect(e.id).toBe(`s${e.season}e${e.number}`)
    }
  })
  it('has bilingual names, original summaries, valid dates, and sourced runtimes', () => {
    for (const e of episodes) {
      expect(e.title.ru.length).toBeGreaterThan(1)
      expect(e.title.en.length).toBeGreaterThan(1)
      expect(e.description.ru.length).toBeGreaterThan(30)
      expect(e.description.en.length).toBeGreaterThan(30)
      expect(e.airDate).toMatch(/^20\d{2}-\d{2}-\d{2}$/)
      expect(Number.isNaN(Date.parse(e.airDate))).toBe(false)
      if (e.runtime !== null) {
        expect(e.runtime).toBeGreaterThanOrEqual(45)
        expect(e.runtimeSource).toMatch(/^https:\/\/en.wikipedia.org\/wiki\//)
      }
      expect(e.source).toMatch(/^https:\/\/www.tvmaze.com\/episodes\//)
    }
    expect(episodes[0].airDate).toBe('2011-04-17')
    expect(episodes.at(-1)?.airDate).toBe('2019-05-19')
    for (let i = 1; i < episodes.length; i++)
      expect(Date.parse(episodes[i].airDate)).toBeGreaterThan(Date.parse(episodes[i - 1].airDate))
  })
  it('navigates across season boundaries without skipping or wrapping', () => {
    expect(getAdjacentEpisode(episodes[9], 1)?.id).toBe('s2e1')
    expect(getAdjacentEpisode(episodes[10], -1)?.id).toBe('s1e10')
    expect(getAdjacentEpisode(episodes[0], -1)).toBeUndefined()
    expect(getAdjacentEpisode(episodes[72], 1)).toBeUndefined()
  })
  it('keeps the original actor profiles and a unique expanded character catalog', () => {
    expect(characters).toHaveLength(70)
    expect(actors).toHaveLength(20)
    expect(new Set(characters.map((c) => c.slug)).size).toBe(70)
    expect(new Set(actors.map((a) => a.slug)).size).toBe(20)
    for (const c of characters) {
      if (c.actorSlug) expect(actors.some((a) => a.slug === c.actorSlug)).toBe(true)
      expect(c.seasons.every((n) => n >= 1 && n <= 8)).toBe(true)
      expect(new Set(c.seasons).size).toBe(c.seasons.length)
    }
  })
  it('includes nine houses and connects the provided season 8 episode video', () => {
    expect(houses).toHaveLength(9)
    expect(new Set(houses.map((h) => h.slug)).size).toBe(9)
    expect(episodeMedia.s8e1.sources[0].url).toBe('/videos/S8E1.mp4')
  })
  it('keeps photo author, license and original source together', () => {
    for (const actor of actors.filter((a) => a.image)) {
      expect(actor.image?.src).toMatch(/^\/images\//)
      expect(actor.image?.author).toBeTruthy()
      expect(actor.image?.license).toMatch(/CC/)
      expect(actor.image?.licenseUrl).toMatch(/^https:\/\//)
      expect(actor.image?.source).toMatch(/^https:\/\/commons.wikimedia.org\//)
    }
  })
})
describe('bilingual search', () => {
  it('searches both alphabets independently of the UI language', () => {
    expect(searchCatalog('Джон Сноу')[0].path).toBe('/characters/jon-snow')
    expect(searchCatalog('Harington')[0].path).toBe('/actors/kit-harington')
    expect(searchCatalog('Winter Is Coming')[0].path).toBe('/watch/1/1')
  })
  it('normalizes ё, whitespace and diacritics, supports type filtering', () => {
    expect(searchCatalog('  ТЕРНЕР  ', 'actor')[0].id).toBe('actor:sophie-turner')
    expect(searchCatalog('Nikolaj', 'actor')[0].type).toBe('actor')
    expect(searchCatalog('Jon', 'episode')).toHaveLength(0)
    expect(searchCatalog('x')).toHaveLength(0)
    expect(searchCatalog('absent query')).toHaveLength(0)
  })
})
