"""Считает показатели по целым оценкам от 2 до 5."""

from statistics import mean


def _validate(grades: list[int]) -> None:
    if not grades:
        raise ValueError("Список оценок пуст.")
    if any(not 2 <= grade <= 5 for grade in grades):
        raise ValueError("Оценки должны быть от 2 до 5.")


def calculate_average(grades: list[int]) -> float:
    """Считает среднюю оценку за набор.

    Args:
        grades: Непустой список оценок от 2 до 5.

    Returns:
        Среднее арифметическое, округлённое до двух знаков после запятой.

    Raises:
        ValueError: Список пуст или содержит оценку вне допустимого диапазона.
    """
    _validate(grades)
    return round(float(mean(grades)), 2)


def calculate_min(grades: list[int]) -> int:
    """Находит наименьшую оценку.

    Args:
        grades: Непустой список оценок от 2 до 5.

    Returns:
        Минимальная оценка из списка.

    Raises:
        ValueError: Список пуст или содержит оценку вне допустимого диапазона.
    """
    return grade_bounds(grades)[0]


def calculate_max(grades: list[int]) -> int:
    """Находит наибольшую оценку.

    Args:
        grades: Непустой список оценок от 2 до 5.

    Returns:
        Максимальная оценка из списка.

    Raises:
        ValueError: Список пуст или содержит оценку вне допустимого диапазона.
    """
    return grade_bounds(grades)[1]


def grade_bounds(grades: list[int]) -> tuple[int, int]:
    """Определяет границы набора оценок.

    Args:
        grades: Непустой список оценок от 2 до 5.

    Returns:
        Пара в порядке (минимум, максимум). Для одной оценки оба числа равны.

    Raises:
        ValueError: Список пуст или содержит оценку вне допустимого диапазона.
    """
    _validate(grades)
    return min(grades), max(grades)
