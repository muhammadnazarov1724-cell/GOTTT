import episodeData from './episodes.json' with { type: 'json' }
import type { Episode, Season, House, Localized } from '../types'
export const l = (ru: string, en: string): Localized => ({ ru, en })
export const episodes: Episode[] = episodeData
export const seasons: Season[] = [
  {
    number: 1,
    year: 2011,
    title: l('Зима близко', 'Winter is coming'),
    description: l(
      'Начало великой истории. От сурового Севера до королевского двора — знакомство с миром, где честь и власть редко идут рядом.',
      'A great story begins. From the rugged North to the royal court, enter a world where honor and power seldom walk together.',
    ),
    color: '#7b8b91',
  },
  {
    number: 2,
    year: 2012,
    title: l('Битва за корону', 'A clash of crowns'),
    description: l(
      'У каждого дома — свои притязания. Границы королевства становятся линиями противостояния, а верность — самым ценным союзником.',
      'Every house has a claim. Borders become battle lines, and loyalty becomes the most valuable ally.',
    ),
    color: '#b99359',
  },
  {
    number: 3,
    year: 2013,
    title: l('Цена верности', 'The price of loyalty'),
    description: l(
      'Обещания связывают судьбы, а дорога домой оказывается длиннее, чем кажется. История продолжается по обе стороны Узкого моря.',
      'Promises bind destinies, and the road home is longer than it seems. The story continues on both sides of the Narrow Sea.',
    ),
    color: '#9a7569',
  },
  {
    number: 4,
    year: 2014,
    title: l('Власть и правосудие', 'Power and justice'),
    description: l(
      'Королевские церемонии, шаткие союзы и вопросы, на которые не ответить мечом. Каждый выбор оставляет след.',
      'Royal ceremonies, fragile alliances, and questions a sword cannot answer. Every choice leaves a mark.',
    ),
    color: '#a6a490',
  },
  {
    number: 5,
    year: 2015,
    title: l('Новые порядки', 'New orders'),
    description: l(
      'Вера, долг и управление сталкиваются с реальностью. В знакомых городах появляются новые силы.',
      'Faith, duty, and governance confront reality. New powers emerge in familiar cities.',
    ),
    color: '#8d5e49',
  },
  {
    number: 6,
    year: 2016,
    title: l('Память и наследие', 'Memory and legacy'),
    description: l(
      'Прошлое отзывается в настоящем. Герои ищут опору в семье, клятвах и историях, которые переживут их.',
      'The past echoes in the present. The characters turn to family, vows, and stories that will outlive them.',
    ),
    color: '#647f88',
  },
  {
    number: 7,
    year: 2017,
    title: l('Лёд и пламя', 'Ice and fire'),
    description: l(
      'Далёкие пути начинают сходиться. Масштаб истории растёт, и прежние границы теряют значение.',
      'Distant paths begin to converge. The story grows in scale, and old boundaries lose their meaning.',
    ),
    color: '#a0654d',
  },
  {
    number: 8,
    year: 2019,
    title: l('Последняя глава', 'The final chapter'),
    description: l(
      'Завершающий сезон саги. Восемь лет истории сходятся в шести эпизодах о выборе, наследии и будущем Вестероса.',
      'The final season of the saga. Eight years of storytelling converge in six episodes about choice, legacy, and the future of Westeros.',
    ),
    color: '#7a8694',
  },
]
export const houses: House[] = [
  {
    slug: 'stark',
    name: l('Старки', 'Stark'),
    words: l('Зима близко', 'Winter Is Coming'),
    region: l('Север', 'The North'),
    seat: l('Винтерфелл', 'Winterfell'),
    symbol: l('Серый лютоволк на белом поле', 'A grey direwolf on a white field'),
    description: l(
      'Древний северный дом, для которого долг перед семьёй и память предков важнее придворного блеска. Их земля сурова, а традиции уходят к Первым людям.',
      'An ancient northern house that values family duty and ancestral memory above courtly splendor. Their harsh homeland preserves traditions of the First Men.',
    ),
    color: '#9ba6a7',
    icon: 'wolf',
  },
  {
    slug: 'lannister',
    name: l('Ланнистеры', 'Lannister'),
    words: l('Услышь мой рёв!', 'Hear Me Roar!'),
    region: l('Западные земли', 'The Westerlands'),
    seat: l('Утёс Кастерли', 'Casterly Rock'),
    symbol: l('Золотой лев на багряном поле', 'A golden lion on a crimson field'),
    description: l(
      'Богатство западных рудников делает этот дом влиятельным участником королевской политики. Его сила — в ресурсах, фамильной гордости и продуманных союзах.',
      'The wealth of western mines makes this house a formidable political force. Its strength rests on resources, family pride, and calculated alliances.',
    ),
    color: '#b87d4a',
    icon: 'lion',
  },
  {
    slug: 'targaryen',
    name: l('Таргариены', 'Targaryen'),
    words: l('Пламя и кровь', 'Fire and Blood'),
    region: l('Драконий Камень; корни в Валирии', 'Dragonstone; roots in Valyria'),
    seat: l('Драконий Камень', 'Dragonstone'),
    symbol: l(
      'Красный трёхглавый дракон на чёрном поле',
      'A red three-headed dragon on a black field',
    ),
    description: l(
      'Династия валирийского происхождения, чья история неразрывно связана с драконами и Железным троном. К началу сериала её наследники живут в изгнании.',
      'A dynasty of Valyrian origin whose history is inseparable from dragons and the Iron Throne. At the opening of the series, its heirs live in exile.',
    ),
    color: '#af5755',
    icon: 'dragon',
  },
  {
    slug: 'baratheon',
    name: l('Баратеоны', 'Baratheon'),
    words: l('Нам — ярость', 'Ours Is the Fury'),
    region: l('Штормовые земли', 'The Stormlands'),
    seat: l('Штормовой Предел', 'Storm’s End'),
    symbol: l('Чёрный коронованный олень на золотом поле', 'A crowned black stag on gold'),
    description: l(
      'Дом Штормового Предела известен упрямством и воинским характером. В начале истории Роберт Баратеон занимает Железный трон.',
      'The house of Storm’s End is known for determination and martial spirit. Robert Baratheon sits on the Iron Throne when the story begins.',
    ),
    color: '#c5aa65',
    icon: 'stag',
  },
  {
    slug: 'greyjoy',
    name: l('Грейджои', 'Greyjoy'),
    words: l('Мы не сеем', 'We Do Not Sow'),
    region: l('Железные острова', 'The Iron Islands'),
    seat: l('Пайк', 'Pyke'),
    symbol: l('Золотой кракен на чёрном поле', 'A golden kraken on a black field'),
    description: l(
      'Морской дом Железных островов, сохраняющий собственную веру и обычаи. Скалистые берега и море определяют образ жизни железнорождённых.',
      'A seafaring house of the Iron Islands, with its own faith and customs. Rocky shores and the sea shape the lives of the ironborn.',
    ),
    color: '#aa9b6c',
    icon: 'kraken',
  },
  {
    slug: 'tyrell',
    name: l('Тиреллы', 'Tyrell'),
    words: l('Вырастая — крепнем', 'Growing Strong'),
    region: l('Простор', 'The Reach'),
    seat: l('Хайгарден', 'Highgarden'),
    symbol: l('Золотая роза на зелёном поле', 'A golden rose on a green field'),
    description: l(
      'Дом плодородного Простора опирается на богатые урожаи и дипломатическое мастерство. За изысканными манерами скрывается тонкое понимание власти.',
      'The house of the fertile Reach draws strength from abundant harvests and diplomacy. Refined manners conceal a keen understanding of power.',
    ),
    color: '#7d9772',
    icon: 'rose',
  },
  {
    slug: 'martell',
    name: l('Мартеллы', 'Martell'),
    words: l('Непокорные, несгибаемые, несломленные', 'Unbowed, Unbent, Unbroken'),
    region: l('Дорн', 'Dorne'),
    seat: l('Солнечное Копьё', 'Sunspear'),
    symbol: l('Красное солнце, пронзённое золотым копьём', 'A red sun pierced by a golden spear'),
    description: l(
      'Правители Дорна берегут самостоятельность и собственные традиции. Южная земля отличается климатом, культурой и отношением к наследованию.',
      'The rulers of Dorne cherish independence and their own traditions. Their southern land has a distinctive climate, culture, and approach to inheritance.',
    ),
    color: '#cf975b',
    icon: 'sun',
  },
  {
    slug: 'tully',
    name: l('Талли', 'Tully'),
    words: l('Семья, долг, честь', 'Family, Duty, Honor'),
    region: l('Речные земли', 'The Riverlands'),
    seat: l('Риверран', 'Riverrun'),
    symbol: l('Серебряная форель на красно-синем поле', 'A silver trout on red and blue'),
    description: l(
      'Риверран стоит на слиянии рек, а семейные связи Талли соединяют несколько великих домов. География делает их земли перекрёстком королевства.',
      'Riverrun stands at a meeting of rivers, and Tully family ties connect several great houses. Geography makes their lands a crossroads of the realm.',
    ),
    color: '#7d9cae',
    icon: 'fish',
  },
  {
    slug: 'arryn',
    name: l('Аррены', 'Arryn'),
    words: l('Высокий как честь', 'As High as Honor'),
    region: l('Долина Аррен', 'The Vale of Arryn'),
    seat: l('Орлиное Гнездо', 'The Eyrie'),
    symbol: l('Белые сокол и полумесяц на синем поле', 'A white falcon and crescent on blue'),
    description: l(
      'Горные проходы защищают Долину, а Орлиное Гнездо возвышается над облаками. Для этого дома честь — мера и поступков, и родословной.',
      'Mountain passes protect the Vale, and the Eyrie rises above the clouds. Honor is this house’s measure of both deeds and lineage.',
    ),
    color: '#8da6c3',
    icon: 'falcon',
  },
]
export const getEpisode = (s: number, n: number) =>
  episodes.find((e) => e.season === s && e.number === n)
export const seasonEpisodes = (s: number) => episodes.filter((e) => e.season === s)
export const getAdjacentEpisode = (episode: Episode, direction: -1 | 1) =>
  episodes[episodes.findIndex((e) => e.id === episode.id) + direction]
