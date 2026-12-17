// Only course records belong here. Theme, language, layout and other sites'
// storage must survive a reset. The old prefix is also read by index.html.
const keys = [
  "done",
  "recent",
  "positions",
  "practice",
  "challenges",
  "completedOn",
];
const prefix = "dsalgolab:";
const fallback = new Map();

export function readProgress(key) {
  if (fallback.has(key)) return fallback.get(key);
  try {
    return JSON.parse(localStorage.getItem(prefix + key));
  } catch {
    return null;
  }
}

export function saveProgress(key, value) {
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    fallback.delete(key);
  } catch {
    // Keep the app usable in a private window or when storage is full.
    fallback.set(key, value);
  }
}

// Calendar dates use the learner's local day, including around midnight and DST.
export function localDay(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
}

export function createProgress(isLesson) {
  const positions = new Map();
  const completedOn = new Map();
  const done = new Set();
  let recent = [];
  const validStep = (id, step) =>
    isLesson(id) && Number.isSafeInteger(step) && step >= 0;

  function loadHistory() {
    const saved = readProgress("recent");
    recent = Array.isArray(saved)
      ? saved
          .filter(
            (item) =>
              item &&
              typeof item.id === "string" &&
              validStep(item.id, item.step),
          )
          .slice(0, 5)
      : [];
    positions.clear();
    for (const { id, step } of recent) positions.set(id, step);
    for (const [id, step] of Object.entries(readProgress("positions") ?? {}))
      if (validStep(id, step)) positions.set(id, step);
  }

  function loadCompletions() {
    const ids = readProgress("done");
    done.clear();
    if (Array.isArray(ids))
      for (const id of ids)
        if (typeof id === "string" && isLesson(id)) done.add(id);
    completedOn.clear();
    for (const [id, day] of Object.entries(readProgress("completedOn") ?? {}))
      if (
        done.has(id) &&
        typeof day === "string" &&
        /^\d{4}-\d\d-\d\d$/.test(day)
      )
        completedOn.set(id, day);
  }

  // Re-read before writing so a second tab cannot restore a cleared record.
  function visit(id, step) {
    loadHistory();
    recent = [{ id, step }, ...recent.filter((item) => item.id !== id)].slice(
      0,
      5,
    );
    positions.set(id, step);
    saveProgress("recent", recent);
    saveProgress("positions", Object.fromEntries(positions));
  }
  function complete(id) {
    loadCompletions();
    if (done.has(id)) return false;
    done.add(id);
    completedOn.set(id, localDay(new Date()));
    saveProgress("done", [...done]);
    saveProgress("completedOn", Object.fromEntries(completedOn));
    return true;
  }

  function reset() {
    // A browser that blocks localStorage can still have in-memory progress.
    let storage;
    try {
      storage = window.localStorage;
    } catch {}
    if (storage) {
      try {
        for (const key of keys) {
          storage.removeItem("algolab:" + key);
          storage.removeItem(prefix + key);
        }
      } catch {
        loadHistory();
        loadCompletions();
        return false;
      }
    }
    fallback.clear();
    positions.clear();
    completedOn.clear();
    done.clear();
    recent = [];
    return true;
  }

  function sync(event) {
    if (event.key === null) fallback.clear();
    else {
      if (!event.key.startsWith(prefix)) return false;
      const key = event.key.slice(prefix.length);
      if (!keys.includes(key)) return false;
      fallback.delete(key);
    }
    loadHistory();
    loadCompletions();
    return true;
  }

  loadHistory();
  loadCompletions();
  return {
    positions,
    completedOn,
    visit,
    complete,
    reset,
    sync,
    recent: () => recent,
    isDone: (id) => done.has(id),
    count: () => done.size,
  };
}
