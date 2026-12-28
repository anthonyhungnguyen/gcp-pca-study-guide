// Shared rules for multiple-choice and multiple-select questions.
// q.answer is an option index, or an array of indexes for "Choose two" style questions.
// A given answer has the same shape; null (or an incomplete array) means unanswered.
import { shuffle } from "./review-store.js";

export const optionLetter = (idx) => String.fromCharCode(65 + idx);
export const isMulti = (q) => Array.isArray(q.answer);
export const correctIndexes = (q) => (isMulti(q) ? q.answer : [q.answer]);

export function chosenIndexes(given) {
  if (given === null || given === undefined) return [];
  return Array.isArray(given) ? given : [given];
}

// A multiple-select question only counts as answered once every required option is picked.
export const isAnswered = (q, given) => chosenIndexes(given).length === correctIndexes(q).length;

// No partial credit: every correct option must be chosen.
export function isCorrect(q, given) {
  const chosen = chosenIndexes(given);
  const correct = correctIndexes(q);
  return chosen.length === correct.length && correct.every((i) => chosen.includes(i));
}

// Returns the new answer after clicking an option. Multiple-select options toggle, and a
// click beyond the required number is ignored until something is unselected.
export function toggleOption(q, given, idx) {
  if (!isMulti(q)) return idx;
  const chosen = chosenIndexes(given);
  if (chosen.includes(idx)) {
    const rest = chosen.filter((i) => i !== idx);
    return rest.length ? rest : null;
  }
  return chosen.length >= q.answer.length ? given : [...chosen, idx].sort((a, b) => a - b);
}

export const formatLetters = (idxs) => idxs.map(optionLetter).join(", ");

// Same question with its options in random order and the answer remapped.
export function shuffleOptions(q) {
  const order = shuffle(q.options.map((_, i) => i));
  const moved = correctIndexes(q).map((i) => order.indexOf(i)).sort((a, b) => a - b);
  return { ...q, options: order.map((i) => q.options[i]), answer: isMulti(q) ? moved : moved[0] };
}
