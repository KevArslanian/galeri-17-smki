// Progress lives in one localStorage entry. The key carries a schema version so a future shape change can migrate.
export const STORAGE_KEY = 'smki-anatomi-v2';
export const VERSION = 1;

export const TRACKS = {
  A: { label: 'Analisis dan rekomendasi kontrol', weight: 50, chapters: [1, 2, 3] },
  B: { label: 'Perencanaan dan simulasi audit', weight: 50, chapters: [4, 5, 6, 7] },
};

export function emptyState() {
  return { version: VERSION, steps: {}, attempts: {}, bookmarks: [], last: null };
}

export function load(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const data = JSON.parse(raw);
    if (data.version !== VERSION) return emptyState();
    return { ...emptyState(), ...data };
  } catch {
    return emptyState();
  }
}

export function save(storage, state) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function markStep(state, chapter, step) {
  const done = new Set(state.steps[chapter] || []);
  done.add(step);
  return { ...state, steps: { ...state.steps, [chapter]: [...done] } };
}

export function isDone(state, chapter, step) {
  return (state.steps[chapter] || []).includes(step);
}

export function setAttempt(state, chapter, data) {
  return { ...state, attempts: { ...state.attempts, [chapter]: { ...(state.attempts[chapter] || {}), ...data } } };
}

// "Ulangi" clears the current chapter's working answers only; finished steps and other chapters stay.
export function resetAttempt(state, chapter) {
  const attempts = { ...state.attempts };
  delete attempts[chapter];
  return { ...state, attempts };
}

export function chapterProgress(state, chapter, totalSteps) {
  const n = (state.steps[chapter] || []).length;
  return totalSteps ? Math.min(n / totalSteps, 1) : 0;
}

export function trackProgress(state, stepCounts) {
  const out = {};
  for (const [key, track] of Object.entries(TRACKS)) {
    let done = 0, total = 0;
    for (const ch of track.chapters) {
      total += stepCounts[ch] || 0;
      done += Math.min((state.steps[ch] || []).length, stepCounts[ch] || 0);
    }
    out[key] = total ? done / total : 0;
  }
  return out;
}

export function toggleBookmark(state, id) {
  const has = state.bookmarks.includes(id);
  return { ...state, bookmarks: has ? state.bookmarks.filter((b) => b !== id) : [...state.bookmarks, id] };
}
