// Practice identifies a lesson from its opening example. Challenges ask the
// learner to predict a transition, then play it on the same diagram.
const roundSize = 5;
const memory = new Map();

export function readScores(section) {
  const scores = {};
  try {
    const saved = JSON.parse(localStorage.getItem(`dsalgolab:${section}`));
    for (const [key, score] of Object.entries(saved ?? {})) {
      if (
        /^(all|[a-z0-9-]+)$/.test(key) &&
        Number.isSafeInteger(score?.rounds) &&
        score.rounds > 0 &&
        Number.isInteger(score.total) &&
        score.total > 0 &&
        score.total <= roundSize &&
        Number.isInteger(score.best) &&
        score.best >= 0 &&
        score.best <= score.total
      )
        scores[key] = score;
    }
  } catch {
    // Browser storage can be unavailable in private windows.
  }
  return { ...scores, ...memory.get(section) };
}

function record(section, key, score, total) {
  const scores = readScores(section);
  const previous = scores[key];
  scores[key] = {
    best: Math.max(score, previous?.best ?? 0),
    total,
    rounds: (previous?.rounds ?? 0) + 1,
  };
  try {
    localStorage.setItem(`dsalgolab:${section}`, JSON.stringify(scores));
    memory.delete(section);
  } catch {
    memory.set(section, scores);
  }
}

