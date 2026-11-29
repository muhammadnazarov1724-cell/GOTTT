import { l } from './catalog'
import type { HouseId, Localized } from '../types'
export type RealmEffect =
  'snow' | 'embers' | 'gold' | 'rain' | 'sea' | 'petals' | 'sand' | 'river' | 'clouds'
export interface HouseAtmosphere {
  image: string
  accent: string
  glow: string
  effect: RealmEffect
  chapter: string
  title: Localized
  landscape: Localized
  creature: Localized
  spirit: Localized
  elements: Localized[]
}
export const houseAtmospheres: Record<HouseId, HouseAtmosphere> = {
  stark: {
    image: '/images/realms/stark.jpg',
    accent: '#b6dcf0',
    glow: '#6ba9c5',
    effect: 'snow',
    chapter: '01',
    title: l('Там, где начинается зима', 'Where winter begins'),
    landscape: l('Снега Винтерфелла', 'The snows of Winterfell'),
    creature: l('Лютоволк Севера', 'Direwolf of the North'),
    spirit: l(
      'Сквозь метель проступают древние стены. Лютоволк стоит на страже, снег хранит следы, а холод напоминает о долге, который не исчезает со сменой времён года.',
      'Ancient walls emerge through the blizzard. A direwolf keeps watch, snow preserves every footprint, and the cold recalls a duty that endures beyond the seasons.',
    ),
    elements: [l('Лёд', 'Ice'), l('Верность', 'Loyalty'), l('Память', 'Memory')],
  },
  lannister: {
    image: '/images/realms/lannister.jpg',
    accent: '#e3c17a',
    glow: '#b88b3e',
    effect: 'gold',
    chapter: '02',
    title: l('У власти есть золотой голос', 'Power has a golden voice'),
    landscape: l('Золотые скалы Запада', 'The golden cliffs of the West'),
    creature: l('Лев Утёса Кастерли', 'Lion of Casterly Rock'),
    spirit: l(
      'За багряными знамёнами мерцает золото. Лев наблюдает с высоты крепостной стены: здесь тишина звучит как обещание, а величие всегда отбрасывает длинную тень.',
      'Gold gleams behind crimson banners. A lion watches from the battlements: here, silence sounds like a promise, and grandeur always casts a long shadow.',
    ),
    elements: [l('Золото', 'Gold'), l('Гордость', 'Pride'), l('Влияние', 'Influence')],
  },
  targaryen: {
    image: '/images/realms/targaryen.jpg',
    accent: '#f0a16f',
    glow: '#ed4e27',
    effect: 'embers',
    chapter: '03',
    title: l('Некоторые легенды дышат огнём', 'Some legends breathe fire'),
    landscape: l('Вулканические берега Драконьего Камня', 'The volcanic shores of Dragonstone'),
    creature: l('Дракон над пеплом', 'Dragon above the ashes'),
    spirit: l(
      'Ветер несёт пепел над чёрными скалами. За крыльями дракона исчезает горизонт, а раскалённый камень хранит память о силе, способной изменить целый мир.',
      'Wind carries ash over black cliffs. The horizon disappears behind a dragon’s wings, and glowing stone remembers a power capable of changing an entire world.',
    ),
    elements: [l('Огонь', 'Fire'), l('Драконы', 'Dragons'), l('Наследие', 'Legacy')],
  },
  baratheon: {
    image: '/images/realms/baratheon.jpg',
    accent: '#e4cc84',
    glow: '#b29a45',
    effect: 'rain',
    chapter: '04',
    title: l('Рождённые под раскатами грома', 'Born beneath the thunder'),
    landscape: l('Грозовой берег Штормового Предела', 'The storm coast of Storm’s End'),
    creature: l('Олень навстречу буре', 'Stag facing the storm'),
    spirit: l(
      'Молния раскалывает небо над морским утёсом. Олень не склоняет рогов перед ветром: сила этого берега — в упрямстве стоять, когда всё вокруг требует отступить.',
      'Lightning splits the sky above a sea cliff. A stag does not bow its antlers to the wind: the strength of this coast lies in standing firm when everything demands retreat.',
    ),
    elements: [l('Гром', 'Thunder'), l('Ярость', 'Fury'), l('Стойкость', 'Resolve')],
  },
  greyjoy: {
    image: '/images/realms/greyjoy.jpg',
    accent: '#b0d2cc',
    glow: '#438f91',
    effect: 'sea',
    chapter: '05',
    title: l('То, что море хранит в глубине', 'What the sea keeps below'),
    landscape: l('Скалы и проливы Пайка', 'The rocks and straits of Pyke'),
    creature: l('Кракен в чёрной воде', 'Kraken in black water'),
    spirit: l(
      'Шторм стирает границу между морем и небом. Из глубины поднимаются щупальца кракена, а на далёких скалах горят огни крепости, привыкшей слушать только волны.',
      'The storm erases the boundary between sea and sky. A kraken’s tentacles rise from the depths, while a distant fortress lights the rocks, accustomed to listening only to the waves.',
    ),
    elements: [l('Соль', 'Salt'), l('Железо', 'Iron'), l('Свобода', 'Freedom')],
  },
  tyrell: {
    image: '/images/realms/tyrell.jpg',
    accent: '#d6dba2',
    glow: '#8ca559',
    effect: 'petals',
    chapter: '06',
    title: l('Красота тоже умеет защищаться', 'Beauty can defend itself'),
    landscape: l('Цветущие сады Хайгардена', 'The flowering gardens of Highgarden'),
    creature: l('Золотая роза Простора', 'Golden rose of the Reach'),
    spirit: l(
      'Над зелёными террасами плывут золотые лепестки. Здесь сила раскрывается тихо, как роза на рассвете; за каждым нежным цветком остаётся острый шип.',
      'Golden petals drift above green terraces. Here, strength unfolds quietly, like a rose at dawn; behind every delicate flower remains a sharp thorn.',
    ),
    elements: [l('Розы', 'Roses'), l('Изобилие', 'Abundance'), l('Терпение', 'Patience')],
  },
  martell: {
    image: '/images/realms/martell.jpg',
    accent: '#f0ba7d',
    glow: '#d97739',
    effect: 'sand',
    chapter: '07',
    title: l('Солнце не склоняется ни перед кем', 'The sun bows to no one'),
    landscape: l('Жаркие пески и дворцы Дорна', 'The hot sands and palaces of Dorne'),
    creature: l('Солнце и копьё', 'The sun and spear'),
    spirit: l(
      'Песок струится вокруг древнего копья. Солнце заливает медью стены южных дворцов, и сам воздух словно хранит обещание остаться свободным.',
      'Sand streams around an ancient spear. The sun washes southern palace walls in copper, and the air itself seems to hold a promise of freedom.',
    ),
    elements: [l('Солнце', 'Sun'), l('Песок', 'Sand'), l('Независимость', 'Independence')],
  },
  tully: {
    image: '/images/realms/tully.jpg',
    accent: '#b2d8eb',
    glow: '#578fb0',
    effect: 'river',
    chapter: '08',
    title: l('Реки помнят дорогу домой', 'Rivers remember the way home'),
    landscape: l('Слияние рек у Риверрана', 'The meeting of rivers at Riverrun'),
    creature: l('Серебряная форель', 'The silver trout'),
    spirit: l(
      'Вода обтекает старые стены и уносит туман вдоль берегов. Серебряная форель прорывает гладь: для этого дома течение — связь между землёй, памятью и семьёй.',
      'Water flows around old walls and carries mist along the banks. A silver trout breaks the surface: for this house, the current connects land, memory, and family.',
    ),
    elements: [l('Река', 'River'), l('Семья', 'Family'), l('Долг', 'Duty')],
  },
  arryn: {
    image: '/images/realms/arryn.jpg',
    accent: '#d1e6fb',
    glow: '#89a4cd',
    effect: 'clouds',
    chapter: '09',
    title: l('Выше облаков. Выше страха', 'Above the clouds. Above fear'),
    landscape: l('Вершины над Орлиным Гнездом', 'The peaks above the Eyrie'),
    creature: l('Белый сокол Долины', 'White falcon of the Vale'),
    spirit: l(
      'Облака скрывают дороги далеко внизу. Белый сокол раскрывает крылья над горной крепостью, где тишина становится высотой, а честь — единственным ориентиром.',
      'Clouds conceal the roads far below. A white falcon spreads its wings above a mountain fortress, where silence becomes altitude and honor the only guide.',
    ),
    elements: [l('Небо', 'Sky'), l('Высота', 'Altitude'), l('Честь', 'Honor')],
  },
}
