// Spaced-repetition state for the Daily Review deck (Leitner boxes), kept in localStorage.
const REVIEW_KEY = "pca_study_guide_review_v1";

// Days until the next review for each box. Box 0 means "due again today".
export const BOX_INTERVALS = [0, 1, 3, 7, 14, 30, 60];
export const NEW_PER_DAY_OPTIONS = [10, 20, 30];
const DEFAULT_NEW_PER_DAY = 20;

function hash32(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h;
}

export function hashText(text) {
  return hash32(text).toString(36);
}

// Well-mixed 32-bit value (murmur3 finalizer), used to order new cards so each day's batch
// is an even sample of the whole deck rather than clustered by card type.
export function orderKey(text) {
  let h = hash32(text);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}

export const quizCardId = (prompt) => `quiz:${hashText(prompt)}`;
export const signalCardId = (cue) => `signal:${hashText(cue)}`;

function localDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export const today = () => localDate(0);

function emptyState() {
  return { cards: {}, newLog: {}, newPerDay: DEFAULT_NEW_PER_DAY, drillBest: null };
}

export function loadReview() {
  try {
    const raw = localStorage.getItem(REVIEW_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return emptyState();
    const state = { ...emptyState(), ...parsed };
    if (!state.cards || typeof state.cards !== "object") state.cards = {};
    if (!state.newLog || typeof state.newLog !== "object") state.newLog = {};
    if (!NEW_PER_DAY_OPTIONS.includes(state.newPerDay)) state.newPerDay = DEFAULT_NEW_PER_DAY;
    return state;
  } catch {
    return emptyState();
  }
}

export function saveReview(state) {
  try {
    // Keep only the last two weeks of the new-card log.
    const cutoff = localDate(-14);
    for (const day of Object.keys(state.newLog)) if (day < cutoff) delete state.newLog[day];
    localStorage.setItem(REVIEW_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions (private mode, quota)
  }
  window.dispatchEvent(new CustomEvent("review:changed"));
}

export function clearReview() {
  saveReview(emptyState());
}

export function isDue(state, id, day = today()) {
  const card = state.cards[id];
  return Boolean(card && card.d <= day);
}

export function newIntroducedToday(state) {
  return state.newLog[today()] || 0;
}

// Picks today's session: every due card plus new cards up to the daily allowance,
// shuffled together so topics are interleaved.
export function buildSession(state, deck) {
  const day = today();
  const due = deck.filter((c) => isDue(state, c.id, day));
  const allowance = Math.max(0, state.newPerDay - newIntroducedToday(state));
  // New cards come in a stable pseudo-random order so each day mixes topics.
  const fresh = deck
    .filter((c) => !state.cards[c.id] && !c.onlyWhenMissed)
    .sort((a, b) => orderKey(a.id) - orderKey(b.id))
    .slice(0, allowance);
  return shuffle([...due, ...shuffle(fresh)]);
}

export function countDue(state, deck) {
  const day = today();
  return deck.reduce((n, c) => n + (isDue(state, c.id, day) ? 1 : 0), 0);
}

export function countLearned(state, deck) {
  return deck.reduce((n, c) => n + ((state.cards[c.id]?.b || 0) >= 3 ? 1 : 0), 0);
}

// Hard keeps the card in its box and shows it again after half that box's interval (at least a day).
const hardDays = (box) => Math.max(1, Math.round(BOX_INTERVALS[box] / 2));

// rating: "again" | "hard" | "good". Returns the number of days until the card is due.
export function rateCard(state, id, rating) {
  const existing = state.cards[id];
  if (!existing) state.newLog[today()] = newIntroducedToday(state) + 1;
  const box = existing ? existing.b : 0;
  let next;
  if (rating === "again") next = 0;
  else if (rating === "hard") next = box;
  else next = Math.min(BOX_INTERVALS.length - 1, box + 1);
  const days = rating === "hard" ? hardDays(box) : BOX_INTERVALS[next];
  state.cards[id] = { b: next, d: localDate(days) };
  return days;
}

export function previewDays(state, id, rating) {
  const box = state.cards[id]?.b || 0;
  if (rating === "again") return 0;
  if (rating === "hard") return hardDays(box);
  return BOX_INTERVALS[Math.min(BOX_INTERVALS.length - 1, box + 1)];
}

// Puts a card back into today's queue (used when a lab quiz or the drill is answered wrong).
export function queueForToday(id) {
  const state = loadReview();
  state.cards[id] = { b: 0, d: today() };
  saveReview(state);
}

export function queueManyForToday(ids) {
  if (!ids || ids.length === 0) return;
  const state = loadReview();
  const day = today();
  for (const id of ids) {
    state.cards[id] = { b: 0, d: day };
  }
  saveReview(state);
}

export function recordQuizMiss(prompt) {
  queueForToday(quizCardId(prompt));
}

export function recordQuizMisses(prompts) {
  queueManyForToday(prompts.map((p) => quizCardId(p)));
}

export function shuffle(items) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function formatDays(days) {
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}
