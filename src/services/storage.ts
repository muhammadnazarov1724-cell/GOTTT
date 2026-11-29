import type { Progress } from '../types'
const prefix = 'westeros.v1.'
export function readStored<T>(key: string, fallback: T, valid: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(prefix + key)
    if (raw === null) return fallback
    const value: unknown = JSON.parse(raw)
    return valid(value) ? value : fallback
  } catch {
    return fallback
  }
}
export function writeStored(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
export const isStringArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.length <= 1000 && v.every((x) => typeof x === 'string' && x.length < 150)
export const isProgressMap = (v: unknown): v is Record<string, Progress> => {
  if (
    typeof v !== 'object' ||
    v === null ||
    Array.isArray(v) ||
    Object.getPrototypeOf(v) !== Object.prototype ||
    Object.keys(v).length > 73
  )
    return false
  return Object.entries(v).every(
    ([key, p]) =>
      /^s[1-8]e(?:[1-9]|10)$/.test(key) &&
      p &&
      typeof p === 'object' &&
      'position' in p &&
      'duration' in p &&
      'updatedAt' in p &&
      typeof p.position === 'number' &&
      Number.isFinite(p.position) &&
      p.position >= 0 &&
      typeof p.duration === 'number' &&
      Number.isFinite(p.duration) &&
      p.duration > 0 &&
      p.position <= p.duration &&
      typeof p.updatedAt === 'number' &&
      Number.isFinite(p.updatedAt) &&
      p.updatedAt >= 0,
  )
}
