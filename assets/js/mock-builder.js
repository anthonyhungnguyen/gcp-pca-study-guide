// Builds a mock exam shaped like the real one: 50 questions weighted by section, with two
// case studies. Questions served least often come first, so retakes stay fresh.
import { getAllQuestions } from "./data/review-deck.js";
import { MOCK_QUESTIONS } from "./data/mock-questions.js";
import { CASE_STUDIES } from "./data/case-studies.js";
import { quizCardId, shuffle } from "./review-store.js";
import { isMulti, shuffleOptions } from "./question.js";

export const SECTION_TARGETS = {
  "section-1": 13,
  "section-2": 9,
  "section-3": 9,
  "section-4": 7,
  "section-5": 6,
  "section-6": 6
};
export const MOCK_LENGTH = Object.values(SECTION_TARGETS).reduce((a, b) => a + b, 0);
export const CASES_PER_EXAM = 2;
export const QUESTIONS_PER_CASE = 6;
export const MULTI_PER_EXAM = 5;

export function getMockPool() {
  return [...MOCK_QUESTIONS, ...getAllQuestions()];
}

// served: { [quizCardId]: times shown in earlier mock exams }
export function buildMockExam(served = {}) {
  const mockOnly = new Set(MOCK_QUESTIONS);
  const timesServed = (q) => served[quizCardId(q.prompt)] || 0;
  // Least served first, then questions that appear nowhere else on the site, then random.
  const ranked = shuffle(getMockPool()).sort(
    (a, b) => timesServed(a) - timesServed(b) || mockOnly.has(b) - mockOnly.has(a)
  );

  const chosen = [];
  const counts = Object.fromEntries(Object.keys(SECTION_TARGETS).map((id) => [id, 0]));
  const take = (candidates, limit) => {
    let added = 0;
    for (const q of candidates) {
      if (added >= limit) break;
      if (counts[q.section] >= SECTION_TARGETS[q.section]) continue;
      chosen.push(q);
      counts[q.section]++;
      added++;
    }
  };

  const caseUse = (title) => ranked.reduce((n, q) => n + (q.caseStudy === title ? timesServed(q) : 0), 0);
  const cases = shuffle(CASE_STUDIES.map((c) => c.title))
    .sort((a, b) => caseUse(a) - caseUse(b))
    .slice(0, CASES_PER_EXAM);
  for (const title of cases) take(ranked.filter((q) => q.caseStudy === title), QUESTIONS_PER_CASE);

  const standalone = ranked.filter((q) => !q.caseStudy);
  take(standalone.filter(isMulti), MULTI_PER_EXAM);
  take(standalone.filter((q) => !isMulti(q)), MOCK_LENGTH - chosen.length);
  return shuffle(chosen).map(shuffleOptions);
}
