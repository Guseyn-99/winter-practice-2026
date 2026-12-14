# Зимняя академия · День 01 · Пара 04

**Результат проверки**  
Первичный Production-деплой коммита `51af606` получил статус Ready. После добавления тега коммит `170f14f` из ветки `main` получил Ready и стал текущим Production-деплоем. На его постоянном домене проверены Home, About и Contacts. На каждой опубликованной странице ID `G-5PZRQ1JZ89` совпадает в адресе `gtag/js` и команде `config`. В карточке веб-потока GA4 Lab указан постоянный Production URL. События `page_view` от всех трёх страниц видны в Realtime. В Network проверен запрос просмотра Contacts с правильным ID.

**Репозиторий сайта на GitHub**  
https://github.com/Guseyn-99/ga4-analytics-lab

**Production URL**  
https://ga4-analytics-lab-lac.vercel.app

**Ссылки на опубликованный сайт**

- Telegram — `https://ga4-analytics-lab-lac.vercel.app/?utm_source=telegram&utm_medium=social&utm_campaign=winter_post`
- VK — `https://ga4-analytics-lab-lac.vercel.app/?utm_source=vk&utm_medium=social&utm_campaign=winter_post`

| Страница | Путь | Сверка тега | Наблюдение в Network | Просмотры в Realtime |
| --- | --- | --- | --- | ---: |
| Home | `/` и `/index.html` | `G-5PZRQ1JZ89` в загрузчике и команде `config` | Отдельный запрос страницы не сверен по параметрам | 3 |
| About | `/about.html` | `G-5PZRQ1JZ89` в загрузчике и команде `config` | В запросе Contacts указан в `dr` как предыдущая страница | 2 |
| Contacts | `/contacts.html` | `G-5PZRQ1JZ89` в загрузчике и команде `config` | `g/collect`, статус 204, `tid=G-5PZRQ1JZ89`, `en=page_view`, `dl=https://ga4-analytics-lab-lac.vercel.app/contacts.html` | 2 |

В сетевом журнале тестового перехода четыре обращения к `g/collect` получили HTTP 204. Имя события и адрес страницы отдельно подтверждены для Contacts. Статус загрузки `gtag/js` в журнале отдельно не зафиксирован.

**Что увидели в Realtime?**  
На снимках от 14 декабря 2026 года, сделанных примерно в 23:27 МСК, в ресурсе Winter Post видно два активных пользователя за последние 30 минут и одного за последние пять минут. У `page_view` указано семь событий. Сумма просмотров страниц совпала с числом событий: **3 + 2 + 2 = 7**. Это данные за окно отчёта, включающее повторные просмотры.

**Что показала проверка до и после исправления ссылки VK?**  
На опубликованном сайте проверены два входа на Home по ссылкам выше. В первой ссылке значение `utm_source=telegram` верно для Telegram, но ошибочно для объявления VK. После замены на `utm_source=vk` в адресе открытой страницы отображается `vk`. В обоих случаях `utm_medium=social` и `utm_campaign=winter_post` одинаковы. В карточке источника на предоставленном снимке Realtime данных нет, поэтому отдельно подтвердить атрибуцию этих переходов в GA4 по снимкам нельзя.

## Карточка веб-потока

![Веб-поток GA4 Lab с Production URL и Measurement ID](screens/03-ga4-stream.png)

## Снимки проверки

- [Текущий Production-деплой с тегом, Ready, коммит 170f14f](screens/01-vercel-deployment.png)
- [Сайт на постоянном адресе при первом деплое](screens/02-site-production.png)
- [Google tag в index.html, коммит с тегом 170f14f](screens/04-google-tag-code.png)
- [Активные пользователи в Realtime](screens/05-ga4-realtime-user.png)
- [Событие page_view и просмотры трёх страниц](screens/06-ga4-page-view.png)
