"""Запускает демонстрационный расчёт оценок и сохраняет отчёт."""

from pathlib import Path

from rich.console import Console

from app.services.calculator import calculate_average, grade_bounds
from app.services.report_file import save_report
from app.utils.formatter import format_report


def main() -> None:
    """Печатает показатели и перезаписывает report.txt в текущей папке.

    Raises:
        OSError: Текущая папка или файл отчёта недоступны для записи.
    """
    grades = [5, 4, 5, 3, 5]
    bounds = grade_bounds(grades)
    report = format_report(calculate_average(grades), bounds)
    path = Path("report.txt")
    lines = save_report(report, path)
    console = Console()
    console.print(report, style="cyan")
    console.print(f"Сохранено в {path} (строк: {lines}).", style="green")


if __name__ == "__main__":
    main()
