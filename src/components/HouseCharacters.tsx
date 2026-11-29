import { useLocale } from '../services/locale'
import { characterById } from '../services/characters'
import { CharacterCard } from './common'
import type { HouseConnection, HouseConnectionGroup } from '../types'
const groups: HouseConnectionGroup[] = ['family', 'marriage', 'service']
export const groupTranslationKey = {
  family: 'familyMembers',
  marriage: 'marriageRelations',
  service: 'alliesAndService',
} as const
export default function HouseCharacters({
  connections,
  idPrefix = 'house',
}: {
  connections: HouseConnection[]
  idPrefix?: string
}) {
  const { t } = useLocale()
  return (
    <div className="house-character-groups">
      {groups.map((group) => {
        const members = connections.filter((c) => c.group === group)
        if (!members.length) return null
        const headingId = `${idPrefix}-${group}`
        return (
          <section
            className="house-character-group"
            key={group}
            data-connection-group={group}
            aria-labelledby={headingId}
          >
            <div className="house-group-heading">
              <h3 id={headingId}>{t(groupTranslationKey[group])}</h3>
              <span>{members.length}</span>
            </div>
            <div className="character-grid house-members-grid">
              {members.map((connection) => {
                const character = characterById.get(connection.characterId)
                return character ? (
                  <CharacterCard
                    key={connection.id}
                    character={character}
                    connection={connection}
                  />
                ) : null
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
