# Подготовка к защите TSIS 01

Это план будущей защиты, а не запись уже проведённой защиты или самостоятельных проверок.
Он обновляется по реальному коду и фактическому размещению сайта.

## Что нужно показать за пять минут

| Время | Что показать | Простая фраза на английском |
| --- | --- | --- |
| 0:00–0:40 | Публичный HTTPS-адрес, имя и разделы | This is my personal portfolio. I study Information Systems at KBTU. My interests are IT, football, cars, business and marketing. |
| 0:40–1:20 | Projects, затем переключение kk / ru / en | The website has three languages. Changing the language keeps the same section. The text, page title and language attribute change together. |
| 1:20–2:00 | Мобильную ширину и клавиатурную навигацию | The layout adapts to a small screen. The links and language form can be used with a keyboard. |
| 2:00–2:50 | В VS Code: HTML, CSS, JavaScript, словари | HTML gives the page its structure. CSS controls the layout and colours. JavaScript changes the language. The translations are separate from the layout. |
| 2:50–3:40 | Требование → критерий → тест → реальный результат | Each acceptance criterion is linked to a test. I must distinguish tests run by the assistant from tests I repeated myself. |
| 3:40–4:20 | Историю CP1–CP5 и настоящие диалоги ИИ | The requirements and diagrams were committed before the first code. The first AI output is preserved. Later commits show the changes. |
| 4:20–5:00 | Приватность, ограничения и следующий шаг | The site does not publish my student ID, phone number or documents. It has no database, tracking or fake login. The social links lead to external services. |

Говори «I tested…» только о том, что действительно проверил сам. Формулировки о
запуске, хостинге и итоговом теге используй после реального CP5, а не заранее.

## Вопросы, которые нужно уметь объяснить

- Почему сайт статический и почему ему не нужен сервер приложений?
- Где лежат переводы и как проверяется одинаковый набор ключей?
- Как смена языка сохраняет текущий раздел и что происходит с неизвестным lang?
- Зачем textContent безопаснее вставки непроверенного HTML?
- Какие данные ты разрешил публиковать, а какие исключил?
- Почему BMW M3 2023 описана как будущая цель, а не как твоя машина?
- Как подписана помощь ИИ в учебных проектах?
- Какой запрос создал первый прототип и где лежит его неизменённый коммит?
- Какие предложения ИИ приняты, исправлены или отклонены — и почему?
- Какие проверки реально выполнены локально, а какие на публичном HTTPS-сайте?
- Что проверял другой человек и что изменилось после его замечания?
- Что ты улучшишь следующим и какие ограничения ещё остаются?

## Самостоятельная работа перед итоговой сдачей

Проверь содержание и все три перевода; пройди тесты сам; попроси одного другого
человека найти проект, сменить язык и открыть контакт. Запиши его роль и реальные
наблюдения. После фактического запуска напиши свою рефлексию на 400–600 слов.
Не выдумывай тесты, отзывы, измерения или несуществующий публичный адрес.

По заданию для работы, которая не была сдана до 6 декабря, защита —
12 декабря 2026 года, 11:00–14:00. Окончательное расписание проверяй у преподавателя.
