import type { CharacterId, HouseId, AffiliationId } from './ids'
export type { CharacterId, HouseId, AffiliationId } from './ids'
export type Language = 'ru' | 'en'
export type Localized = Record<Language, string>
export interface Episode {
  id: string
  season: number
  number: number
  title: Localized
  airDate: string
  runtime: number | null
  runtimeSource?: string
  description: Localized
  source: string
}
export interface Season {
  number: number
  year: number
  title: Localized
  description: Localized
  color: string
  image?: string
}
export interface PersonImage {
  src: string
  author: string
  license: string
  source: string
  licenseUrl: string
  objectPosition?: string
  srcSet?: string
}
export interface CharacterImage extends PersonImage {
  kind: 'series-still' | 'official-promo'
  characterId: CharacterId
  rightsVerified: true
  spoiler: boolean
  alt: Localized
}
export interface CastCredit {
  name: Localized
  source: string
  actorSlug?: string
  note?: Localized
}
export interface CharacterTitle {
  text: Localized
  spoiler: boolean
}
export interface Actor {
  slug: string
  name: Localized
  birthDate: string | null
  birthplace: Localized | null
  bio: Localized
  works: Localized[]
  source: string
  image?: PersonImage
}
export interface Character {
  id: CharacterId
  slug: CharacterId
  name: Localized
  actorSlug?: string
  house: AffiliationId
  role: Localized
  intro: Localized
  story: Localized
  seasons: number[]
  image?: CharacterImage
  cast: CastCredit[]
  castNote?: Localized
  titles: CharacterTitle[]
  sources: string[]
  appearance: 'on-screen' | 'mentioned'
}
export type HouseConnectionGroup = 'family' | 'marriage' | 'service'
export interface HouseConnection {
  id: string
  characterId: CharacterId
  houseId: HouseId
  group: HouseConnectionGroup
  role: Localized
  timing: Localized
  spoiler: boolean
  source: string
}
export interface CharacterRelation {
  id: string
  fromId: CharacterId
  toId: CharacterId
  fromLabel: Localized
  toLabel: Localized
  spoiler: boolean
  source: string
}
export interface House {
  slug: HouseId
  name: Localized
  words: Localized
  region: Localized
  seat: Localized
  symbol: Localized
  description: Localized
  color: string
  icon: 'wolf' | 'lion' | 'dragon' | 'stag' | 'kraken' | 'rose' | 'sun' | 'fish' | 'falcon'
}
export interface Progress {
  position: number
  duration: number
  updatedAt: number
}
export interface MediaSource {
  id: string
  url: string
  type: 'mp4' | 'hls'
  language?: Language
  label: string
  quality?: string
  multiAudio?: boolean
}
export interface SubtitleSource {
  url: string
  language: Language
  label: string
}
export interface EpisodeMedia {
  sources: MediaSource[]
  subtitles: SubtitleSource[]
  poster?: string
}
