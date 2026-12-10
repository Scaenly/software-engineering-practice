# TSIS 01 в VS Code

Проект находится в ветке `tsis-01`. PR: https://github.com/Scaenly/software-engineering-practice/pull/18.
Не смешивай его с веткой `sis-06`. Рабочий публичный адрес: https://yerassyl-portfolio.rf.gd/?lang=en. Студент подтвердил, что он открывается. Исходный домен с DNS-ошибкой сохранён; в ссылке нового сайта не добавляй /htdocs/.

## Открыть на своём компьютере

Сначала сохрани изменения SIS 06: в Source Control проверь список файлов, добавь только
нужные файлы SIS 06 и сделай коммит. Не используй reset/clean и не удаляй работу.
Потом в терминале VS Code из корня существующего репозитория:

```powershell
git fetch origin
git switch tsis-01
git pull --ff-only origin tsis-01
```

Если локальной ветки ещё нет, вместо последней команды:

```powershell
git switch --track origin/tsis-01
```

Если Git сообщает о локальных изменениях, сначала сохрани их; не применяй принудительное переключение.
Открой папку `tsis-01/site` в проводнике VS Code. Для запуска из корня репозитория:

```powershell
cd tsis-01
py -m http.server 8000 --bind 127.0.0.1 --directory site
```

Открой http://127.0.0.1:8000/?lang=ru. Терминал сервера остаётся открытым; остановка — Ctrl+C.
Не запускай index.html двойным щелчком: загрузка JSON-переводов требует HTTP.

Во втором терминале, из `tsis-01/`:

```powershell
py tests/source_checks.py
node tests/runtime_checks.cjs
py tests/check_tsis.py
py tests/validate_submission.py
```

Первые две команды проверяют исходники и логику. Последние проверяют комплект сдачи.
Ожидаемые незакрытые пункты перечислены в report.md §9.3; PASS нельзя получать
переименованием локального скриншота в доказательство публикации.

## Где код и доказательства

| Файл | Что объяснить на защите |
| --- | --- |
| site/index.html | Семантическая структура и английский текст без JavaScript |
| site/styles.css | Цвета, адаптивность, focus и reduced motion |
| site/app.js | Форма, список разрешённых языков, textContent, URL/hash, ошибки загрузки |
| site/lang/*.json | Одинаковые ключи перевода; проверь каждую фразу сам |
| design/*.mmd | Исходники sequence и component диаграмм |
| ai-evidence.md | Настоящие запросы/ответы по этапам, оценки ИИ явно отделены от твоих |
| evidence/ | Реальные логи, опубликованный HTTPS-сайт, языковые/десктопные скриншоты и отдельные локальные проверки; мобильное доказательство пока отсутствует |
| defence-plan.md | План демонстрации и вопросы для подготовки |

## Бесплатный ИИ в VS Code — будущая самостоятельная сессия

Эта инструкция не утверждает, что Copilot уже использовался. Фактическая подготовка
была в ChatGPT Work/Codex в существующем аккаунте; нельзя записывать её как Copilot Free.
В VS Code открой значок Copilot → Sign up for Copilot Free → войди в GitHub и проверь,
что указан именно Free, без покупки и пробного платного тарифа. Названия могут зависеть
от версии редактора. Если Free недоступен, не покупай подписку.

Официальные инструкции, проверены 2026-12-07:
https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan
и https://code.visualstudio.com/docs/setup/copilot.

Пример **ещё не выполненного** read-only запроса для твоей сессии:

```text
Read site/AGENTS.md, site/app.js and tests/runtime_checks.cjs. Do not edit files.
Explain how language switching preserves #projects and how unsupported inputs,
failed requests and stale responses are handled. Point to the exact code.
Do not claim that I ran a test or reviewed a translation. State limitations.
```

Сохрани свой настоящий запрос и полный ответ, фактическое название модели/плана,
потом своими словами напиши, что проверил и с чем согласился. Не подменяй ими предыдущие
диалоги и не утверждай, что весь проект был создан бесплатным ИИ: этот пункт задания
сейчас не подтверждён, это честно отмечено в AI_USAGE.md.

## Что осталось лично тебе

На 10 декабря: ты подтвердил факты и kk/ru/en, прислал рефлексию на 463 слова;
она вставлена в report.md без переписывания помощником. Тег tsis-01-release создан.
Осталось сохранить настоящий скриншот опубликованного сайта с телефона, уточнить роль
тестировавшего друга и результаты трёх действий, а также лично разобраться в решениях
из обзора кода перед защитой. Не объединяй и не закрывай PR.
