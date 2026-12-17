import { renderExercises, readScores } from "./exercises.js";
import { studyLabel } from "./study-strings.js";

export function renderStudy(root, context) {
  const { lang, translate, section } = context;
  const t = (key, args, id = null) =>
    studyLabel(lang, key) ?? translate(key, args, id);
  if (section === "practice" || section === "challenges")
    return renderExercises(root, { ...context, translate: t });
  renderLibrary(root, context, t);
}

function meter(done, total) {
  return `<span class="meter" aria-hidden="true"><span style="width:${(100 * done) / total}%"></span></span>`;
}

function summary(context, t) {
  const { lessons, isDone, icon } = context;
  const ids = Object.keys(lessons);
  const done = ids.filter(isDone).length;
  const stats = ["practice", "challenges"].map((section) => {
    const scores = Object.values(readScores(section));
    const rounds = scores.reduce((total, entry) => total + entry.rounds, 0);
    const best = Math.max(
      0,
      ...scores.map((entry) => entry.best / entry.total),
    );
    return `<a href="#/${section}" class="study__stat panel">
      <span>${icon(section === "practice" ? "code" : "trophy")}${t(section === "practice" ? "Practice" : "Challenges")}</span>
      <b>${rounds ? Math.round(best * 100) + "%" : "—"}</b>
      <small>${t("Best score")} · ${t("Rounds")} ${rounds}</small>
    </a>`;
  });
  return `<div class="study__stats">
    <div class="study__stat panel">
      <span>${icon("fileCheck")}${t("Completed")}</span>
      <b dir="ltr">${done} / ${ids.length}</b>${meter(done, ids.length)}
    </div>
    ${stats.join("")}
  </div>`;
}

function progressRow(lesson, status, position, t, icon) {
  const done = status === "Completed";
  const step = done ? 1 : position + 1;
  const text =
    status === "In progress"
      ? t("Step {n} of {total}", { n: step, total: lesson.steps.length })
      : t(status);
  return `<a class="study__row${done ? " is-done" : ""}" href="#/${lesson.id}/${step}">
    ${icon(done ? "fileCheck" : "file")}<span>${lesson.title}</span>
    <small>${text}</small>${icon("chevronRight")}
  </a>`;
}

// Summaries and code use the same lesson records as the interactive scenes.
function sheet(lesson, t, icon) {
  const { id, title, steps, cards } = lesson;
  const last = steps.at(-1);
  const takeaway = last.note ?? { title: last.label, text: last.body.at(-1) };
  const source = cards.find((card) => card.source)?.source;
  const article = document.createElement("article");
  article.className = "study__sheet";
  article.innerHTML = `<div class="study__title">
      <h3><a href="#/${id}/1">${title}</a></h3>
      <a class="study__actions" href="#/${id}/1">${t("Review")} ${icon("arrowRight")}</a>
    </div>
    <p>${steps[0].body[0]}</p>
    <p><strong>${takeaway.title}</strong> · ${takeaway.text}</p>
    ${source ? `<details><summary>${t("Pseudocode")}</summary><pre dir="ltr"><code></code></pre></details>` : ""}`;
  if (source) {
    article.querySelector("code").textContent = source
      .trim()
      .split("\n")
      .map((line) => line.match(/^\s*/)[0] + t(line.trim(), null, id))
      .join("\n");
  }
  return article;
}

function renderLibrary(root, context, t) {
  const { section, chapters, lessons, isDone, icon, positions } = context;
  const progress = section === "progress";
  const filters = progress
    ? ["All lessons", "In progress", "Completed", "Not started"]
    : [];
  root.innerHTML = `
    ${progress ? summary(context, t) : ""}
    <div class="study__tools">
      <input type="search" aria-label="${t("Filter lessons")}" placeholder="${t("Filter lessons")}">
      <select aria-label="${t("Course")}" data-chapter-filter>
        <option value="">${t("All chapters")}</option>
        ${chapters.map((chapter, i) => `<option value="${i}">${t(chapter.title)}</option>`).join("")}
      </select>
      ${
        progress
          ? `<select aria-label="${t("Progress")}" data-status-filter>
        ${filters.map((filter) => `<option value="${filter}">${t(filter)}</option>`).join("")}
      </select>`
          : `<button class="btn" type="button" data-print>${t("Print")}</button>`
      }
      <output aria-live="polite"></output>
    </div>
    <div class="study__results"></div>`;
  const search = root.querySelector("input");
  const chapterFilter = root.querySelector("[data-chapter-filter]");
  const statusFilter = root.querySelector("[data-status-filter]");
  const results = root.querySelector(".study__results");
  const fold = (value) =>
    value
      .toLocaleLowerCase(context.lang)
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
  const groups = chapters.map(({ title, lessons: items }, i) => {
    const group = document.createElement("section");
    group.className = "study__chapter card";
    const count = items.filter((item) => isDone(item.id)).length;
    group.innerHTML = `<header class="study__title">
      <span class="eyebrow">${String(i + 1).padStart(2, "0")}</span>
      <h2>${t(title)}</h2>
      ${progress ? `${meter(count, items.length)}<small dir="ltr">${count} / ${items.length}</small>` : ""}
    </header>`;
    const rows = items.map(({ id }) => {
      const lesson = lessons[id];
      const status = isDone(id)
        ? "Completed"
        : positions.has(id)
          ? "In progress"
          : "Not started";
      const position = Math.min(
        positions.get(id) ?? 0,
        lesson.steps.length - 1,
      );
      if (progress)
        group.insertAdjacentHTML(
          "beforeend",
          progressRow(lesson, status, position, t, icon),
        );
      else group.append(sheet(lesson, t, icon));
      const row = group.lastElementChild;
      return {
        row,
        status,
        terms: fold(
          t(title) + " " + (progress ? lesson.title : row.textContent),
        ),
      };
    });
    results.append(group);
    return { group, rows };
  });
  function update() {
    const query = fold(search.value.trim());
    let count = 0;
    groups.forEach(({ group, rows }, i) => {
      const chapter =
        chapterFilter.value === "" || chapterFilter.value === String(i);
      const before = count;
      for (const { row, status, terms } of rows) {
        const matches =
          !statusFilter ||
          statusFilter.selectedIndex === 0 ||
          statusFilter.value === status;
        row.hidden = !(chapter && matches && terms.includes(query));
        if (!row.hidden) count++;
      }
      group.hidden = before === count;
    });
    root.querySelector("output").textContent = t("{n} lessons", { n: count });
    results.querySelector(".study__empty")?.remove();
    if (!count) {
      const empty = document.createElement("p");
      empty.className = "study__empty";
      empty.textContent = search.value.trim()
        ? t("Nothing matches “{query}”.", { query: search.value.trim() })
        : t("{n} lessons", { n: 0 });
      results.append(empty);
    }
  }
  root.querySelector(".study__tools").addEventListener("input", update);
  root
    .querySelector("[data-print]")
    ?.addEventListener("click", () => window.print());
  update();
}
