const PROGRESS_KEY = "pca_study_guide_progress_v1";
const THEME_KEY = "pca_study_guide_theme_v1";
const FLASHCARDS_KEY = "pca_study_guide_flashcards_v1";
const MOCK_SERVED_KEY = "pca_study_guide_mock_served_v1";

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function loadObject(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return isPlainObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveObject(key, state) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions (private mode, quota)
  }
}

export function loadProgress() {
  return loadObject(PROGRESS_KEY);
}

export function saveProgress(state) {
  saveObject(PROGRESS_KEY, state);
}

export function clearProgress() {
  saveProgress({});
}

export function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage restrictions
  }
}

export function loadFlashcards() {
  return loadObject(FLASHCARDS_KEY);
}

export function saveFlashcards(state) {
  saveObject(FLASHCARDS_KEY, state);
}

export function clearFlashcards() {
  saveFlashcards({});
}

// How often each question has appeared in a mock exam: { [quizCardId]: count }
export function loadMockServed() {
  return loadObject(MOCK_SERVED_KEY);
}

export function saveMockServed(served) {
  saveObject(MOCK_SERVED_KEY, served);
}
