# День 2 · Пара 3 · От комментария до заявки

На учебном аккаунте Instagram опубликован пост «Как начать изучать backend». ManyChat ответил на тестовый комментарий **ГАЙД**, отправил два сообщения в Direct, а кнопка во втором сообщении открыла чек-лист. Передачу меток до формы и сохранение заявок проверили отдельными проходами.

## 1. Как настроен ManyChat

| Шаг | Что происходит |
| --- | --- |
| Комментарий | Под выбранным постом пользователь пишет **ГАЙД**. |
| Публичный ответ | ManyChat отвечает под комментарием. В тесте появился ответ «Чек-лист ждёт тебя в личных сообщениях». |
| Первое сообщение | В Direct приходит приглашение с кнопкой **«Получить чек-лист»**. |
| Второе сообщение | После нажатия приходит кнопка **«Открыть чек-лист»**, ведущая на [страницу материала с UTM](https://ga4-analytics-lab-lac.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01). |

Во время первой настройки ManyChat не подключился. После повторной авторизации через Meta учебный профиль подключился, сценарий был активирован и отработал на реальном комментарии с другого аккаунта.

<details>
<summary>Настройка сценария и результат в Instagram</summary>

![Предпросмотр сценария ManyChat](screens/manychat-preview.webp)

![Публикация, комментарий ГАЙД и автоматический ответ](screens/instagram-comment-reply.webp)

![Реальная переписка в Direct с обеими кнопками](screens/instagram-direct.webp)

![Чек-лист открыт во встроенном браузере Instagram](screens/guide-from-instagram.webp)

</details>

## 2. Какие метки дошли до формы и реестра

| Метка | Страница материала | Форма | Реестр |
| --- | --- | --- | --- |
| `utm_source` | `instagram` | `instagram` | `instagram` |
| `utm_medium` | `social` | `social` | `social` |
| `utm_campaign` | `backend_guide` | `backend_guide` | `backend_guide` |
| `utm_content` | `reel01` | `reel01` | Поле отсутствует в схеме |

- **Полный адрес:** [материал](https://ga4-analytics-lab-lac.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01) → [форма](https://ga4-analytics-lab-lac.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_campaign=backend_guide&utm_content=reel01). Заявка «Тест Instagram» сохранилась с `instagram / social / backend_guide`.
- **Контроль без кампании:** [материал](https://ga4-analytics-lab-lac.vercel.app/guide.html?utm_source=instagram&utm_medium=social&utm_content=reel01) → [форма](https://ga4-analytics-lab-lac.vercel.app/contacts.html?utm_source=instagram&utm_medium=social&utm_content=reel01). Заявка «Тест без кампании» сохранилась с `instagram / social / not_set`. Остальные три метки дошли до формы.

![Две тестовые заявки в реестре](screens/utm-leads.webp)

Обе заявки отправлены при ручной проверке ссылок. Тест через Direct подтвердил выдачу ссылки и открытие материала. События `cta_click` и `generate_lead` в GA4 для этих проходов отдельно не зафиксированы.
