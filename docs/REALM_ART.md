# Оформление девяти домов

Все девять страниц `/houses/:slug` используют индивидуальные пейзажи, цвета и погодные эффекты. Конфигурация и тексты RU/EN: `src/data/house-atmospheres.ts`. Интерфейс: `HouseRealmHero.tsx`, `RealmEffects.tsx`, `src/realms.css`.

| Дом | Мотив | Эффекты |
| --- | --- | --- |
| Старки | Лютоволк, северная крепость | Снег и холодный свет |
| Ланнистеры | Лев, багряные стены | Золотая пыль |
| Таргариены | Дракон, вулканическая крепость | Угли и огненное свечение |
| Баратеоны | Чёрный олень, грозовой берег | Дождь и далёкие молнии |
| Грейджои | Кракен, скалы и море | Брызги, волны и шторм |
| Тиреллы | Золотая роза, сады | Летящие лепестки |
| Мартеллы | Солнце, копьё и пустыня | Песок |
| Талли | Серебряная форель, реки | Вода и туман |
| Аррены | Белый сокол, горы | Облака |

Эффекты отключаются кнопкой в верхней части пейзажа; выбор сохраняется между домами и после перезагрузки. Системная настройка `prefers-reduced-motion` отключает анимации. Масштабирование иллюстраций при анимации исключено, чтобы животные оставались в кадре. На широких экранах пейзаж полностью вписывается по пропорциям (`contain`), незаполненное пространство продолжает размытый фоновый слой. Мобильное кадрирование оставляет место для полной фигуры справа и текста ниже.

## Материалы

Режим: встроенный инструмент OpenAI imagegen, создание и последующее редактирование иллюстраций. Это оригинальные фантазийные сцены для оформления; они не являются официальными кадрами HBO или точными реконструкциями замков. Фотографии персонажей и реальные гербы подключаются отдельно.

Финальные файлы находятся в `public/images/realms/`: `stark`, `lannister`, `targaryen`, `baratheon`, `greyjoy`, `tyrell`, `martell`, `tully`, `arryn` с расширением `.jpg`; облегчённые версии — `*-small.jpg`. Оригиналы первой генерации перечислены в `realm-art-manifest.json`, повторного кадрирования — в `realm-fullbody-manifest.json`.

## Финальный набор запросов

Общий запрос создания (к нему добавлена сцена из таблицы ниже):

> Use case: stylized-concept. Asset: original cinematic dark-fantasy website hero background, wide landscape 1536x1024. Photorealistic premium film concept art, ancient medieval Westeros atmosphere, richly detailed natural textures, dramatic realistic lighting, no text, no logos, no symbols, no borders, no humans. The main creature or subject must occupy the RIGHT THIRD, large and recognizable. LEFT HALF contains dark atmospheric landscape negative space for elegant light text. Do not put the subject in the center. Wide establishing composition with depth and mist. Not an official film still, an original fantasy environmental illustration.

| Файл | Сцена |
| --- | --- |
| stark | Silver-grey direwolf, frosted fur, snowy rock; northern fortress, icy mountains, snow and blue moonlight. |
| lannister | Golden lion, crimson battlements; coastal fortress and golden cliffs, smoky evening rays. |
| targaryen | Black dragon, fire and partly spread wings; volcanic fortress, lava, ash and embers. |
| baratheon | Black stag with large antlers on wet coastal cliff; storm fortress, rain and distant lightning. |
| greyjoy | Kraken with curling tentacles above cold foaming sea; jagged stacks, castle and rope bridges. |
| tyrell | Large golden rose, dew and thorn vines; medieval castle gardens, green terraces, sunlight and petals. |
| martell | Ancient spear piercing a circular bronze sun ornament; red sandstone, desert palace, oasis and dunes. |
| tully | Silver trout jumping above dark river; water droplets, riverside fortress, red ivy and morning mist. |
| arryn | White falcon on mountain parapet; white castle above clouds, crescent moon and snowy peaks. |

Точные запросы правки пяти фигур с требованием полного тела сохранены рядом с путями в `realm-fullbody-manifest.json`. Они сохраняют исходную атмосферу и отодвигают камеру: фигура располагается внутри x=57–90%, y=15–82% с запасом вокруг ушей, рогов, лап, хвостов и крыльев.
