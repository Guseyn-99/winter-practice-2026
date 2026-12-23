"""Показывает, где Python выделил память при создании списка строк."""

import argparse
import linecache
from pathlib import Path
import tracemalloc

DEFAULT_COUNT = 20_000
SOURCE_FILE = str(Path(__file__).resolve())


def format_memory(size: int, *, signed: bool = False) -> str:
    """Форматирует число байтов в КиБ с двумя знаками после точки."""
    value = size / 1024
    return f"{value:+.2f} КиБ" if signed else f"{value:.2f} КиБ"


def show_difference(
    before: tracemalloc.Snapshot, after: tracemalloc.Snapshot, title: str
) -> None:
    """Печатает до пяти изменений в этом файле по модулю разницы."""
    project_only = [tracemalloc.Filter(True, SOURCE_FILE)]
    initial = before.filter_traces(project_only)
    final = after.filter_traces(project_only)
    changed = [
        item for item in final.compare_to(initial, "lineno") if item.size_diff
    ]

    print(f"\n{title}")
    for item in changed[:5]:
        location = item.traceback[0]
        code = linecache.getline(location.filename, location.lineno).strip()
        print(f"  {Path(location.filename).name}:{location.lineno}  "
              f"{format_memory(item.size_diff, signed=True):>14}  "
              f"блоков {item.count_diff:+d}")
        print(f"    {code}")
    if not changed:
        print("  Изменений по строкам проекта нет.")


def run_experiment(count: int) -> None:
    """Сравнивает снимки до создания списка, после него и после удаления."""
    tracemalloc.start()
    try:
        before = tracemalloc.take_snapshot()
        records = [f"record-{i:08d}" for i in range(count)]
        after = tracemalloc.take_snapshot()
        current, peak = tracemalloc.get_traced_memory()
        created = len(records)
        del records
        after_delete = tracemalloc.take_snapshot()
    finally:
        tracemalloc.stop()

    print("Куда ушла память · tracemalloc")
    print(f"Создано разных строк: {created}")
    print(f"Текущий объём трассируемой памяти: {format_memory(current)}")
    print(f"Пик трассируемой памяти:           {format_memory(peak)}")
    show_difference(before, after, "Снимок после создания минус исходный")
    show_difference(after, after_delete, "После удаления списка")


def main() -> None:
    """Запускает сравнение для размера списка из аргумента команды."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--count", type=int, default=DEFAULT_COUNT,
                        help="положительное число строк (по умолчанию: 20000)")
    args = parser.parse_args()
    if args.count < 1:
        parser.error("--count должен быть больше нуля")
    run_experiment(args.count)


if __name__ == "__main__":
    main()
