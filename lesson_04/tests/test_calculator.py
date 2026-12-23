import pytest

from app.services.calculator import (
    calculate_average,
    calculate_max,
    calculate_min,
    grade_bounds,
)


@pytest.mark.parametrize(
    ("grades", "expected"), [([5, 4, 5, 3, 5], 4.4), ([5, 4, 4], 4.33)]
)
def test_calculate_average(grades: list[int], expected: float) -> None:
    assert calculate_average(grades) == expected


def test_empty_average() -> None:
    with pytest.raises(ValueError, match="пуст"):
        calculate_average([])


def test_minimum() -> None:
    assert calculate_min([5, 3, 4]) == 3


def test_empty_minimum() -> None:
    with pytest.raises(ValueError, match="пуст"):
        calculate_min([])


def test_maximum() -> None:
    assert calculate_max([3, 5, 4]) == 5


def test_empty_maximum() -> None:
    with pytest.raises(ValueError, match="пуст"):
        calculate_max([])


@pytest.mark.parametrize(
    ("grades", "expected"), [([4, 5, 2, 4], (2, 5)), ([3], (3, 3))]
)
def test_grade_bounds(grades: list[int], expected: tuple[int, int]) -> None:
    assert grade_bounds(grades) == expected


def test_empty_grade_bounds() -> None:
    with pytest.raises(ValueError, match="пуст"):
        grade_bounds([])


def test_grade_outside_range() -> None:
    with pytest.raises(ValueError, match="от 2 до 5"):
        grade_bounds([5, 1])
