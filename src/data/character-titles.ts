import { l } from './catalog'
import type { CharacterId, CharacterTitle } from '../types'
const title = (ru: string, en: string, spoiler = false): CharacterTitle => ({
  text: l(ru, en),
  spoiler,
})
export const originalTitles: Partial<Record<CharacterId, CharacterTitle[]>> = {
  'jon-snow': [
    title('Воспитанник Винтерфелла', 'Ward of Winterfell'),
    title('Лорд-командующий Ночного Дозора', 'Lord Commander of the Night’s Watch', true),
    title('Король Севера', 'King in the North', true),
  ],
  'daenerys-targaryen': [
    title('Принцесса в изгнании', 'Princess in exile'),
    title('Мать драконов', 'Mother of Dragons', true),
    title('Королева Миэрина', 'Queen of Meereen', true),
  ],
  'tyrion-lannister': [
    title('Младший сын Тайвина', 'Tywin’s youngest son'),
    title('Десница короля', 'Hand of the King', true),
    title('Десница Дейенерис', 'Hand to Daenerys', true),
  ],
  'cersei-lannister': [
    title('Королева, жена Роберта', 'Queen consort to Robert'),
    title('Правящая королева', 'Ruling queen', true),
  ],
  'jaime-lannister': [title('Рыцарь Королевской гвардии', 'Knight of the Kingsguard')],
  'arya-stark': [title('Дочь Эддарда и Кейтилин', 'Daughter of Eddard and Catelyn')],
  'sansa-stark': [
    title('Дочь Эддарда и Кейтилин', 'Daughter of Eddard and Catelyn'),
    title('Королева Севера', 'Queen in the North', true),
  ],
  'bran-stark': [
    title('Сын Эддарда и Кейтилин', 'Son of Eddard and Catelyn'),
    title('Трёхглазый Ворон', 'Three-Eyed Raven', true),
    title('Король Шести Королевств', 'King of the Six Kingdoms', true),
  ],
  'eddard-stark': [
    title('Лорд Винтерфелла, Хранитель Севера', 'Lord of Winterfell, Warden of the North'),
    title('Десница Роберта', 'Hand to Robert', true),
  ],
  'catelyn-stark': [
    title('Леди Винтерфелла, урождённая Талли', 'Lady of Winterfell, born a Tully'),
  ],
  'robb-stark': [
    title('Наследник Винтерфелла', 'Heir to Winterfell'),
    title('Король Севера', 'King in the North', true),
  ],
  'theon-greyjoy': [
    title('Сын Бейлона, воспитанник Старков', 'Balon’s son, fostered by the Starks'),
  ],
  'samwell-tarly': [
    title('Новобранец Ночного Дозора', 'Recruit of the Night’s Watch'),
    title('Великий мейстер', 'Grand Maester', true),
  ],
  'sandor-clegane': [title('Воин по прозвищу Пёс', 'Warrior known as the Hound')],
  'petyr-baelish': [
    title('Мастер над монетой', 'Master of Coin'),
    title('Лорд Харренхола', 'Lord of Harrenhal', true),
  ],
  varys: [title('Мастер над шептунами', 'Master of Whisperers')],
  'brienne-of-tarth': [
    title('Воительница с острова Тарт', 'Warrior of Tarth'),
    title('Рыцарь Семи Королевств', 'Knight of the Seven Kingdoms', true),
  ],
  'davos-seaworth': [
    title('Луковый рыцарь', 'The Onion Knight'),
    title('Десница Станниса', 'Hand to Stannis', true),
  ],
  'stannis-baratheon': [
    title('Лорд Драконьего Камня', 'Lord of Dragonstone'),
    title('Претендент на Железный трон', 'Claimant to the Iron Throne', true),
  ],
  melisandre: [title('Красная жрица Владыки Света', 'Red Priestess of the Lord of Light')],
}
export const additionalTitles: Partial<Record<CharacterId, CharacterTitle[]>> = {
  gendry: [title('Лорд Штормового Предела', 'Lord of Storm’s End', true)],
  'joffrey-baratheon': [title('Король Семи Королевств', 'King of the Seven Kingdoms', true)],
  'tommen-baratheon': [title('Король Семи Королевств', 'King of the Seven Kingdoms', true)],
  'margaery-tyrell': [title('Королева Семи Королевств', 'Queen of the Seven Kingdoms', true)],
  'edmure-tully': [title('Лорд Риверрана', 'Lord of Riverrun', true)],
  'euron-greyjoy': [title('Король Железных островов', 'King of the Iron Islands', true)],
  bronn: [title('Лорд Хайгардена, мастер над монетой', 'Lord of Highgarden, Master of Coin', true)],
}
