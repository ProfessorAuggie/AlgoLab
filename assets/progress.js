import { readScores } from "./exercises.js";
import { localDay } from "./progress-store.js";

const pad = (n) => String(n).padStart(2, "0");
const percent = (a, b) => (b ? (a / b) * 100 : 0);

function overview(groups, t) {
  const completed = groups.reduce((count, g) => count + g.completed, 0);
  const started = groups.reduce((count, g) => count + g.started, 0);
  const total = groups.reduce((count, g) => count + g.total, 0);
  const completeShare = percent(completed, total);
  const categories = [
    ["Completed", "done", completed],
    ["In progress", "started", started],
    ["Not started", "remaining", total - completed - started],
  ];
  return `<section class="panel progress-overview">
    <h2>${t("Course progress")}</h2>
    <div class="progress-breakdown">
      <div class="progress-ring" data-progress-ring data-completed="${completed}" data-started="${started}" data-total="${total}"
          style="--done:${completeShare}%;--visited:${percent(completed + started, total)}%">
        <strong dir="ltr">${Math.round(completeShare)}%</strong>
        <small dir="ltr">${completed} / ${total}</small>
        <span class="sr-only">${t("Completed")}</span>
      </div>
      <div class="progress-legend">
        ${categories
          .map(
            ([status, kind, count]) => `
          <button type="button" data-progress-status="${status}" aria-pressed="false">
            <span class="progress-key is-${kind}"></span>${t(status)} <b>${count}</b>
          </button>`,
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

function scores(context, t) {
  const { icon } = context;
  return `<div class="study__stats progress-scores">${["practice", "challenges"]
    .map((section) => {
      const practice = section === "practice";
      const scores = Object.values(readScores(section));
      const rounds = scores.reduce((total, entry) => total + entry.rounds, 0);
      const best = Math.round(
        100 * Math.max(0, ...scores.map((entry) => entry.best / entry.total)),
      );
      return `<a class="study__stat panel" href="#/${section}">
      <span>${icon(practice ? "code" : "trophy")}${t(practice ? "Practice" : "Challenges")}</span>
      <b dir="ltr">${rounds ? best + "%" : "—"}</b>
      <small>${t("Best score")} · ${t("Rounds")} ${rounds}</small>
      <span class="meter" aria-hidden="true"><span style="width:${best}%"></span></span>
    </a>`;
    })
    .join("")}</div>`;
}

function axis(max) {
  return `<div class="progress-axis" aria-hidden="true">
    ${[1, 0.5, 0].map((n) => `<span style="bottom:${n * 100}%">${n * max}</span>`).join("")}
  </div>`;
}

// Each block stands for one lesson, so chapters of different sizes remain comparable.
function chapterGraph(groups, t) {
  const max = Math.ceil(Math.max(...groups.map((g) => g.total)) / 2) * 2;
  return `<div class="progress-plot" style="--max:${max}">
    ${axis(max)}
    ${groups
      .map(({ title, completed, started, total }, i) => {
        const label = `${title} · ${t("Completed")} ${completed} / ${total} · ${t("In progress")} ${started}`;
        return `<button type="button" class="progress-column" aria-label="${label}" data-progress-chapter="${i}"
          data-completed="${completed}" data-started="${started}" aria-pressed="false">
          ${Array.from({ length: total }, (_, j) => `<span class="progress-block is-${j < completed ? "done" : j < completed + started ? "started" : "remaining"}"></span>`).join("")}
          <span class="progress-tick" dir="ltr">${pad(i + 1)}</span>
        </button>`;
      })
      .join("")}
  </div><div class="progress-caption" data-chapter-details></div>`;
}

function weeklyGraph({ completedOn, lang }, t) {
  const end = new Date();
  const dates = [...completedOn.values()];
  const weekday = new Intl.DateTimeFormat(lang, { weekday: "short" });
  const fullDate = new Intl.DateTimeFormat(lang, { dateStyle: "long" });
  const range = new Intl.DateTimeFormat(lang, {
    month: "short",
    day: "numeric",
  });
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(
      end.getFullYear(),
      end.getMonth(),
      end.getDate() - 6 + i,
    );
    const key = localDay(date);
    return { date, key, count: dates.filter((d) => d === key).length };
  });
  const datesInstead = days.some(({ date }) => weekday.format(date).length > 4);
  const max = Math.max(2, ...days.map((d) => Math.ceil(d.count / 2) * 2));
  const sum = days.reduce((n, day) => n + day.count, 0);
  const label = t("Lessons completed");
  return `<div class="progress-plot progress-week">
    ${axis(max)}
    ${days
      .map(
        ({ date, key, count }) => `
      <div class="progress-column" data-progress-day="${key}" data-count="${count}" title="${fullDate.format(date)} · ${label} ${count}">
        <span class="progress-day-bar" style="height:${percent(count, max)}%"><b>${count}</b></span>
        <time class="progress-tick" datetime="${key}">${datesInstead ? date.getDate() : weekday.format(date)}</time>
      </div>`,
      )
      .join("")}
  </div>
  <div class="progress-caption">${dates.length ? `<strong>${label} · ${sum}</strong><span>${range.format(days[0].date)} – ${range.format(end)}</span>` : t("Daily totals start when you complete your next lesson.")}</div>`;
}

function setupReset(root, context, t) {
  const head = root.parentElement.querySelector(".study__head");
  const description = t(
    "This clears completed lessons, saved steps, activity, and quiz scores in this browser. Your language and appearance settings stay the same. This cannot be undone.",
  );
  head
    .querySelector(".study__resume")
    .insertAdjacentHTML(
      "beforebegin",
      `<button type="button" class="btn progress-reset" data-progress-reset aria-haspopup="dialog">${context.icon("reset")} ${t("Reset progress")}</button>`,
    );
  root.insertAdjacentHTML(
    "beforeend",
    `<dialog class="progress-dialog" data-reset-dialog aria-labelledby="reset-title" aria-describedby="reset-description">
    <h2 id="reset-title">${context.icon("alert")} ${t("Reset all progress?")}</h2>
    <p id="reset-description">${description}</p>
    <div>
      <button type="button" data-reset-cancel class="btn" autofocus>${t("Cancel")}</button>
      <button type="button" data-reset-confirm class="btn btn--primary">${t("Reset progress")}</button>
    </div>
  </dialog>`,
  );
  const modal = root.querySelector("[data-reset-dialog]");
  head.querySelector("[data-progress-reset]").onclick = () => modal.showModal();
  modal.querySelector("[data-reset-cancel]").onclick = () => modal.close();
  modal.querySelector("[data-reset-confirm]").onclick = () => {
    modal.close();
    const cleared = context.resetProgress();
    context.notify(
      t(
        cleared
          ? "Progress reset."
          : "Reset failed. Check your browser storage and try again.",
      ),
    );
  };
  return () => {
    if (modal.open) modal.close();
  };
}

export function mountProgress(root, context, t) {
  const chart = root.querySelector("[data-progress-graphs]");
  const chapter = root.querySelector("[data-chapter-filter]");
  const status = root.querySelector("[data-status-filter]");
  const closeDialog = setupReset(root, context, t);
  let week = false;
  let groups, preferred;

  function draw() {
    groups = context.chapters.map(({ title, lessons }) => ({
      title: t(title),
      total: lessons.length,
      completed: lessons.filter(({ id }) => context.isDone(id)).length,
      started: lessons.filter(
        ({ id }) => !context.isDone(id) && context.positions.has(id),
      ).length,
    }));
    const last = context.getRecent();
    preferred = Math.max(
      0,
      context.chapters.findIndex((c) =>
        c.lessons.some((l) => l.id === last?.id),
      ),
    );
    chart.innerHTML = `<div class="progress-charts">
        ${overview(groups, t)}
        <section class="panel progress-detail">
          <header>
            <h2>${t("Lessons")}</h2>
            <div class="progress-toggle">
              <button type="button" data-chart="chapters">${t("By chapter")}</button>
              <button type="button" data-chart="week">${t("Last 7 days")}</button>
            </div>
          </header>
          <div data-plot></div>
        </section>
      </div>${scores(context, t)}`;
    drawPlot();
  }
  function drawPlot() {
    for (const tab of chart.querySelectorAll("[data-chart]"))
      tab.setAttribute(
        "aria-pressed",
        String((tab.dataset.chart === "week") === week),
      );
    chart.querySelector("[data-plot]").innerHTML = week
      ? weeklyGraph(context, t)
      : chapterGraph(groups, t);
    syncFilters();
  }
  function describe(index) {
    if (week) return;
    const i = Number(index ?? (chapter.value || preferred));
    const { title, completed, total, started } = groups[i];
    chart.querySelector("[data-chapter-details]").innerHTML =
      `<strong>${pad(i + 1)} · ${title}</strong><span>${t("Completed")} <bdi>${completed}/${total}</bdi> · ${t("In progress")} ${started}</span>`;
  }
  function syncFilters() {
    for (const item of chart.querySelectorAll("[data-progress-status]"))
      item.setAttribute(
        "aria-pressed",
        String(item.dataset.progressStatus === status.value),
      );
    for (const bar of chart.querySelectorAll("[data-progress-chapter]"))
      bar.setAttribute(
        "aria-pressed",
        String(bar.dataset.progressChapter === chapter.value),
      );
    describe();
  }
  chart.onclick = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.chart) {
      week = button.dataset.chart === "week";
      drawPlot();
      return;
    }
    const filter = button.hasAttribute("data-progress-status")
      ? status
      : chapter;
    const value =
      button.dataset.progressStatus ?? button.dataset.progressChapter;
    filter.value = filter.value === value ? filter.options[0].value : value;
    filter.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const showChapter = (event) => {
    const bar = event.target.closest("[data-progress-chapter]");
    if (bar) describe(bar.dataset.progressChapter);
  };
  chart.addEventListener("focusin", showChapter);
  chart.addEventListener("focusout", () => describe());
  chart.onpointerover = showChapter;
  chart.onpointerleave = () => describe();
  draw();
  return { draw, syncFilters, closeDialog };
}
