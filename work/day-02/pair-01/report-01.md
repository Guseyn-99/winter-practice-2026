# День 2 · Пара 1 · Что фиксирует форма

**Учебный сайт** — https://ga4-analytics-lab-lac.vercel.app/  
**Ресурс и поток GA4** — Winter Post → GA4 Lab, `G-5PZRQ1JZ89`.

## Проверка потока

В Tag Assistant на Home видны тег `G-5PZRQ1JZ89` и сообщение «Глубина прокрутки». GA4 DebugView показал одно событие `scroll` в 12:10:47 15 декабря. Время указано как на экране DebugView.

## Журнал пяти действий

| Действие | Ожидаемое событие | Фактическое наблюдение | Параметры для сверки |
| --- | --- | --- | --- |
| На Home нажать «Открыть GitHub» | `click` | Событие получено в GA4 DebugView в 12:51:36. Значения параметров отдельно не раскрывались | `outbound=true`, `link_domain=github.com`, `link_url` |
| На Home нажать «Скачать материал» | `file_download` | Событие получено в GA4 DebugView в 12:51:45. Значения параметров отдельно не раскрывались | `file_extension=pdf`, `file_name` |
| На Home нажать «Посмотреть программу» | `cta_click` | На опубликованном сайте раскрылась программа. В Tag Assistant зарегистрирован вызов cta_click с обоими параметрами. В GA4 DebugView получен cta_click около 12:39:19. На снимке раскрыто button_name=program, наличие page_section=hero проверено пользователем | `button_name=program`, `page_section=hero` |
| На Contacts нажать «Отправить заявку» с пустыми полями | Браузер блокирует отправку, `generate_lead` не ожидается | На опубликованной странице после нажатия с пустыми полями браузер попросил заполнить обязательное поле. Результат подтверждён пользователем. Отсутствие нового generate_lead в этой попытке отдельно не сверялось | Проверка required сработала. Имя события для пустой попытки отдельно не фиксировалось |
| Заполнить Contacts тестовыми данными и отправить | `generate_lead` | В Tag Assistant на Contacts виден вызов generate_lead с lead_source=contact_form. GA4 DebugView подтвердил получение generate_lead в 12:42:00 и значение contact_form. Перед ним виден form_start в 12:41:55. Получение form_submit в GA4 отдельно не подтверждено | `lead_source=contact_form`. Имя и email в коде события отсутствуют |

На этом этапе событие `generate_lead` подтверждает обработку валидной формы на стороне сайта. Сохранение заявок в Google Таблицы относится ко второй паре.

## Настройки для проверки в GA4

| Название | Область | Параметр события |
| --- | --- | --- |
| Button name | Событие | `button_name` |
| Page section | Событие | `page_section` |

Созданы два специальных параметра с областью «Событие»: Button name → button_name и Page section → page_section. В разделе «Ключевые события» generate_lead отмечен звёздочкой. После настройки пользователь повторно отправил форму Contacts. На снимке списка ключевых событий показано «Поток данных не обнаружен». Получение generate_lead и параметра contact_form отдельно подтверждено ранее в DebugView.

## Снимки для сдачи

![Вызов cta_click с параметрами program и hero в Tag Assistant](screens/cta_click.png)
![Вызов generate_lead с lead_source=contact_form в Tag Assistant](screens/generate_lead.png)

## Получение события формы в GA4

На снимке DebugView ресурса Winter Post видны page_view, scroll, form_start и generate_lead в пределах одной проверки. У generate_lead раскрыт lead_source со значением contact_form. Время указано как на экране DebugView.

![Полученное в GA4 событие generate_lead с параметром contact_form](screens/generate_lead-ga4.png)

## Получение события кнопки в GA4

![Полученное событие cta_click с button_name=program](screens/cta_click-ga4.png)

На снимке параметр page_section свёрнут. Значение hero видно на снимке вызова в Tag Assistant, пользователь дополнительно подтвердил оба значения в GA4.

## Получение автоматических событий

![События click и file_download в GA4 DebugView](screens/click-file_download-ga4.png)

Время указано как на экране DebugView.

## Настройки GA4

![Зарегистрированные параметры Button name и Page section](screens/custom-definitions.png)

![Событие generate_lead отмечено как ключевое](screens/generate_lead-key-event.png)

## Итог

Проверены пять действий. Получение click, file_download, cta_click и generate_lead подтверждено в GA4 DebugView. Параметры кнопки program и hero сверены в Tag Assistant, button_name дополнительно раскрыт в GA4, page_section проверен пользователем. Значение contact_form у generate_lead раскрыто в GA4. При пустых полях браузер показал требование заполнения. Специальные параметры созданы, generate_lead отмечен ключевым. Параметры автоматических click и file_download и отсутствие generate_lead именно в пустой попытке отдельно не зафиксированы.
