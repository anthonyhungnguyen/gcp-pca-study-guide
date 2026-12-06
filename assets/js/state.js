const PROGRESS_KEY = "pca_study_guide_progress_v1";
const THEME_KEY = "pca_study_guide_theme_v1";
const FLASHCARDS_KEY = "pca_study_guide_flashcards_v1";

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions
  }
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
  try {
    const raw = localStorage.getItem(FLASHCARDS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveFlashcards(state) {
  try {
    localStorage.setItem(FLASHCARDS_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions
  }
}

export function clearFlashcards() {
  saveFlashcards({});
}
