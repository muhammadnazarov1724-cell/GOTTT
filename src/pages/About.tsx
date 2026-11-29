import { BookOpen, Clapperboard, MapPin, Award, ArrowUpRight } from 'lucide-react'
import { useLocale } from '../services/locale'
import { PageHeading } from '../components/common'
import { actors } from '../data/people'
export default function About() {
  const { txt } = useLocale()
  return (
    <div className="container page about-page">
      <PageHeading
        eyebrow={txt('ИСТОРИЯ, КОТОРАЯ ИЗМЕНИЛА ТЕЛЕВИДЕНИЕ', 'A STORY THAT CHANGED TELEVISION')}
        title={txt('Больше, чем борьба за трон', 'More than a fight for the throne')}
        description={txt(
          'Эпическое фэнтези о людях, чьи желания оказываются сильнее их убеждений. И о мире, в котором лето может длиться годами, а зима — целую жизнь.',
          'An epic fantasy about people whose desires can outweigh their beliefs. Set in a world where summers may last years and winters a lifetime.',
        )}
      />
      <div className="about-banner">
        <img src="/images/throne.jpg" alt="" loading="lazy" />
        <span>
          GAME OF THRONES <small>2011 — 2019</small>
        </span>
      </div>
      <div className="about-editorial">
        <article>
          <p className="eyebrow">{txt('С ЧЕГО ВСЁ НАЧИНАЕТСЯ', 'WHERE IT ALL BEGINS')}</p>
          <h2>{txt('Когда честь встречает власть', 'When honor meets power')}</h2>
          <p className="lead">
            {txt(
              'Король Роберт Баратеон приезжает в Винтерфелл и предлагает старому другу Эддарду Старку стать его десницей. Пока северный лорд готовится отправиться в столицу, за Узким морем наследники свергнутой династии мечтают вернуться домой.',
              'King Robert Baratheon travels to Winterfell and asks his old friend Eddard Stark to become his Hand. As the northern lord prepares to leave for the capital, heirs of a deposed dynasty dream of returning home from across the Narrow Sea.',
            )}
          </p>
          <p>
            {txt(
              'На границе обитаемого мира Ночной Дозор охраняет древнюю Стену. Великие дома заняты политикой, но на севере пробуждается угроза, которую не остановить придворными интригами.',
              'At the edge of the inhabited world, the Night’s Watch guards an ancient Wall. The great houses are occupied with politics, but a threat is awakening in the north that court intrigue cannot stop.',
            )}
          </p>
        </article>
        <aside className="series-facts">
          <h3>{txt('Оригинальный сериал', 'The original series')}</h3>
          <dl>
            <div>
              <dt>{txt('Жанр', 'Genre')}</dt>
              <dd>{txt('Фэнтези, драма', 'Fantasy, drama')}</dd>
            </div>
            <div>
              <dt>{txt('Создатели', 'Creators')}</dt>
              <dd>{txt('Дэвид Бениофф, Д. Б. Уайсс', 'David Benioff, D. B. Weiss')}</dd>
            </div>
            <div>
              <dt>{txt('Производство', 'Production')}</dt>
              <dd>HBO Entertainment</dd>
            </div>
            <div>
              <dt>{txt('Первая серия', 'Premiere')}</dt>
              <dd>17.04.2011</dd>
            </div>
            <div>
              <dt>{txt('Финальная серия', 'Finale')}</dt>
              <dd>19.05.2019</dd>
            </div>
            <div>
              <dt>{txt('Объём', 'Collection')}</dt>
              <dd>
                8 {txt('сезонов', 'seasons')} · 73 {txt('эпизода', 'episodes')}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
      <div className="about-features">
        <article>
          <BookOpen size={27} />
          <h3>{txt('Литературная основа', 'From page to screen')}</h3>
          <p>
            {txt(
              'Цикл Джорджа Р. Р. Мартина «Песнь Льда и Огня». Экранизация постепенно выходит за пределы опубликованных романов и рассказывает собственную версию завершения истории.',
              'George R. R. Martin’s A Song of Ice and Fire. The adaptation eventually moves beyond the published novels and tells its own version of the story’s conclusion.',
            )}
          </p>
        </article>
        <article>
          <MapPin size={27} />
          <h3>{txt('География съёмок', 'A world of locations')}</h3>
          <p>
            {txt(
              'Северная Ирландия стала основной производственной базой. Съёмки также проходили в Хорватии, Исландии, Испании, на Мальте и в Марокко.',
              'Northern Ireland served as the main production base. Filming also took place in Croatia, Iceland, Spain, Malta, and Morocco.',
            )}
          </p>
        </article>
        <article>
          <Award size={27} />
          <h3>{txt('Признание Академии', 'Academy recognition')}</h3>
          <p>
            {txt(
              'Television Academy указывает 59 премий «Эмми». В их числе — победы в категории лучшего драматического сериала в 2015, 2016, 2018 и 2019 годах.',
              'The Television Academy lists 59 Emmy Awards, including Outstanding Drama Series wins in 2015, 2016, 2018, and 2019.',
            )}
          </p>
          <a
            href="https://www.televisionacademy.com/shows/game-thrones"
            target="_blank"
            rel="noreferrer"
          >
            Television Academy <ArrowUpRight size={14} />
          </a>
        </article>
      </div>
      <section className="sources-section" id="sources">
        <p className="eyebrow">{txt('ПРОЗРАЧНОСТЬ И АВТОРСТВО', 'SOURCES & CREDITS')}</p>
        <h2>{txt('О проекте и материалах', 'About this project and its materials')}</h2>
        <p>
          {txt(
            'WESTEROS — независимый фанатский путеводитель, не официальный продукт HBO и не стриминговый сервис. Видео и субтитры не предоставлены. Проект не содержит ссылок на неавторизованные копии.',
            'WESTEROS is an independent fan guide, not an official HBO product or a streaming service. Video and subtitles have not been provided. The project contains no links to unauthorized copies.',
          )}
        </p>
        <p>
          {txt(
            'Описания написаны специально для проекта. Русские названия серий — редакционные переводы, сверенные со списком эпизодов; они могут отличаться у разных локализаторов. Даты — даты первого показа в США. Хронометраж всех 73 серий сверен по индивидуальным страницам Wikipedia. Длительность может зависеть от издания. Проверено 25 октября 2026.',
            'Descriptions were written for this project. Russian episode names are editorial translations checked against the episode list and may differ across localizations. Dates are original US air dates. All 73 runtimes were checked against individual Wikipedia episode pages. Duration may vary by edition. Checked October 25, 2026.',
          )}
        </p>
        <p className="content-note">
          {txt(
            'Данные TVmaze используются с атрибуцией по лицензии',
            'TVmaze data is used with attribution under',
          )}{' '}
          <a href="https://www.tvmaze.com/api#licensing" target="_blank" rel="noreferrer">
            CC BY-SA
          </a>
          .
        </p>
        <div className="source-links">
          {[
            [
              'TVmaze · ' + txt('серии, даты и состав', 'episodes, dates, and cast'),
              'https://www.tvmaze.com/shows/82/game-of-thrones/episodes',
            ],
            [
              'HBO · ' + txt('создатели и основа истории', 'creators and premise'),
              'https://www.hbomaxlapress.com/programming/series/94',
            ],
            [
              'Television Academy · ' + txt('награды', 'awards'),
              'https://www.televisionacademy.com/shows/game-thrones',
            ],
            [
              'Wikipedia · ' + txt('русские названия эпизодов', 'Russian episode names'),
              'https://ru.wikipedia.org/wiki/Список_эпизодов_телесериала_«Игра_престолов»',
            ],
            [
              'Wikipedia · ' + txt('сюжетные биографии', 'character biographies'),
              'https://en.wikipedia.org/wiki/List_of_Game_of_Thrones_characters',
            ],
            [
              'A Wiki of Ice and Fire · ' + txt('дома и символика', 'houses and heraldry'),
              'https://awoiaf.westeros.org/index.php/Houses_of_Westeros',
            ],
            [
              'Bell Media / HBO · ' + txt('факты о производстве', 'production facts'),
              'https://www.bellmedia.ca/the-lede/press/this-just-in-from-hbo-game-of-thrones-facts-and-figures/',
            ],
          ].map(([name, url]) => (
            <a key={url} href={url} target="_blank" rel="noreferrer">
              {name}
              <ArrowUpRight size={15} />
            </a>
          ))}
        </div>
        <div className="illustration-credit">
          <Clapperboard size={22} />
          <p>
            {txt(
              'Фоновая иллюстрация трона сгенерирована с помощью OpenAI imagegen специально для проекта. Обложки используют её фрагменты; это не официальные постеры. Гербы домов взяты из геральдического каталога Wiki of Westeros.',
              'The throne background was generated with OpenAI imagegen for this project. Covers use crops of it; they are not official posters. House heraldry comes from the Wiki of Westeros heraldic catalog.',
            )}
          </p>
        </div>
        <h3>{txt('Лицензии фотографий', 'Photo licenses')}</h3>
        <p className="muted">
          {txt(
            'Эти фотографии используются только на отдельных страницах актёров. На страницах персонажей размещаются разрешённые кадры сериала либо тематические заглушки. Исходные файлы фотографий и условия лицензий — ниже.',
            'These photographs appear only on dedicated actor pages. Character pages use authorized series stills or thematic placeholders. Original photograph files and license terms are linked below.',
          )}
        </p>
        <ul className="credits-list">
          {actors
            .filter((a) => a.image)
            .map((a) => (
              <li key={a.slug}>
                <a href={a.image!.source} target="_blank" rel="noreferrer">
                  {a.name.en}
                </a>
                <span>{a.image!.author}</span>
                <a href={a.image!.licenseUrl} target="_blank" rel="noreferrer">
                  {a.image!.license}
                </a>
              </li>
            ))}
        </ul>
        <p className="content-note">
          {txt(
            'Страница каждого актёра содержит ссылку на источник биографии. Для фотографий без подтверждённой лицензии предусмотрены заглушки.',
            'Each actor page links its biographical source. Placeholders are used wherever a photo license could not be verified.',
          )}
        </p>
      </section>
    </div>
  )
}
