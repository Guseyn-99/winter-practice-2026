Запуск и проверка
=================

Что понадобится
---------------

* Python 3.10 или новее.
* PowerShell, открытый в папке ``lesson_08``.

1. Установи и запусти
---------------------

.. code-block:: powershell

   py -m venv .venv
   .\.venv\Scripts\python.exe -m pip install -r requirements.txt
   .\.venv\Scripts\python.exe main.py

2. Сверь результат
------------------

.. code-block:: text

   Средний результат: 4.40
   Минимальная оценка: 3
   Максимальная оценка: 5
   Сохранено в report.txt (строк: 3).

.. tip::

   📄 Файл ``report.txt`` появится в папке запуска. Повторный запуск
   перезапишет его в UTF-8.

3. Проверь проект
-----------------

.. code-block:: powershell

   .\.venv\Scripts\python.exe -m pytest -v
   .\.venv\Scripts\python.exe -m mypy app
   .\.venv\Scripts\python.exe -m ruff check app

.. list-table::
   :header-rows: 1
   :class: project-table

   * - Инструмент
     - Что проверяет
     - Ожидаемый результат
   * - pytest
     - Расчёты и запись файла
     - 17 passed
   * - mypy
     - Аннотации типов
     - Success
   * - Ruff
     - Докстринги
     - All checks passed!

Какие функции выполняют работу
------------------------------

.. list-table::
   :header-rows: 1
   :class: project-table

   * - Функция
     - Что делает
   * - :func:`~app.services.calculator.calculate_average`
     - Возвращает среднее с точностью до двух знаков.
   * - :func:`~app.services.calculator.grade_bounds`
     - Возвращает пару в порядке «минимум, максимум».
   * - :func:`~app.services.report_file.save_report`
     - Записывает отчёт и возвращает число строк.

.. note::

   Пустой список оценок вызывает ``ValueError``. Для сохранения отчёта
   папка должна существовать.
