:hide-toc:

Student Tools
=============

.. container:: project-hero

   .. container:: project-eyebrow

      📘 Документация проекта

   Student Tools считает среднюю, минимальную и максимальную оценки и
   сохраняет результат в текстовый отчёт.

   .. container:: project-actions

      :doc:`Запустить пример → <usage>`
      :doc:`Открыть справочник API <api/modules>`

Пример отчёта
-------------

На входе — оценки ``5, 4, 5, 3, 5``. На выходе — три показателя.

.. list-table::
   :header-rows: 1
   :class: project-table

   * - Показатель
     - Результат
   * - Средняя оценка
     - **4.40**
   * - Минимальная оценка
     - **3**
   * - Максимальная оценка
     - **5**

Те же три строки программа сохраняет в ``report.txt`` в кодировке UTF-8.

Функции проекта
---------------

.. container:: project-cards

   .. container:: project-card

      🧮 :func:`Границы оценок <app.services.calculator.grade_bounds>`

      Возвращает минимум и максимум в заданном порядке.

   .. container:: project-card

      📄 :func:`Сохранение отчёта <app.services.report_file.save_report>`

      Записывает текст в UTF-8 и возвращает число строк.

.. toctree::
   :maxdepth: 2
   :hidden:

   Запуск и проверка <usage>
   Справочник API <api/modules>
