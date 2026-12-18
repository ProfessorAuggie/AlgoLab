"""Run against the static build in a subdirectory, as on GitHub Pages."""
from browser import run
from home import check_home
from languages import check_languages, check_recovery
from lessons import walk_course
from palette import check_palette
from progress import check_progress
from study import check_tools

if __name__ == "__main__":
    run(check_palette, check_home, walk_course, check_languages, check_recovery, check_tools,
        check_progress, prefix="dist/")
