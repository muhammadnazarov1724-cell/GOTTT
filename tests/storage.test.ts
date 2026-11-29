import { afterEach, describe, it, expect, vi } from 'vitest'
import { readStored, writeStored, isProgressMap, isStringArray } from '../src/services/storage'
afterEach(() => vi.unstubAllGlobals())
const stored = (value: string) =>
  vi.stubGlobal('localStorage', { getItem: () => value, setItem: vi.fn() })
describe('safe browser persistence', () => {
  it('recovers from corrupt JSON, wrong types and unavailable storage', () => {
    stored('{broken')
    expect(readStored('favorites', [], isStringArray)).toEqual([])
    stored('false')
    expect(readStored('favorites', [], isStringArray)).toEqual([])
    vi.stubGlobal('localStorage', {
      getItem() {
        throw Error('blocked')
      },
      setItem() {
        throw Error('quota')
      },
    })
    expect(readStored('favorites', [], isStringArray)).toEqual([])
    expect(writeStored('favorites', ['a'])).toBe(false)
  })
  it('rejects malformed progress, nonfinite values and impossible positions', () => {
    for (const v of [
      null,
      [],
      false,
      { s1e1: {} },
      { s1e1: { position: -3, duration: 10, updatedAt: 1 } },
      { s1e1: { position: 11, duration: 10, updatedAt: 1 } },
      { s1e1: { position: 1, duration: Infinity, updatedAt: 1 } },
      { __proto__: null },
      { s99e2: { position: 1, duration: 10, updatedAt: 1 } },
    ])
      expect(isProgressMap(v)).toBe(false)
  })
  it('reads valid saved progress without modifying it', () => {
    const progress = { s1e1: { position: 42, duration: 100, updatedAt: 1234 } }
    stored(JSON.stringify(progress))
    expect(readStored('progress', {}, isProgressMap)).toEqual(progress)
    expect(isStringArray(['character:jon-snow'])).toBe(true)
    expect(isStringArray([123])).toBe(false)
  })
})