function shuffled(values) {
  const pool = [...values];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

function makeQuestion(lesson, chapter, all, challenge) {
  const steps = lesson.steps;
  const index = challenge ? Math.floor(Math.random() * (steps.length - 1)) : 0;
  const prompt = steps[index];
  const answer = steps[challenge ? index + 1 : index];
  const correct = challenge ? answer.label : lesson.title;
  // Prefer plausible distractors from this chapter, even in a mixed round.
  const candidates = challenge
    ? shuffled(steps.map((step) => step.label)).filter(
        (label) => label !== prompt.label,
      )
    : [...shuffled(chapter), ...shuffled(all)].map((item) => item.title);
  const options = [...new Set([correct, ...candidates])].slice(0, 4);
  return { lesson, index, prompt, answer, correct, options };
}

export function renderExercises(root, context) {
  const { section, chapters, lessons, translate: t, icon, setLesson } = context;
  const challenge = section === "challenges";
  const groups = chapters.map(({ title, lessons: items }) => ({
    title: t(title),
    key: items[0].id,
    items: items.map(({ id }) => lessons[id]),
  }));
  const all = groups.flatMap((group) => group.items);
  let round, position, score, scene;

  root.innerHTML = `
    <div class="exercise-tools">
      <select class="btn" aria-label="${t("Course")}">
        <option value="all">${t("All chapters")}</option>
        ${groups.map((group) => `<option value="${group.key}">${group.title}</option>`).join("")}
      </select>
      <span class="exercise-best"></span>
    </div>
    <section class="card exercise"></section>`;
  const select = root.querySelector("select");
  const card = root.querySelector(".exercise");
  const best = root.querySelector(".exercise-best");

  function showBest() {
    const result = readScores(section)[select.value];
    best.innerHTML = result
      ? `${icon("trophy")} ${t("Best score")} <b dir="ltr">${result.best} / ${result.total}</b>`
      : "";
  }

  function start(retry = false) {
    if (!retry) {
      const group = groups.find((group) => group.key === select.value);
      round = shuffled(group?.items ?? all)
        .slice(0, roundSize)
        .map((lesson) => {
          const chapter =
            group ?? groups.find((group) => group.items.includes(lesson));
          return makeQuestion(lesson, chapter.items, all, challenge);
        });
    }
    score = 0;
    position = 0;
    showBest();
    renderQuestion();
  }

  function displayStep(lesson, step, animate) {
    setLesson(lesson.id);
    try {
      scene ??= lesson.createScene(card.querySelector(".system-view__stage"));
      scene.show(step.state, { animate });
    } finally {
      setLesson(null);
    }
  }

  function renderQuestion() {
    scene?.destroy();
    scene = null;
    const { lesson, prompt, index, options, answer, correct } = round[position];
    const choices = shuffled(options);
    const last = position === round.length - 1;
    card.innerHTML = `
      <div class="exercise-header">
        <span class="chip chip--tag" dir="ltr">${position + 1} / ${round.length}</span>
        <span class="eyebrow">${t("Score")} <b dir="ltr">${score} / ${round.length}</b></span>
      </div>
      <h2 tabindex="-1">${t(challenge ? "Which step comes next?" : "Which lesson is this from?")}</h2>
      <div class="exercise-example">
        <div class="panel system-view"><div class="system-view__stage"></div></div>
        <div class="exercise-clue">
          ${
            challenge
              ? `<span class="eyebrow">${lesson.title}</span>
            <h3>${t("Step {n}: {text}", { n: index + 1, text: prompt.label })}</h3>`
              : ""
          }
          ${prompt.body.map((text) => `<p>${text}</p>`).join("")}
        </div>
      </div>
      <div class="exercise-choices">
        ${choices
          .map(
            (text, i) => `<button type="button">
          <span aria-hidden="true">${String.fromCharCode(65 + i)}</span>
          <b>${text}</b>
        </button>`,
          )
          .join("")}
      </div>
      <div role="status" class="exercise-answer"></div>`;
    // Keep literal mentions of the lesson name from giving away the answer.
    if (!challenge) {
      const walker = document.createTreeWalker(
        card.querySelector(".exercise-clue"),
        NodeFilter.SHOW_TEXT,
      );
      const name = new RegExp(
        lesson.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "giu",
      );
      while (walker.nextNode()) {
        const text = walker.currentNode;
        text.data = text.data.replace(name, "____");
      }
    }
    displayStep(lesson, prompt, false);
    const buttons = [...card.querySelectorAll(".exercise-choices button")];
    const feedback = card.querySelector(".exercise-answer");
    buttons.forEach((button, i) => {
      button.onclick = () => {
        for (const option of buttons) option.disabled = true;
        const won = choices[i] === correct;
        if (won) score++;
        else button.classList.add("is-wrong");
        buttons[choices.indexOf(correct)].classList.add("is-correct");
        card.querySelector(".exercise-header b").textContent =
          `${score} / ${round.length}`;
        if (challenge) displayStep(lesson, answer, true);
        if (last) {
          record(section, select.value, score, round.length);
          showBest();
        }
        const step = challenge ? index + 2 : 1;
        const detail = challenge
          ? answer.body[0]
          : (prompt.note?.text ?? lesson.steps[1].body[0]);
        feedback.innerHTML = `
          <strong>${won ? icon("check") : icon("bolt")} ${t(won ? "Correct" : "Incorrect")} · ${correct}</strong>
          <p>${detail}</p>
          ${last ? `<p class="eyebrow">${t("Score")} <b dir="ltr">${score} / ${round.length}</b></p>` : ""}
          <div class="exercise-actions">
            <a href="#/${lesson.id}/${step}">${icon("book")} ${lesson.title}</a>
            ${last ? `<button type="button" class="btn" data-retry>${t("Try again")}</button>` : ""}
            <button type="button" class="btn btn--primary">${t(last ? "New round" : "Next")} ${icon("arrowRight")}</button>
          </div>`;
        const advance = feedback.querySelector(".btn--primary");
        advance.onclick = () => {
          if (last) start();
          else {
            position++;
            renderQuestion();
          }
          card.querySelector("h2").focus();
        };
        if (last)
          feedback.querySelector("[data-retry]").onclick = () => {
            start(true);
            card.querySelector("h2").focus();
          };
        advance.focus({ preventScroll: true });
        feedback.scrollIntoView({ block: "nearest" });
      };
    });
  }

  select.onchange = () => start();
  start();
  return () => scene?.destroy();
}
