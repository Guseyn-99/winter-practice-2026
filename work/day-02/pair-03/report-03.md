# День 2 · Пара 3 · От комментария до заявки

В учебном Instagram опубликован пост «Как начать изучать backend» с предложением написать **ГАЙД**. Страница материала и форма опубликованы на Vercel.

![Публикация в учебном профиле](screens/instagram-post.webp)

## Схема автоматизации

План сценария: комментарий **ГАЙД** под выбранным постом → ответ «Проверьте Direct — там будет ссылка на материал» → сообщение в Direct «Привет! Вот чек-лист „Как начать изучать backend“» → кнопка **«Получить материал»** → переход на чек-лист с UTM → форма → запись в Google Sheets.

ManyChat не завершил подключение учебного профиля. При попытке через Meta Business Suite Facebook также выдал ошибку создания Страницы. Сценарий описан как макет. Автоматический ответ на комментарий и доставка в Direct не проверены. Ссылки открывались вручную.

![Ошибка подключения в ManyChat](screens/manychat-connection.webp)

## Проверка UTM

| Параметр | Страница материала | Форма | Реестр |
| --- | --- | --- | --- |
| `utm_source` | `instagram` | `instagram` | `instagram` |
| `utm_medium` | `social` | `social` | `social` |
| `utm_campaign` | `backend_guide` | `backend_guide` | `backend_guide` |
| `utm_content` | `reel01` | `reel01` | Поле отсутствует в схеме |

1. Полный набор меток: [материал](https://ga4-analytics-lab-lac.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01) → [форма](https://ga4-analytics-lab-lac.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01). Строка «Тест Instagram» сохранилась с кампанией `backend_guide`.
2. Контроль без кампании: [материал](https://ga4-analytics-lab-lac.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_content=reel01) → [форма](https://ga4-analytics-lab-lac.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_content=reel01). Строка «Тест без кампании» сохранилась с `not_set`. Источник, канал и `reel01` остались в URL формы.

![Две заявки с кампанией и без неё](screens/utm-leads.webp)

Обе записи подтверждены в реестре. События `cta_click` и `generate_lead` в GA4 для этих проходов отдельно не зафиксированы.
