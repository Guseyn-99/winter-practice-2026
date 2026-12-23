# Student Tools · Сайт документации

**Гусейн Гасанов** · 11/2-РПО-25/1 · МДК.01.01 · Python 3.10+

Консольная программа считает среднюю, минимальную и максимальную оценки,
выводит результат через Rich и сохраняет три строки в UTF-8.

| Часть проекта | За что отвечает |
| --- | --- |
| [app/main.py](app/main.py) | Собирает и печатает отчёт |
| [app/services/calculator.py](app/services/calculator.py) | Считает среднее и границы, проверяет вход |
| [app/services/report_file.py](app/services/report_file.py) | Сохраняет отчёт и возвращает число строк |
| [app/utils/formatter.py](app/utils/formatter.py) | Форматирует числа и подписи |
| [tests](tests/) | Проверяет расчёты, обработку ошибок, запись файла и запуск |
| [docs/help.txt](docs/help.txt) | Сохранённая справка по двум модулям |

## Запуск в Windows

Откройте PowerShell в папке проекта:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe main.py
```

```text
Средний результат: 4.40
Минимальная оценка: 3
Максимальная оценка: 5
Сохранено в report.txt (строк: 3).
```

Можно также использовать `python -m app.main` из активного окружения.
Файл `report.txt` создаётся в текущей папке и при повторном запуске
перезаписывается. Окружение `.venv` создаётся на каждом компьютере заново,
поскольку содержит локальные пути. Версии зависимостей закреплены в
`requirements.txt`.

## Формат докстрингов

Используется формат Google. Аннотации описывают типы, а докстринги добавляют
ограничения и поведение. `grade_bounds` возвращает пару в порядке
«минимум, максимум» и выдаёт `ValueError` для пустого списка. `save_report`
указывает кодировку UTF-8, перезапись файла и принципы подсчёта строк.

## Проверки

В активном окружении Python:

```text
python -m pytest -v
17 passed

mypy app
Success: no issues found in 7 source files

ruff check app
All checks passed!
```

Проверено в отдельном окружении Python 3.12. Команда
`python -c "import sys; print(sys.executable)"` показывает путь к интерпретатору
текущего окружения. [Задание преподавателя](https://algorthimization-course-vvodnoe.vercel.app/mdk0101-razrabotka-modulei/lessons/04-docstrings-i-dokumentaciya/11-praktika-i-dz.html)

## Документация

Сайт документации собирается из Google-докстрингов через Sphinx с
расширениями autodoc, napoleon и viewcode. Оформление — Furo.

В активном окружении из папки `lesson_08`:

```bash
python -m pip install -r requirements.txt -r docs/requirements.txt
sphinx-apidoc --force --automodule-options members -o docs/source/api app
sphinx-build -M html docs/source docs/build -E -W --keep-going
```

Откройте `docs/build/html/index.html`. Сборка `docs/build/` исключена из Git.

**GitHub Pages.** Workflow `.github/workflows/docs.yml` расположен в корне
репозитория. Источник публикации в **Settings → Pages** — **GitHub Actions**.
Для репозитория `Guseyn-99/winter-practice-2026` ожидаемый адрес после первого
успешного запуска — <https://guseyn-99.github.io/winter-practice-2026/>.
Публикация ещё не выполнена.
