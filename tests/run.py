"""Run against the static build in a subdirectory, as on GitHub Pages."""
from browser import run
from languages import check_languages, check_recovery
from lessons import walk_course
from study import check_tools

if __name__ == "__main__":
    run(walk_course, check_languages, check_recovery, check_tools, prefix="dist/")
