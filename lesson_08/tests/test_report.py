from pathlib import Path

import pytest

from app.main import main
from app.services.report_file import save_report
from app.utils.formatter import format_report


def test_format_report() -> None:
    assert format_report(4.4, (3, 5)).splitlines() == [
        "Средний результат: 4.40",
        "Минимальная оценка: 3",
        "Максимальная оценка: 5",
    ]


def test_save_new_report(tmp_path: Path) -> None:
    target = tmp_path / "report.txt"
    report = "Строка один\nСтрока два\n"
    assert save_report(report, target) == 2
    assert target.read_text(encoding="utf-8") == report


def test_overwrite_report(tmp_path: Path) -> None:
    target = tmp_path / "report.txt"
    target.write_text("Предыдущий отчёт", encoding="utf-8")
    assert save_report("Новый отчёт", target) == 1
    assert target.read_text(encoding="utf-8") == "Новый отчёт"


def test_empty_report(tmp_path: Path) -> None:
    target = tmp_path / "report.txt"
    assert save_report("", target) == 0
    assert target.read_bytes() == b""


def test_missing_parent(tmp_path: Path) -> None:
    with pytest.raises(FileNotFoundError):
        save_report("Отчёт", tmp_path / "missing" / "report.txt")


def test_main_creates_report(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    monkeypatch.chdir(tmp_path)
    main()
    assert "Средний результат: 4.40" in capsys.readouterr().out
    assert (tmp_path / "report.txt").read_text(encoding="utf-8") == format_report(4.4, (3, 5))
