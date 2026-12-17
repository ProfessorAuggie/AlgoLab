import { homeStrings } from "./home-strings.js";
import { chapterArt, illustrationDefs } from "./home-art.js";
import { mountDemo } from "./home-sort.js";

const twoDigits = (n) => String(n).padStart(2, "0");
const paths = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  arrow: '<path d="M5.5 18.5 18 6M6.5 6H18v11.5"/>',
};
function symbol(name) {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
}

let layout = "grid";
try {
  if (localStorage.getItem("dsalgolab:layout") === "list") layout = "list";
} catch {}

export function renderHome(container, options) {
  const {
    chapters,
    icon,
    translate: t,
    isDone,
    getRecent,
    positions,
    language,
    learnLink,
  } = options;
  const copy = homeStrings(language);
  const root = document.createElement("div");
  root.className = "home";
  const count = (n) => (n === 1 ? copy.lesson : t("{n} lessons", { n }));
  const cards = chapters.map(({ title }, i) => {
    return `<button class="home-chapter card" data-home-chapter="${i}" aria-haspopup="dialog" type="button">
      <span class="home-index">${twoDigits(i + 1)}</span>
      ${chapterArt(i)}
      <span class="home-chapter-info">
        <strong>${t(title)}</strong>
        <span class="home-count"></span>
      </span>
      <span class="home-go">${symbol("arrow")}</span>
      <span class="home-meter"></span>
    </button>`;
  });
  root.innerHTML = `
    ${illustrationDefs}
    <section class="home-hero" aria-labelledby="home-heading">
      <div class="home-copy">
        <h1 id="home-heading">
          <span>${copy.title[0]}</span>
          <span>${copy.title[1]}</span>
          <span class="home-accent">${copy.title[2]}<svg viewBox="0 0 410 22" preserveAspectRatio="none" aria-hidden="true"><path d="M2 16C78 -1 281 -6 406 13Q413 15 405 17C292 6 123 5 8 21Q-1 22 2 16Z"/></svg></span>
        </h1>
        <p>${copy.description}</p>
        <div class="home-actions">
          <a class="btn btn--primary home-start"><span></span>${icon("arrowRight")}</a>
          <button type="button" class="btn home-browse">${copy.browse} ${symbol("down")}</button>
        </div>
        <a class="home-recent" hidden>${icon("book")} <span></span></a>
      </div>
      <div class="home-demo"></div>
    </section>
    <section class="home-catalog" aria-labelledby="home-chapters-heading">
      <header class="home-catalog-head">
        <h2 id="home-chapters-heading" tabindex="-1">${copy.chapters} <span>${chapters.length}</span></h2>
        <div class="home-layout">
          ${["grid", "list"].map((mode) => `<button type="button" data-view="${mode}" aria-label="${copy[mode]}" title="${copy[mode]}" aria-pressed="${layout === mode}">${symbol(mode)}</button>`).join("")}
        </div>
      </header>
      <div class="home-chapters" data-layout="${layout}">${cards.join("")}</div>
    </section>
    <dialog class="home-dialog" aria-labelledby="dialog-title"></dialog>`;
  container.append(root);

  const dialog = root.querySelector("dialog");
  function updateProgress() {
    if (dialog.open) {
      const list = dialog.querySelector("ol");
      const top = list.scrollTop;
      const active = [...dialog.querySelectorAll("button,a")].indexOf(
        document.activeElement,
      );
      openChapter(Number(dialog.dataset.chapter));
      dialog.querySelector("ol").scrollTop = top;
      dialog
        .querySelectorAll("button,a")
        [active]?.focus({ preventScroll: true });
    }
    const recent = getRecent();
    const start = root.querySelector(".home-start");
    const link = root.querySelector(".home-recent");
    start.href = link.href = learnLink();
    start.querySelector("span").textContent = recent ? copy.resume : copy.start;
    link.hidden = !recent;
    if (recent) {
      const lesson = chapters
        .flatMap((c) => c.lessons)
        .find((l) => l.id === recent.id);
      link.querySelector("span").textContent =
        `${t(lesson.title)} · ${t("Step")} ${recent.step + 1}`;
    }
    root.querySelectorAll("[data-home-chapter]").forEach((card, i) => {
      const { lessons } = chapters[i];
      const completed = lessons.filter((l) => isDone(l.id)).length;
      card.querySelector(".home-count").textContent = completed
        ? t("{done}/{total} done", { done: completed, total: lessons.length })
        : count(lessons.length);
      card.querySelector(".home-meter").style.width =
        (100 * completed) / lessons.length + "%";
      card.querySelector(".home-go").innerHTML =
        completed === lessons.length ? icon("check") : symbol("arrow");
    });
  }
  updateProgress();
  container.addEventListener("progresschange", updateProgress);

  function openChapter(i) {
    const { title, lessons } = chapters[i];
    dialog.dataset.chapter = i;
    dialog.innerHTML = `
      <header>
        ${chapterArt(i)}
        <div>
          <span class="eyebrow">${copy.chapter} ${twoDigits(i + 1)}</span>
          <h2 id="dialog-title">${t(title)}</h2>
        </div>
        <button class="home-close" type="button" aria-label="${copy.close}">${symbol("close")}</button>
      </header>
      <ol>${lessons
        .map((lesson, number) => {
          const done = isDone(lesson.id);
          const step = done ? 1 : (positions.get(lesson.id) ?? 0) + 1;
          return `<li><a href="#/${lesson.id}/${step}">
          <span class="home-num">${done ? icon("check") : twoDigits(number + 1)}</span>
          <b>${t(lesson.title)}</b>
          ${done ? `<span class="sr-only">${t("Finished")}</span>` : step > 1 ? `<small>${t("Step")} ${step}</small>` : ""}
          ${icon("arrowRight")}
        </a></li>`;
        })
        .join("")}</ol>`;
    dialog.querySelector("button").onclick = () => dialog.close();
    dialog.showModal();
    dialog.querySelector("ol").scrollTop = 0;
  }
  dialog.onclick = (event) => {
    if (event.target.closest("a")) {
      // Store the scroll position on this history entry only. A fresh visit
      // or a click on the site logo should still open at the top.
      history.replaceState(
        { ...history.state, homeScroll: window.scrollY },
        "",
      );
      dialog.close();
    } else if (event.target === dialog) dialog.close();
  };
  root.querySelector(".home-chapters").onclick = (event) => {
    const card = event.target.closest("[data-home-chapter]");
    if (card) openChapter(Number(card.dataset.homeChapter));
  };
  root.querySelector(".home-browse").onclick = () => {
    const heading = root.querySelector("#home-chapters-heading");
    heading.focus({ preventScroll: true });
    root.querySelector(".home-catalog").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  for (const button of root.querySelectorAll("[data-view]")) {
    button.onclick = () => {
      layout = button.dataset.view;
      root.querySelector(".home-chapters").dataset.layout = layout;
      for (const toggle of root.querySelectorAll("[data-view]"))
        toggle.setAttribute("aria-pressed", String(toggle === button));
      try {
        localStorage.setItem("dsalgolab:layout", layout);
      } catch {}
    };
  }

  // Fit translated headings to the same three lines without shrinking shorter text.
  const heading = root.querySelector("h1");
  const fit = () => {
    if (!root.isConnected) return;
    heading.style.removeProperty("font-size");
    const width = Math.max(
      ...Array.from(heading.children, (el) => el.getBoundingClientRect().width),
    );
    if (width > heading.clientWidth) {
      const size = parseFloat(getComputedStyle(heading).fontSize);
      heading.style.fontSize =
        Math.max(25, (size * heading.clientWidth) / width - 0.1) + "px";
    }
  };
  const observer = new ResizeObserver(fit);
  observer.observe(root);
  document.fonts.ready.then(fit);
  const stop = mountDemo(root.querySelector(".home-demo"), copy);
  return () => {
    observer.disconnect();
    container.removeEventListener("progresschange", updateProgress);
    if (dialog.open) dialog.close();
    stop();
  };
}
