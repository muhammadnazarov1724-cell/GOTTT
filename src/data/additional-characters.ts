import { l } from './catalog'
import type { Character, CharacterId, AffiliationId, Localized, CastCredit } from '../types'
export const tvCharacterSource = 'https://en.wikipedia.org/wiki/List_of_Game_of_Thrones_characters'
const credit = (ru: string, en: string, note?: Localized): CastCredit => ({
  name: l(ru, en),
  source: `https://en.wikipedia.org/wiki/${en.replaceAll(' ', '_')}`,
  ...(note ? { note } : {}),
})
interface CharacterDraft {
  id: CharacterId
  name: Localized
  house: AffiliationId
  title: Localized
  intro: Localized
  story: Localized
  cast: CastCredit[]
  seasons: number[]
  mentioned?: boolean
}
function character(d: CharacterDraft): Character {
  return {
    id: d.id,
    slug: d.id,
    name: d.name,
    house: d.house,
    role: d.title,
    intro: d.intro,
    story: d.story,
    cast: d.cast,
    seasons: d.seasons,
    titles: [{ text: d.title, spoiler: false }],
    appearance: d.mentioned ? 'mentioned' : 'on-screen',
    sources: [tvCharacterSource],
    ...(d.mentioned
      ? {
          castNote: l(
            'В сериале только упоминается; экранного исполнителя роли нет.',
            'Mentioned in the series only; there is no on-screen performer.',
          ),
        }
      : {}),
  }
}
export const additionalCharacters: Character[] = [
  character({
    id: 'rickon-stark',
    name: l('Рикон Старк', 'Rickon Stark'),
    house: 'stark',
    title: l('Младший сын Винтерфелла', 'Youngest son of Winterfell'),
    intro: l(
      'Младший ребёнок Эддарда и Кейтилин. Рикон растёт рядом с Браном и своим лютоволком Лохматым Пёсиком, ещё слишком юный для придворных расчётов.',
      'The youngest child of Eddard and Catelyn. Rickon grows up beside Bran and his direwolf Shaggydog, still too young for the calculations of court.',
    ),
    story: l(
      'После захвата Винтерфелла Оша уводит Рикона в укрытие. Позднее его происхождение превращает мальчика в заложника борьбы за Север; он погибает перед битвой Джона с Рамси.',
      'After Winterfell is taken, Osha leads Rickon into hiding. His birth later makes him a hostage in the struggle for the North; he dies before Jon’s battle with Ramsay.',
    ),
    cast: [credit('Арт Паркинсон', 'Art Parkinson')],
    seasons: [1, 2, 3, 6],
  }),
  character({
    id: 'benjen-stark',
    name: l('Бенджен Старк', 'Benjen Stark'),
    house: 'stark',
    title: l('Первый разведчик Ночного Дозора', 'First Ranger of the Night’s Watch'),
    intro: l(
      'Младший брат Эддарда служит на Стене. Посещая Винтерфелл, он связывает семейный дом с суровой жизнью Ночного Дозора.',
      'Eddard’s younger brother serves at the Wall. His visits to Winterfell connect the family home with the harsh life of the Night’s Watch.',
    ),
    story: l(
      'Бенджен исчезает во время разведки за Стеной. Его возвращение помогает Брану и Мире спастись; позднее он жертвует собой, чтобы дать Джону уйти от мертвецов.',
      'Benjen disappears while ranging beyond the Wall. His return helps Bran and Meera escape; later he sacrifices himself so Jon can flee the dead.',
    ),
    cast: [
      credit('Джозеф Моул', 'Joseph Mawle'),
      credit('Маттео Элези', 'Matteo Elezi', l('Бенджен в детстве', 'Benjen as a child')),
    ],
    seasons: [1, 6, 7],
  }),
  character({
    id: 'lyanna-stark',
    name: l('Лианна Старк', 'Lyanna Stark'),
    house: 'stark',
    title: l('Сестра Эддарда Старка', 'Sister of Eddard Stark'),
    intro: l(
      'Лианна принадлежит к поколению Старков, чья судьба предшествует основной истории. Её помолвка с Робертом и исчезновение стали частью памяти о восстании.',
      'Lyanna belongs to the generation of Starks whose fate precedes the main story. Her betrothal to Robert and disappearance became part of the memory of the rebellion.',
    ),
    story: l(
      'Воспоминания Брана показывают, что Лианна тайно вышла замуж за Рейгара. Она родила Джона и перед смертью доверила его защиту Эддарду, который скрывал происхождение ребёнка.',
      'Bran’s visions reveal Lyanna’s secret marriage to Rhaegar. She gave birth to Jon and entrusted his protection to Eddard before dying; he concealed the child’s parentage.',
    ),
    cast: [
      credit('Эшлинг Франчози', 'Aisling Franciosi'),
      credit('Корделия Хилл', 'Cordelia Hill', l('Лианна в детстве', 'Lyanna as a child')),
    ],
    seasons: [6, 7],
  }),
  character({
    id: 'tywin-lannister',
    name: l('Тайвин Ланнистер', 'Tywin Lannister'),
    house: 'lannister',
    title: l('Лорд Утёса Кастерли', 'Lord of Casterly Rock'),
    intro: l(
      'Глава дома Ланнистеров и отец Серсеи, Джейме и Тириона. Рассматривает семейную репутацию как политический ресурс и требует от близких дисциплины.',
      'Head of House Lannister and father of Cersei, Jaime, and Tyrion. He treats the family reputation as a political resource and demands discipline from his children.',
    ),
    story: l(
      'Тайвин ведёт войну против Робба и становится десницей Джоффри. Его брачные и военные решения укрепляют дом, но жестокость к Тириону завершает их противостояние убийством отца.',
      'Tywin wages war against Robb and becomes Joffrey’s Hand. His military and marriage policies strengthen the house, but his cruelty toward Tyrion ends their confrontation with his own murder.',
    ),
    cast: [credit('Чарльз Дэнс', 'Charles Dance')],
    seasons: [1, 2, 3, 4, 5],
  }),
  character({
    id: 'kevan-lannister',
    name: l('Киван Ланнистер', 'Kevan Lannister'),
    house: 'lannister',
    title: l('Рыцарь дома Ланнистеров', 'Knight of House Lannister'),
    intro: l(
      'Младший брат Тайвина и отец Ланселя. Опытный участник семейного совета, привыкший поддерживать военные и политические решения старшего брата.',
      'Tywin’s younger brother and Lancel’s father. An experienced family counselor, accustomed to supporting his elder brother’s military and political decisions.',
    ),
    story: l(
      'После смерти Тайвина Киван выступает против самостоятельного правления Серсеи и позднее служит десницей Томмена. Он погибает при взрыве Великой септы.',
      'After Tywin’s death, Kevan challenges Cersei’s authority and later serves as Tommen’s Hand. He dies in the destruction of the Great Sept.',
    ),
    cast: [credit('Иэн Гелдер', 'Ian Gelder')],
    seasons: [1, 2, 5, 6],
  }),
  character({
    id: 'lancel-lannister',
    name: l('Лансель Ланнистер', 'Lancel Lannister'),
    house: 'lannister',
    title: l('Сын Кивана, оруженосец короля', 'Kevan’s son and the king’s squire'),
    intro: l(
      'Молодой родственник Серсеи, Джейме и Тириона. Служба оруженосцем Роберта помещает его рядом с властью раньше, чем он учится понимать её правила.',
      'A young cousin of Cersei, Jaime, and Tyrion. Serving as Robert’s squire places him near power before he has learned to understand its rules.',
    ),
    story: l(
      'Лансель оказывается связан с гибелью Роберта и тайнами Серсеи. Затем он отказывается от придворной жизни ради Воинства Веры и погибает, пытаясь добраться до спрятанного под септой дикого огня.',
      'Lancel becomes involved in Robert’s death and Cersei’s secrets. He later abandons court for the Faith Militant and dies trying to reach the wildfire hidden beneath the Sept.',
    ),
    cast: [credit('Юджин Саймон', 'Eugene Simon')],
    seasons: [1, 2, 5, 6],
  }),
  character({
    id: 'viserys-targaryen',
    name: l('Визерис Таргариен', 'Viserys Targaryen'),
    house: 'targaryen',
    title: l('Наследник свергнутой династии', 'Heir of a deposed dynasty'),
    intro: l(
      'Сын Эйриса II и старший брат Дейенерис живёт в изгнании. Память о потерянной короне определяет его планы и отношение к сестре.',
      'A son of Aerys II and Daenerys’s elder brother, living in exile. The memory of a lost crown shapes his ambitions and his treatment of his sister.',
    ),
    story: l(
      'Визерис рассчитывает получить армию через брак Дейенерис с Дрого. Он не принимает растущую самостоятельность сестры, а его угрозы заканчиваются гибелью от рук кхала.',
      'Viserys hopes to gain an army through Daenerys’s marriage to Drogo. He cannot accept his sister’s growing independence, and his threats end in death at the khal’s hands.',
    ),
    cast: [credit('Гарри Ллойд', 'Harry Lloyd')],
    seasons: [1],
  }),
  character({
    id: 'aerys-ii-targaryen',
    name: l('Эйрис II Таргариен', 'Aerys II Targaryen'),
    house: 'targaryen',
    title: l('Прежний король Семи Королевств', 'Former king of the Seven Kingdoms'),
    intro: l(
      'Отец Рейгара, Визериса и Дейенерис, известный как Безумный король. Его правление и свержение — часть недавней истории Вестероса.',
      'Father of Rhaegar, Viserys, and Daenerys, remembered as the Mad King. His reign and overthrow belong to Westeros’s recent history.',
    ),
    story: l(
      'Жестокость Эйриса помогает разжечь восстание Роберта. Когда он готовится уничтожить столицу диким огнём, Джейме нарушает клятву гвардейца и убивает короля.',
      'Aerys’s cruelty helps ignite Robert’s Rebellion. As he prepares to destroy the capital with wildfire, Jaime breaks his Kingsguard oath and kills the king.',
    ),
    cast: [credit('Дэвид Ринтул', 'David Rintoul')],
    seasons: [6],
  }),
  character({
    id: 'rhaegar-targaryen',
    name: l('Рейгар Таргариен', 'Rhaegar Targaryen'),
    house: 'targaryen',
    title: l('Принц Драконьего Камня', 'Prince of Dragonstone'),
    intro: l(
      'Старший сын Эйриса II, старший брат Визериса и Дейенерис. Его брак с Элией Мартелл и гибель на Трезубце предшествуют основной истории.',
      'Aerys II’s eldest son and elder brother of Viserys and Daenerys. His marriage to Elia Martell and death at the Trident precede the main story.',
    ),
    story: l(
      'Видения Брана и записи Цитадели меняют представление о связи Рейгара с Лианной. Их тайный брак и рождение Джона раскрывают происхождение наследника, выросшего под другим именем.',
      'Bran’s visions and Citadel records change the account of Rhaegar’s connection to Lyanna. Their secret marriage and Jon’s birth reveal the ancestry of an heir raised under another name.',
    ),
    cast: [credit('Уилф Сколдинг', 'Wilf Scolding')],
    seasons: [7],
  }),
  character({
    id: 'maester-aemon',
    name: l('Мейстер Эймон', 'Maester Aemon'),
    house: 'nights-watch',
    title: l('Мейстер Чёрного замка', 'Maester of Castle Black'),
    intro: l(
      'Пожилой мейстер Ночного Дозора лечит братьев и помогает советом. Потеря зрения не мешает ему замечать сомнения и страхи молодых людей.',
      'The elderly maester of the Night’s Watch treats the brothers and offers counsel. Blindness does not prevent him from understanding the doubts and fears of the young.',
    ),
    story: l(
      'Эймон раскрывает своё происхождение из дома Таргариенов и рассказывает об отказе от короны. Он поддерживает Джона и Сэма, показывая на собственном опыте цену выбора между долгом и семьёй.',
      'Aemon reveals his Targaryen ancestry and his refusal of a crown. He supports Jon and Sam, drawing on his own experience of the choice between duty and family.',
    ),
    cast: [credit('Питер Вон', 'Peter Vaughan')],
    seasons: [1, 3, 4, 5],
  }),
  character({
    id: 'jorah-mormont',
    name: l('Джорах Мормонт', 'Jorah Mormont'),
    house: 'mormont',
    title: l('Рыцарь в изгнании', 'A knight in exile'),
    intro: l(
      'Рыцарь с Медвежьего острова, покинувший Вестерос. Знает языки и обычаи по обе стороны Узкого моря и сопровождает Дейенерис.',
      'A knight from Bear Island who has left Westeros. Familiar with languages and customs on both sides of the Narrow Sea, he accompanies Daenerys.',
    ),
    story: l(
      'Служба Джораха осложняется его прежней работой осведомителем. Он добивается прощения Дейенерис, проходит через изгнание и болезнь и погибает, защищая её в Винтерфелле.',
      'Jorah’s service is complicated by his earlier work as an informer. He seeks Daenerys’s forgiveness, endures exile and illness, and dies defending her at Winterfell.',
    ),
    cast: [credit('Иэн Глен', 'Iain Glen')],
    seasons: [1, 2, 3, 4, 5, 6, 7, 8],
  }),
  character({
    id: 'khal-drogo',
    name: l('Кхал Дрого', 'Khal Drogo'),
    house: 'dothraki',
    title: l('Предводитель дотракийского кхаласара', 'Leader of a Dothraki khalasar'),
    intro: l(
      'Влиятельный кхал с большим войском всадников. Его союз с изгнанными Таргариенами соединяет придворные планы Визериса с обычаями дотракийцев.',
      'A powerful khal commanding many riders. His connection to the exiled Targaryens brings Viserys’s dynastic plans into contact with Dothraki customs.',
    ),
    story: l(
      'Дрого становится мужем Дейенерис и обещает ей поход за море. Ранение и вмешательство Мирри Маз Дуур меняют его судьбу; погребальный костёр становится местом рождения драконов.',
      'Drogo becomes Daenerys’s husband and promises a campaign across the sea. A wound and Mirri Maz Duur’s intervention change his fate; his funeral pyre becomes the birthplace of dragons.',
    ),
    cast: [credit('Джейсон Момоа', 'Jason Momoa')],
    seasons: [1, 2],
  }),
  character({
    id: 'robert-baratheon',
    name: l('Роберт Баратеон', 'Robert Baratheon'),
    house: 'baratheon',
    title: l('Король Семи Королевств', 'King of the Seven Kingdoms'),
    intro: l(
      'Бывший предводитель восстания теперь сидит на Железном троне. Женат на Серсее; его старая дружба с Эддардом соединяет королевский двор с Севером.',
      'The former leader of a rebellion now sits on the Iron Throne. Married to Cersei, his old friendship with Eddard connects the royal court to the North.',
    ),
    story: l(
      'Роберт предлагает Неду должность десницы, но его правление подточено долгами и семейными тайнами. После смертельного ранения на охоте вопрос наследования открывает путь войне.',
      'Robert offers Ned the position of Hand, but debts and family secrets undermine his reign. A fatal hunting wound turns the question of succession into a path toward war.',
    ),
    cast: [credit('Марк Эдди', 'Mark Addy')],
    seasons: [1],
  }),
  character({
    id: 'renly-baratheon',
    name: l('Ренли Баратеон', 'Renly Baratheon'),
    house: 'baratheon',
    title: l('Лорд Штормового Предела', 'Lord of Storm’s End'),
    intro: l(
      'Младший брат Роберта и Станниса, член Малого совета. Лёгкость общения и связи с Тиреллами делают его заметной фигурой при дворе.',
      'The youngest brother of Robert and Stannis, serving on the Small Council. An easy manner and ties to the Tyrells make him a prominent court figure.',
    ),
    story: l(
      'Ренли заявляет права на корону и женится на Маргери. Его спор со Станнисом заканчивается убийством при помощи тени; Бриенна сохраняет верность памяти своего короля.',
      'Renly claims the crown and marries Margaery. His dispute with Stannis ends with his murder by a shadow; Brienne remains loyal to his memory.',
    ),
    cast: [credit('Гетин Энтони', 'Gethin Anthony')],
    seasons: [1, 2],
  }),
  character({
    id: 'shireen-baratheon',
    name: l('Ширен Баратеон', 'Shireen Baratheon'),
    house: 'baratheon',
    title: l('Дочь Станниса и Селисы', 'Daughter of Stannis and Selyse'),
    intro: l(
      'Ширен живёт на Драконьем Камне и любит книги. Следы перенесённой серой хвори и изоляция не мешают её любознательности и доброте.',
      'Shireen lives on Dragonstone and loves books. The scars of greyscale and an isolated upbringing do not diminish her curiosity or kindness.',
    ),
    story: l(
      'Ширен учит Давоса читать и становится для него близким человеком. Во время северного похода Станнис соглашается принести дочь в жертву, что разрушает доверие к нему.',
      'Shireen teaches Davos to read and becomes dear to him. During the northern campaign, Stannis agrees to sacrifice his daughter, destroying the trust placed in him.',
    ),
    cast: [credit('Керри Ингрэм', 'Kerry Ingram')],
    seasons: [3, 4, 5],
  }),
  character({
    id: 'selyse-baratheon',
    name: l('Селиса Баратеон', 'Selyse Baratheon'),
    house: 'baratheon',
    title: l('Жена Станниса, урождённая Флорент', 'Stannis’s wife, born a Florent'),
    intro: l(
      'Мать Ширен и супруга Станниса. Её строгая религиозность связывает семейную жизнь с проповедью Мелисандры.',
      'Shireen’s mother and Stannis’s wife. Her strict religious devotion ties family life to Melisandre’s teaching.',
    ),
    story: l(
      'Селиса поддерживает веру во Владыку Света и притязания мужа. Однако во время жертвоприношения Ширен её решимость рушится; пережить случившееся она не может.',
      'Selyse supports the Lord of Light and her husband’s claim. Her resolve collapses during Shireen’s sacrifice, and she cannot live with what has happened.',
    ),
    cast: [
      credit('Тара Фицджеральд', 'Tara Fitzgerald'),
      credit(
        'Сара Маккивер',
        'Sarah MacKeever',
        l('Ранняя эпизодическая роль без реплик', 'Early non-speaking appearance'),
      ),
    ],
    seasons: [2, 3, 4, 5],
  }),
  character({
    id: 'joffrey-baratheon',
    name: l('Джоффри Баратеон', 'Joffrey Baratheon'),
    house: 'baratheon',
    title: l('Наследный принц', 'Crown prince'),
    intro: l(
      'Старший ребёнок Серсеи, официально признанный сыном Роберта. Воспитан при дворе как наследник престола и привык ожидать безусловного подчинения.',
      'Cersei’s eldest child, publicly acknowledged as Robert’s son. Raised at court as heir to the throne, he expects unquestioning obedience.',
    ),
    story: l(
      'Расследование Неда раскрывает, что отец Джоффри — Джейме. Став королём, Джоффри использует власть жестоко и непредсказуемо; его собственная свадьба заканчивается отравлением.',
      'Ned’s investigation reveals Jaime as Joffrey’s father. As king, Joffrey uses power cruelly and unpredictably; his own wedding ends in his poisoning.',
    ),
    cast: [credit('Джек Глисон', 'Jack Gleeson')],
    seasons: [1, 2, 3, 4],
  }),
  character({
    id: 'tommen-baratheon',
    name: l('Томмен Баратеон', 'Tommen Baratheon'),
    house: 'baratheon',
    title: l('Младший принц королевской семьи', 'Younger prince of the royal family'),
    intro: l(
      'Младший сын Серсеи, официально принадлежащий королевской ветви Баратеонов. Мягкостью характера отличается от старшего брата Джоффри.',
      'Cersei’s younger son, publicly belonging to the royal Baratheon line. His gentle disposition contrasts with his elder brother Joffrey.',
    ),
    story: l(
      'Томмен наследует престол и женится на Маргери, оказавшись между влиянием матери, супруги и Веры. После взрыва септы и гибели жены он сводит счёты с жизнью.',
      'Tommen inherits the throne and marries Margaery, caught between his mother, his wife, and the Faith. After the Sept’s destruction and his wife’s death, he takes his own life.',
    ),
    cast: [
      credit('Каллум Уорри', 'Callum Wharry'),
      credit('Дин-Чарльз Чапман', 'Dean-Charles Chapman'),
    ],
    seasons: [1, 2, 4, 5, 6],
  }),
  character({
    id: 'myrcella-baratheon',
    name: l('Мирцелла Баратеон', 'Myrcella Baratheon'),
    house: 'baratheon',
    title: l('Принцесса королевской семьи', 'Princess of the royal family'),
    intro: l(
      'Дочь Серсеи и сестра Джоффри и Томмена, официально признанная дочерью Роберта. Её положение делает личное будущее предметом династических переговоров.',
      'Cersei’s daughter and sister to Joffrey and Tommen, publicly acknowledged as Robert’s daughter. Her position makes her future a matter of dynastic negotiation.',
    ),
    story: l(
      'Тирион отправляет Мирцеллу в Дорн для помолвки с Тристаном. Она признаётся Джейме, что знает об их родстве, но попытка вернуть её домой заканчивается отравлением Элларией.',
      'Tyrion sends Myrcella to Dorne for a betrothal to Trystane. She tells Jaime she knows their true relationship, but his attempt to bring her home ends with Ellaria poisoning her.',
    ),
    cast: [
      credit('Эйми Ричардсон', 'Aimee Richardson'),
      credit('Нелл Тайгер Фри', 'Nell Tiger Free'),
    ],
    seasons: [1, 2, 5, 6],
  }),
  character({
    id: 'gendry',
    name: l('Джендри', 'Gendry'),
    house: 'independent',
    title: l('Кузнечный подмастерье', 'A smith’s apprentice'),
    intro: l(
      'Юный кузнец из Королевской Гавани, привыкший работать руками. При знакомстве с ним собственное происхождение остаётся для него неясным.',
      'A young smith from King’s Landing, used to working with his hands. When he is introduced, his own parentage remains unclear to him.',
    ),
    story: l(
      'Джендри оказывается внебрачным сыном Роберта. Дружба с Арьей помогает ему пережить войну, а позднее Дейенерис узаконивает его происхождение и жалует Штормовой Предел.',
      'Gendry is revealed to be Robert’s unacknowledged son. His friendship with Arya helps him survive the war; later Daenerys legitimizes him and grants him Storm’s End.',
    ),
    cast: [credit('Джо Демпси', 'Joe Dempsie')],
    seasons: [1, 2, 3, 7, 8],
  }),
  character({
    id: 'balon-greyjoy',
    name: l('Бейлон Грейджой', 'Balon Greyjoy'),
    house: 'greyjoy',
    title: l('Лорд Железных островов', 'Lord of the Iron Islands'),
    intro: l(
      'Отец Теона и Яры, правитель Пайка. Помнит поражение собственного восстания и ценит морскую независимость выше материковых союзов.',
      'Father of Theon and Yara and ruler of Pyke. He remembers his failed rebellion and values maritime independence above mainland alliances.',
    ),
    story: l(
      'Бейлон отвергает предложение Робба и направляет корабли против Севера. Его гибель после возвращения Эурона открывает на островах спор о наследовании.',
      'Balon rejects Robb’s offer and sends ships against the North. His death following Euron’s return opens a succession struggle on the islands.',
    ),
    cast: [credit('Патрик Малахайд', 'Patrick Malahide')],
    seasons: [2, 3, 6],
  }),
  character({
    id: 'yara-greyjoy',
    name: l('Яра Грейджой', 'Yara Greyjoy'),
    house: 'greyjoy',
    title: l('Капитан Железных островов', 'Captain of the Iron Islands'),
    intro: l(
      'Дочь Бейлона и старшая сестра Теона. В отличие от выросшего на материке брата, Яра заслужила доверие железнорождённых на море.',
      'Balon’s daughter and Theon’s elder sister. Unlike her mainland-raised brother, Yara has earned the ironborn’s trust at sea.',
    ),
    story: l(
      'Яра пытается спасти Теона и оспаривает власть Эурона. Её союз с Дейенерис обещает островам самостоятельность; после войны она представляет их на совете правителей.',
      'Yara tries to rescue Theon and contests Euron’s rule. Her alliance with Daenerys promises independence for the islands; after the war she represents them at the rulers’ council.',
    ),
    cast: [credit('Джемма Уилан', 'Gemma Whelan')],
    seasons: [2, 3, 4, 6, 7, 8],
  }),
  character({
    id: 'euron-greyjoy',
    name: l('Эурон Грейджой', 'Euron Greyjoy'),
    house: 'greyjoy',
    title: l('Брат Бейлона, мореплаватель', 'Balon’s brother and a seafarer'),
    intro: l(
      'Дядя Яры и Теона, чья жизнь прошла в дальних морских походах. Возвращается на Пайк с собственными притязаниями и жёстким представлением о власти.',
      'Yara and Theon’s uncle, who has spent his life on distant voyages. He returns to Pyke with ambitions of his own and a harsh view of power.',
    ),
    story: l(
      'Эурон убивает Бейлона и добивается избрания на вече. Его флот вступает в союз с Серсеей и воюет против Дейенерис; сам он погибает после столкновения с Джейме.',
      'Euron kills Balon and wins the kingsmoot. His fleet allies with Cersei against Daenerys; he dies after confronting Jaime.',
    ),
    cast: [credit('Пилу Асбек', 'Pilou Asbæk')],
    seasons: [6, 7, 8],
  }),
  character({
    id: 'margaery-tyrell',
    name: l('Маргери Тирелл', 'Margaery Tyrell'),
    house: 'tyrell',
    title: l('Дочь Мейса Тирелла', 'Daughter of Mace Tyrell'),
    intro: l(
      'Сестра Лораса и внучка Оленны соединяет безупречные манеры с политической наблюдательностью. Понимает, что расположение людей — важная часть власти.',
      'Loras’s sister and Olenna’s granddaughter combines impeccable manners with political awareness. She understands that winning people’s affection is part of wielding power.',
    ),
    story: l(
      'Браки с Ренли, Джоффри и Томменом связывают Маргери с короной. Соперничество с Серсеей и вмешательство Воинства Веры делают двор опасным; Маргери погибает при взрыве септы.',
      'Marriages to Renly, Joffrey, and Tommen connect Margaery to the crown. Rivalry with Cersei and the Faith Militant’s intervention make court dangerous; she dies in the Sept’s destruction.',
    ),
    cast: [credit('Натали Дормер', 'Natalie Dormer')],
    seasons: [2, 3, 4, 5, 6],
  }),
  character({
    id: 'loras-tyrell',
    name: l('Лорас Тирелл', 'Loras Tyrell'),
    house: 'tyrell',
    title: l('Рыцарь Цветов', 'The Knight of Flowers'),
    intro: l(
      'Сын Мейса и брат Маргери известен мастерством на турнирах. За блеском рыцарской славы скрываются личные привязанности, важные для его политических решений.',
      'Mace’s son and Margaery’s brother is renowned on the tournament field. Behind his knightly reputation are personal loyalties that influence his political choices.',
    ),
    story: l(
      'Лорас поддерживает Ренли, а затем союз семьи с Ланнистерами. Воинство Веры заключает его в тюрьму; вынужденное отречение во время суда не спасает его от взрыва септы.',
      'Loras supports Renly and then his family’s alliance with the Lannisters. The Faith Militant imprisons him; his forced renunciation at trial does not save him from the Sept’s destruction.',
    ),
    cast: [credit('Финн Джонс', 'Finn Jones')],
    seasons: [1, 2, 3, 4, 5, 6],
  }),
  character({
    id: 'olenna-tyrell',
    name: l('Оленна Тирелл', 'Olenna Tyrell'),
    house: 'tyrell',
    title: l('Королева Шипов, урождённая Редвин', 'The Queen of Thorns, born a Redwyne'),
    intro: l(
      'Вдова Лютера Тирелла, мать Мейса и бабушка Лораса и Маргери. Её остроумие и независимость делают семейные переговоры особенно прямыми.',
      'Luthor Tyrell’s widow, Mace’s mother, and grandmother to Loras and Margaery. Her wit and independence make family negotiations unusually direct.',
    ),
    story: l(
      'Оленна стремится защитить внуков и участвует в отравлении Джоффри. После потери семьи она поддерживает Дейенерис; перед смертью признаётся Джейме в своей роли на Пурпурной свадьбе.',
      'Olenna seeks to protect her grandchildren and takes part in poisoning Joffrey. After losing her family, she supports Daenerys; before dying, she admits her role in the Purple Wedding to Jaime.',
    ),
    cast: [credit('Дайана Ригг', 'Diana Rigg')],
    seasons: [3, 4, 5, 6, 7],
  }),
  character({
    id: 'mace-tyrell',
    name: l('Мейс Тирелл', 'Mace Tyrell'),
    house: 'tyrell',
    title: l('Лорд Хайгардена', 'Lord of Highgarden'),
    intro: l(
      'Сын Оленны и отец Маргери и Лораса возглавляет богатый дом Простора. Его положение опирается на плодородные земли, многочисленное войско и семейные брачные планы.',
      'Olenna’s son and father of Margaery and Loras leads the wealthy house of the Reach. His position rests on fertile land, a large army, and dynastic marriage plans.',
    ),
    story: l(
      'Мейс поддерживает союз с Ланнистерами и занимает место в Малом совете. Дипломатические поручения не позволяют ему защитить детей от преследования Веры; он погибает в Великой септе.',
      'Mace supports the Lannister alliance and takes a seat on the Small Council. Diplomatic duties leave him unable to protect his children from the Faith; he dies in the Great Sept.',
    ),
    cast: [credit('Роджер Эштон-Гриффитс', 'Roger Ashton-Griffiths')],
    seasons: [4, 5, 6],
  }),
  character({
    id: 'oberyn-martell',
    name: l('Оберин Мартелл', 'Oberyn Martell'),
    house: 'martell',
    title: l('Принц Дорна, Красный Змей', 'Prince of Dorne, the Red Viper'),
    intro: l(
      'Младший брат Дорана и брат Элии Мартелл. Путешественник и искусный боец, который не забывает старые обиды своей семьи.',
      'Doran’s younger brother and Elia Martell’s brother. A traveler and skilled fighter who has not forgotten the wrongs done to his family.',
    ),
    story: l(
      'Оберин приезжает в столицу и соглашается защищать Тириона в судебном поединке. Стремление услышать признание Григора в убийстве Элии делает победу недостижимой и стоит ему жизни.',
      'Oberyn comes to the capital and agrees to champion Tyrion in a trial by combat. His insistence on hearing Gregor confess to Elia’s murder costs him victory and his life.',
    ),
    cast: [credit('Педро Паскаль', 'Pedro Pascal')],
    seasons: [4],
  }),
  character({
    id: 'doran-martell',
    name: l('Доран Мартелл', 'Doran Martell'),
    house: 'martell',
    title: l('Правитель Дорна', 'Ruler of Dorne'),
    intro: l(
      'Старший брат Оберина и Элии, отец Тристана. Предпочитает терпеливые переговоры военным авантюрам и заботится о положении Дорна среди королевств.',
      'The elder brother of Oberyn and Elia and father of Trystane. He favors patient negotiation over military adventures and guards Dorne’s position among the kingdoms.',
    ),
    story: l(
      'Доран пытается удержать мир после гибели Оберина и сохранить договор о Мирцелле. Его осторожность вызывает враждебность Элларии, которая убивает его и захватывает власть.',
      'Doran tries to preserve peace after Oberyn’s death and maintain the arrangement for Myrcella. His caution draws Ellaria’s hostility; she kills him and seizes power.',
    ),
    cast: [credit('Александр Сиддиг', 'Alexander Siddig')],
    seasons: [5, 6],
  }),
  character({
    id: 'trystane-martell',
    name: l('Тристан Мартелл', 'Trystane Martell'),
    house: 'martell',
    title: l('Сын Дорана Мартелла', 'Son of Doran Martell'),
    intro: l(
      'Молодой дорнийский принц, чьё положение связывает личные чувства с дипломатией. Воспитан при дворе отца в Водных Садах.',
      'A young Dornish prince whose position ties personal feelings to diplomacy. He is raised at his father’s court in the Water Gardens.',
    ),
    story: l(
      'Помолвка с Мирцеллой должна укрепить мир между Дорном и короной. После её гибели Тристан оказывается без защиты и становится жертвой Обары и Нимерии.',
      'His betrothal to Myrcella is intended to strengthen peace between Dorne and the crown. After her death, Trystane is left exposed and is killed by Obara and Nymeria.',
    ),
    cast: [credit('Тоби Себастьян', 'Toby Sebastian')],
    seasons: [5, 6],
  }),
  character({
    id: 'elia-martell',
    name: l('Элия Мартелл', 'Elia Martell'),
    house: 'martell',
    title: l('Принцесса Дорна, жена Рейгара', 'Princess of Dorne and Rhaegar’s wife'),
    intro: l(
      'Сестра Дорана и Оберина, жена Рейгара и мать его детей Рейнис и Эйгона. Погибла до начала основного действия; о ней рассказывают другие герои.',
      'Sister of Doran and Oberyn, wife of Rhaegar, and mother of their children Rhaenys and Aegon. She died before the main story and is described by other characters.',
    ),
    story: l(
      'Оберин добивается ответа за убийство Элии и её детей во время разгрома столицы. Позднее записи, найденные Сэмом, сообщают об аннулировании её брака с Рейгаром.',
      'Oberyn seeks justice for the murder of Elia and her children during the sack of the capital. Later, records found by Sam report the annulment of her marriage to Rhaegar.',
    ),
    cast: [],
    seasons: [],
    mentioned: true,
  }),
  character({
    id: 'ellaria-sand',
    name: l('Эллария Сэнд', 'Ellaria Sand'),
    house: 'independent',
    title: l('Спутница Оберина Мартелла', 'Oberyn Martell’s partner'),
    intro: l(
      'Возлюбленная Оберина и мать Тиены Сэнд. Связана с Мартеллами личными отношениями, но не является ни супругой Оберина, ни членом дома по крови.',
      'Oberyn’s partner and Tyene Sand’s mother. She is connected to the Martells through her relationship, but is neither Oberyn’s wife nor a blood member of the house.',
    ),
    story: l(
      'После гибели Оберина Эллария выбирает месть вместо осторожной политики Дорана. Убийства Мирцеллы и дорнийского правителя ведут к союзу с Дейенерис, а затем к плену у Серсеи.',
      'After Oberyn’s death, Ellaria chooses revenge over Doran’s caution. The murders of Myrcella and Dorne’s ruler lead to an alliance with Daenerys and eventually captivity under Cersei.',
    ),
    cast: [credit('Индира Варма', 'Indira Varma')],
    seasons: [4, 5, 6, 7],
  }),
  character({
    id: 'obara-sand',
    name: l('Обара Сэнд', 'Obara Sand'),
    house: 'martell',
    title: l('Дочь Оберина, Песчаная Змейка', 'Oberyn’s daughter, a Sand Snake'),
    intro: l(
      'Одна из внебрачных дочерей Оберина, известная владением копьём. Её происхождение и воинские навыки связывают личную гордость с судьбой Дорна.',
      'One of Oberyn’s unlegitimized daughters, known for her skill with a spear. Her ancestry and martial training tie personal pride to Dorne’s fortunes.',
    ),
    story: l(
      'Обара поддерживает планы Элларии против дорнийского правителя и участвует в убийстве Тристана. Позднее она погибает при нападении флота Эурона.',
      'Obara supports Ellaria’s plans against Dorne’s ruler and takes part in Trystane’s murder. She later dies during Euron’s attack at sea.',
    ),
    cast: [credit('Кейша Касл-Хьюз', 'Keisha Castle-Hughes')],
    seasons: [5, 6, 7],
  }),
  character({
    id: 'nymeria-sand',
    name: l('Нимерия Сэнд', 'Nymeria Sand'),
    house: 'martell',
    title: l('Дочь Оберина, Песчаная Змейка', 'Oberyn’s daughter, a Sand Snake'),
    intro: l(
      'Внебрачная дочь Оберина, использующая кнут как оружие. Вместе с сёстрами составляет круг его семьи за пределами законного наследования.',
      'An unlegitimized daughter of Oberyn who uses a whip as her weapon. With her sisters, she forms part of his family outside lawful succession.',
    ),
    story: l(
      'Нимерия присоединяется к Элларии и Обаре в борьбе за власть в Дорне. После гибели Тристана она отправляется с союзным флотом и погибает в нападении Эурона.',
      'Nymeria joins Ellaria and Obara in the struggle for power in Dorne. Following Trystane’s death, she sails with the allied fleet and is killed in Euron’s attack.',
    ),
    cast: [credit('Джессика Хенвик', 'Jessica Henwick')],
    seasons: [5, 6, 7],
  }),
  character({
    id: 'tyene-sand',
    name: l('Тиена Сэнд', 'Tyene Sand'),
    house: 'martell',
    title: l('Дочь Оберина и Элларии', 'Daughter of Oberyn and Ellaria'),
    intro: l(
      'Младшая из трёх Песчаных Змеек, представленных в сериале. Владеет кинжалами и ядами; её связь с Элларией — родство матери и дочери.',
      'The youngest of the three Sand Snakes featured in the series. Skilled with daggers and poisons, she is connected to Ellaria as her daughter.',
    ),
    story: l(
      'Тиена помогает матери против Дорана и позднее оказывается в плену у Серсеи. Её отравление становится способом отомстить Элларии за гибель Мирцеллы.',
      'Tyene helps her mother against Doran and later falls into Cersei’s captivity. Poisoning her becomes Cersei’s way of punishing Ellaria for Myrcella’s death.',
    ),
    cast: [credit('Розабелла Лауренти Селлерс', 'Rosabell Laurenti Sellers')],
    seasons: [5, 6, 7],
  }),
  character({
    id: 'edmure-tully',
    name: l('Эдмур Талли', 'Edmure Tully'),
    house: 'tully',
    title: l('Наследник Риверрана', 'Heir to Riverrun'),
    intro: l(
      'Сын Хостера, брат Кейтилин и Лизы, племянник Бриндена. Привязанность к Речным землям сочетается у него с желанием доказать семье свою самостоятельность.',
      'Hoster’s son, brother to Catelyn and Lysa, and nephew to Brynden. His attachment to the Riverlands combines with a desire to prove his independence to his family.',
    ),
    story: l(
      'Эдмур принимает лордство и женится на Рослин Фрей ради восстановления союза. После Красной свадьбы остаётся пленником, а позднее под давлением Джейме приказывает сдать Риверран.',
      'Edmure becomes lord and marries Roslin Frey to restore an alliance. He remains a captive after the Red Wedding and later orders Riverrun’s surrender under pressure from Jaime.',
    ),
    cast: [credit('Тобайас Мензис', 'Tobias Menzies')],
    seasons: [3, 6, 8],
  }),
  character({
    id: 'brynden-tully',
    name: l('Бринден Талли', 'Brynden Tully'),
    house: 'tully',
    title: l('Чёрная Рыба', 'The Blackfish'),
    intro: l(
      'Брат Хостера и дядя Кейтилин, Лизы и Эдмура. Старый воин ценит практический опыт и прямо говорит о слабостях семейных решений.',
      'Hoster’s brother and uncle to Catelyn, Lysa, and Edmure. A veteran soldier, he values experience and speaks frankly about his family’s mistakes.',
    ),
    story: l(
      'Бринден избегает расправы на Красной свадьбе и возвращает Риверран. Он отказывается подчиниться осаждающим и остаётся сражаться, когда Эдмур открывает замок.',
      'Brynden escapes the Red Wedding and retakes Riverrun. He refuses to yield to the besiegers and stays to fight when Edmure opens the castle.',
    ),
    cast: [credit('Клайв Расселл', 'Clive Russell')],
    seasons: [3, 6],
  }),
  character({
    id: 'lysa-arryn',
    name: l('Лиза Аррен', 'Lysa Arryn'),
    house: 'tully',
    title: l('Урождённая Талли, леди Долины', 'Born a Tully, lady of the Vale'),
    intro: l(
      'Сестра Кейтилин и Эдмура, жена Джона Аррена и мать Робина. Её родные связи соединяют Риверран с Орлиным Гнездом.',
      'Sister to Catelyn and Edmure, wife of Jon Arryn, and mother of Robin. Her family ties connect Riverrun with the Eyrie.',
    ),
    story: l(
      'После смерти Джона Лиза правит от имени сына и обвиняет Ланнистеров. Позднее раскрываются её участие в отравлении мужа и связь с Петиром; второй брак заканчивается её гибелью.',
      'After Jon’s death, Lysa rules in her son’s name and accuses the Lannisters. Her role in poisoning her husband and connection to Petyr are later revealed; her second marriage ends in her death.',
    ),
    cast: [credit('Кейт Дики', 'Kate Dickie')],
    seasons: [1, 4],
  }),
  character({
    id: 'roslin-frey',
    name: l('Рослин Фрей', 'Roslin Frey'),
    house: 'frey',
    title: l('Дочь Уолдера Фрея', 'Daughter of Walder Frey'),
    intro: l(
      'Молодая представительница дома Фреев. Её семья контролирует важную речную переправу, поэтому брачные договоры становятся частью переговоров о войне.',
      'A young member of House Frey. Her family controls an important river crossing, making marriage contracts part of wartime negotiations.',
    ),
    story: l(
      'Рослин выдаётся замуж за Эдмура Талли на свадьбе в Близнецах. Праздник превращается в расправу над союзниками Старков, а её муж оказывается пленником.',
      'Roslin marries Edmure Tully at the Twins. The celebration becomes a massacre of the Starks’ allies, and her husband is taken prisoner.',
    ),
    cast: [credit('Александра Доулинг', 'Alexandra Dowling')],
    seasons: [3],
  }),
  character({
    id: 'jon-arryn',
    name: l('Джон Аррен', 'Jon Arryn'),
    house: 'arryn',
    title: l('Десница короля Роберта', 'Hand of King Robert'),
    intro: l(
      'Лорд Орлиного Гнезда, муж Лизы и отец Робина. Когда-то воспитывал Эддарда и Роберта, а его смерть становится поводом для нового королевского назначения.',
      'Lord of the Eyrie, Lysa’s husband, and Robin’s father. He once fostered Eddard and Robert; his death prompts the appointment of a new Hand.',
    ),
    story: l(
      'Джон расследовал происхождение детей Серсеи вместе со Станнисом. Его отравление сначала связывают с Ланнистерами, но позднее Лиза признаёт свою роль и влияние Бейлиша.',
      'Jon investigated the parentage of Cersei’s children with Stannis. His poisoning is initially blamed on the Lannisters, but Lysa later admits her role and Baelish’s influence.',
    ),
    cast: [
      credit(
        'Джон Стэндинг',
        'John Standing',
        l(
          'Посмертное появление персонажа без реплик',
          'A non-speaking appearance after the character’s death',
        ),
      ),
    ],
    seasons: [1],
  }),
  character({
    id: 'robin-arryn',
    name: l('Робин Аррен', 'Robin Arryn'),
    house: 'arryn',
    title: l('Сын Джона и Лизы Аррен', 'Son of Jon and Lysa Arryn'),
    intro: l(
      'Юный наследник Долины, растущий под постоянной опекой матери. Высокие стены Орлиного Гнезда ограждают его от большей части жизни королевства.',
      'The young heir to the Vale grows up under his mother’s close protection. The Eyrie’s high walls shelter him from much of the realm’s daily life.',
    ),
    story: l(
      'После гибели Лизы влияние на Робина получает Петир. Йон Ройс участвует в его воспитании и военной подготовке; взрослевший лорд появляется на совете после падения столицы.',
      'After Lysa’s death, Petyr gains influence over Robin. Yohn Royce helps guide his upbringing and martial training; the older lord attends the council after the capital falls.',
    ),
    cast: [credit('Лино Фасиоли', 'Lino Facioli')],
    seasons: [1, 4, 5, 6, 8],
  }),
  character({
    id: 'yohn-royce',
    name: l('Йон Ройс', 'Yohn Royce'),
    house: 'royce',
    title: l('Лорд Рунного Камня', 'Lord of Runestone'),
    intro: l(
      'Влиятельный лорд Долины и вассал дома Арренов. Его бронзовые доспехи и сдержанная манера соответствуют репутации опытного военачальника.',
      'An influential lord of the Vale and a bannerman of House Arryn. His bronze armor and restrained manner suit the reputation of an experienced commander.',
    ),
    story: l(
      'Ройс наблюдает за ростом влияния Бейлиша и участвует в подготовке Робина. Позднее он действует вместе с северянами и рыцарями Долины, оставаясь самостоятельным голосом в совете.',
      'Royce watches Baelish’s growing influence and helps train Robin. He later works with the northerners and the knights of the Vale, retaining an independent voice in council.',
    ),
    cast: [credit('Руперт Ванситтарт', 'Rupert Vansittart')],
    seasons: [1, 4, 5, 6, 7, 8],
  }),
  character({
    id: 'maester-luwin',
    name: l('Мейстер Лювин', 'Maester Luwin'),
    house: 'citadel',
    title: l('Мейстер Винтерфелла', 'Maester of Winterfell'),
    intro: l(
      'Лечит домочадцев Старков, обучает детей и помогает управлять замком. Принадлежит ордену мейстеров, а его служба связана с Винтерфеллом.',
      'He treats the Stark household, teaches the children, and helps administer the castle. He belongs to the maesters’ order and serves Winterfell.',
    ),
    story: l(
      'Лювин помогает Брану управлять замком в отсутствие семьи. После захвата Винтерфелла он старается защитить детей и погибает, успев направить их в безопасный путь.',
      'Luwin helps Bran govern the castle while the family is away. After Winterfell is taken, he tries to protect the children and dies after helping guide them toward safety.',
    ),
    cast: [credit('Дональд Самптер', 'Donald Sumpter')],
    seasons: [1, 2],
  }),
  character({
    id: 'rodrik-cassel',
    name: l('Родрик Кассель', 'Rodrik Cassel'),
    house: 'cassel',
    title: l('Мастер над оружием Винтерфелла', 'Master-at-arms of Winterfell'),
    intro: l(
      'Опытный рыцарь, отвечающий за обучение и безопасность в доме Старков. Его связь с Севером основана на долгой службе, а не на родстве со Старками.',
      'An experienced knight responsible for training and security in the Stark household. His connection to the North rests on long service rather than kinship with the Starks.',
    ),
    story: l(
      'Родрик сопровождает Кейтилин и затем защищает Винтерфелл. Вернувшись после захвата замка железнорождёнными, он отказывается признать власть Теона и погибает от его руки.',
      'Rodrik accompanies Catelyn and later defends Winterfell. Returning after the ironborn seize the castle, he refuses to accept Theon’s authority and is executed by him.',
    ),
    cast: [
      credit('Рон Донахи', 'Ron Donachie'),
      credit(
        'Фергус Литем',
        'Fergus Leathem',
        l('Молодой Родрик во воспоминании', 'Young Rodrik in a memory'),
      ),
    ],
    seasons: [1, 2, 6],
  }),
  character({
    id: 'bronn',
    name: l('Бронн', 'Bronn'),
    house: 'independent',
    title: l('Наёмник', 'Sellsword'),
    intro: l(
      'Практичный воин, продающий своё мастерство за деньги и перспективы. Держится вне великих родословных и оценивает обещания по их реальной цене.',
      'A practical fighter who sells his skill for money and prospects. He stands outside the great bloodlines and judges promises by their tangible value.',
    ),
    story: l(
      'Бронн защищает Тириона в поединке и служит Ланнистерам, не отказываясь от собственных интересов. После войны переговоры приносят ему Хайгарден и место мастера над монетой.',
      'Bronn champions Tyrion in a duel and serves the Lannisters without abandoning his own interests. After the war, bargaining wins him Highgarden and the office of Master of Coin.',
    ),
    cast: [credit('Джером Флинн', 'Jerome Flynn')],
    seasons: [1, 2, 3, 4, 5, 6, 7, 8],
  }),
  character({
    id: 'gregor-clegane',
    name: l('Григор Клиган', 'Gregor Clegane'),
    house: 'clegane',
    title: l('Рыцарь по прозвищу Гора', 'The knight known as the Mountain'),
    intro: l(
      'Старший брат Сандора и вассал Ланнистеров. Огромная сила и жестокость делают его устрашающим орудием военных приказов.',
      'Sandor’s elder brother and a Lannister bannerman. His immense strength and brutality make him a terrifying instrument of military orders.',
    ),
    story: l(
      'В судебном поединке с Оберином Григор получает отравленное ранение. После вмешательства Квиберна он служит Серсее в изменённом состоянии; финальная схватка с братом заканчивается гибелью обоих.',
      'Gregor receives a poisoned wound while fighting Oberyn. Following Qyburn’s intervention he serves Cersei in an altered state; his final confrontation with his brother kills them both.',
    ),
    cast: [
      credit('Конан Стивенс', 'Conan Stevens'),
      credit('Иэн Уайт', 'Ian Whyte'),
      credit('Хафтор Бьёрнссон', 'Hafþór Júlíus Björnsson'),
    ],
    seasons: [1, 2, 4, 5, 6, 7, 8],
  }),
  character({
    id: 'randyll-tarly',
    name: l('Рендилл Тарли', 'Randyll Tarly'),
    house: 'tarly',
    title: l('Лорд Рогова Холма', 'Lord of Horn Hill'),
    intro: l(
      'Отец Сэмвелла и глава военного дома Простора, служащего Тиреллам. Строгость и представления о воинской доблести определяют его отношения с детьми.',
      'Samwell’s father and head of a martial house of the Reach, sworn to the Tyrells. Severity and his ideals of military worth shape his treatment of his children.',
    ),
    story: l(
      'Рендилл отвергает Сэма и позднее принимает сторону Ланнистеров против прежних сюзеренов. После поражения он отказывается присягнуть Дейенерис и погибает вместе с Диконом.',
      'Randyll rejects Sam and later sides with the Lannisters against his former lieges. After defeat he refuses to swear to Daenerys and dies alongside Dickon.',
    ),
    cast: [credit('Джеймс Фолкнер', 'James Faulkner')],
    seasons: [6, 7],
  }),
  character({
    id: 'dagmer-cleftjaw',
    name: l('Дагмер Щербатый', 'Dagmer Cleftjaw'),
    house: 'ironborn',
    title: l('Железнорождённый воин', 'Ironborn raider'),
    intro: l(
      'Опытный моряк из отряда Теона, служащий Грейджоям. Его советы показывают, насколько отличаются ожидания железнорождённых от привычек Винтерфелла.',
      'An experienced sailor in Theon’s party, serving the Greyjoys. His advice reveals how different ironborn expectations are from the habits of Winterfell.',
    ),
    story: l(
      'Дагмер подталкивает Теона к захвату Винтерфелла и жёстким расправам. При угрозе осады он предаёт командира; позднее выясняется, что захватившие замок люди Рамси не пощадили железнорождённых.',
      'Dagmer urges Theon to take Winterfell and use brutal reprisals. Faced with a siege, he betrays his commander; it is later revealed that Ramsay’s men did not spare the ironborn.',
    ),
    cast: [credit('Ральф Айнесон', 'Ralph Ineson')],
    seasons: [2],
  }),
  character({
    id: 'walder-frey',
    name: l('Уолдер Фрей', 'Walder Frey'),
    house: 'frey',
    title: l('Лорд Переправы', 'Lord of the Crossing'),
    intro: l(
      'Правитель Близнецов и вассал Талли контролирует важный переход через Трезубец. Многочисленные дети и брачные договоры служат ему средствами политического торга.',
      'The ruler of the Twins and a Tully bannerman controls a crucial crossing of the Trident. His many children and marriage contracts are tools of political bargaining.',
    ),
    story: l(
      'Нарушение Роббом брачного обещания становится предлогом для предательства. На свадьбе Рослин и Эдмура Фреи устраивают расправу; позднее Арья убивает Уолдера и использует его лицо.',
      'Robb’s broken marriage promise becomes a pretext for betrayal. The Freys turn Roslin and Edmure’s wedding into a massacre; Arya later kills Walder and uses his face.',
    ),
    cast: [credit('Дэвид Брэдли', 'David Bradley')],
    seasons: [1, 3, 6, 7],
  }),
  character({
    id: 'talisa-maegyr',
    name: l('Талиса Мэйгир', 'Talisa Maegyr'),
    house: 'independent',
    title: l('Целительница из Волантиса', 'Healer from Volantis'),
    intro: l(
      'Молодая женщина из Волантиса помогает раненым, не разделяя их по знамёнам. Её представления о ценности жизни расходятся с расчётами военных командиров.',
      'A young woman from Volantis tends the wounded regardless of their banners. Her belief in the value of life contrasts with the calculations of military commanders.',
    ),
    story: l(
      'Талиса сближается с Роббом и становится его женой вопреки договору с Фреями. Их поездка на свадьбу Эдмура заканчивается гибелью обоих во время Красной свадьбы.',
      'Talisa grows close to Robb and becomes his wife despite the Frey agreement. Their journey to Edmure’s wedding ends with both being killed at the Red Wedding.',
    ),
    cast: [credit('Уна Чаплин', 'Oona Chaplin')],
    seasons: [2, 3],
  }),
]
