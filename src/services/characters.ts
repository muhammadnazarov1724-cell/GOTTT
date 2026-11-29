import { characters } from '../data/people'
import { houseConnections } from '../data/house-connections'
import { characterRelations } from '../data/character-relations'
import type { CharacterId, HouseId } from '../types'
export const characterById = new Map(characters.map((c) => [c.id, c]))
export const connectionsForHouse = (id: HouseId, hideSpoilers: boolean) =>
  houseConnections.filter((c) => c.houseId === id && (!hideSpoilers || !c.spoiler))
export const connectionsForCharacter = (id: CharacterId, hideSpoilers: boolean) =>
  houseConnections.filter((c) => c.characterId === id && (!hideSpoilers || !c.spoiler))
export const relationsForCharacter = (id: CharacterId, hideSpoilers: boolean) =>
  characterRelations
    .filter((r) => (r.fromId === id || r.toId === id) && (!hideSpoilers || !r.spoiler))
    .map((r) => ({
      id: r.id,
      character: characterById.get(r.fromId === id ? r.toId : r.fromId)!,
      label: r.fromId === id ? r.fromLabel : r.toLabel,
      spoiler: r.spoiler,
    }))
