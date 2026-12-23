"""Настраивает сборку русскоязычной документации Student Tools."""

from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

project = "Student Tools"
author = "Гусейн Гасанов"
language = "ru"
extensions = ["sphinx.ext.autodoc", "sphinx.ext.napoleon", "sphinx.ext.viewcode"]
napoleon_google_docstring = True
napoleon_numpy_docstring = False
napoleon_use_ivar = True
autodoc_typehints = "description"
autodoc_typehints_description_target = "documented"
nitpick_ignore = [("py:class", "pathlib.Path")]
html_theme = "furo"
html_title = "Student Tools · документация"
html_static_path = ["_static"]
html_css_files = ["project.css"]
html_theme_options = {
    "light_css_variables": {"color-brand-primary": "#245587", "color-brand-content": "#245587"},
    "dark_css_variables": {"color-brand-primary": "#9cc9fa", "color-brand-content": "#9cc9fa"},
}
