Запуск и проверка
=================

Установка
---------

В PowerShell из папки проекта выполните:

.. code-block:: powershell

   py -m venv .venv
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   .\.venv\Scripts\python.exe main.py

Пример результата
-----------------

Для оценок 5, 4, 5, 3 и 5 программа напечатает:

.. code-block:: text

   Средний результат: 4.40
   Минимальная оценка: 3
   Максимальная оценка: 5
   Сохранено в report.txt (строк: 3).

:func:`app.services.calculator.calculate_average` возвращает среднее
с округлением до двух знаков. :func:`app.services.calculator.grade_bounds`
возвращает минимум и максимум именно в таком порядке. Если передать
пустой список, функции вызовут `ValueError`.

:func:`app.services.report_file.save_report` перезаписывает готовый отчёт
в кодировке UTF-8. Родительская папка должна существовать.

Проверки
--------

В активном окружении:

.. code-block:: console

   python -m pytest -v
   mypy app
   ruff check app
