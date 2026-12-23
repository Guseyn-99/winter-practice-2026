"""Сохраняет готовый текст отчёта в UTF-8."""

from pathlib import Path


def save_report(report: str, path: Path) -> int:
    """Записывает отчёт с заменой прежнего содержимого файла.

    Args:
        report: Готовый текст. Пустой текст создаёт пустой файл.
        path: Путь в существующей папке. Файл может ещё не существовать.

    Returns:
        Количество строк. Завершающий перевод строки не добавляет строку.

    Raises:
        OSError: Файл нельзя создать или перезаписать, например папка отсутствует.
        UnicodeEncodeError: Текст содержит символ, который нельзя записать в UTF-8.
    """
    path.write_text(report, encoding="utf-8")
    return len(report.splitlines())
