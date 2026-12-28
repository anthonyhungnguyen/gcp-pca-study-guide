// Checks the question bank and the mock exams built from it. Run with `npm test`.
import assert from "node:assert/strict";
import { getAllQuestions, getReviewDeck } from "../assets/js/data/review-deck.js";
import { MOCK_QUESTIONS } from "../assets/js/data/mock-questions.js";
import { CASE_STUDIES } from "../assets/js/data/case-studies.js";
import { buildMockExam, getMockPool, CASES_PER_EXAM, MOCK_LENGTH, MULTI_PER_EXAM, QUESTIONS_PER_CASE, SECTION_TARGETS } from "../assets/js/mock-builder.js";
import { buildSession, quizCardId } from "../assets/js/review-store.js";
import { correctIndexes, isAnswered, isCorrect, isMulti, shuffleOptions, toggleOption } from "../assets/js/question.js";

// With four options, guessing by length should do no better than about 25%.
const MAX_LENGTH_GIVEAWAY = 0.35;
const RUNS = 300;

const pool = getMockPool();
const caseTitles = new Set(CASE_STUDIES.map((c) => c.title));

// ---------- Structure ----------
assert.equal(new Set(pool.map((q) => quizCardId(q.prompt))).size, pool.length, "duplicate prompt or card id");
for (const q of pool) {
  const at = q.prompt.slice(0, 70);
  const correct = correctIndexes(q);
  assert.ok(SECTION_TARGETS[q.section], `unknown section: ${at}`);
  assert.ok(q.domain && q.rationale, `missing domain or rationale: ${at}`);
  assert.equal(new Set(q.options).size, q.options.length, `repeated option: ${at}`);
  assert.equal(new Set(correct).size, correct.length, `repeated answer: ${at}`);
  assert.ok(correct.every((i) => Number.isInteger(i) && q.options[i]), `answer out of range: ${at}`);
  assert.equal(q.options.length, isMulti(q) ? 5 : 4, `wrong number of options: ${at}`);
  assert.equal(isMulti(q), q.prompt.endsWith("(Choose two.)"), `"(Choose two.)" does not match the answer: ${at}`);
  if (isMulti(q)) assert.equal(correct.length, 2, `needs two answers: ${at}`);
  if (q.caseStudy) assert.ok(caseTitles.has(q.caseStudy), `unknown case study: ${at}`);
}
// The practice and lab quiz list supports single answers only.
assert.ok(getAllQuestions().every((q) => !isMulti(q)), "multiple-select questions belong in mock-questions.js");

// ---------- Answers must not stand out by length ----------
function giveaway(questions, pick) {
  const single = questions.filter((q) => !isMulti(q));
  const hits = single.filter((q) => {
    const lengths = q.options.map((o) => o.length);
    return lengths[q.answer] === pick(...lengths);
  });
  return hits.length / single.length;
}
const groups = [["all", pool], ...Object.keys(SECTION_TARGETS).map((id) => [id, pool.filter((q) => q.section === id)])];
for (const [name, questions] of groups) {
  const longest = giveaway(questions, Math.max);
  const shortest = giveaway(questions, Math.min);
  console.log(`${name}: ${questions.length} questions, correct is longest ${Math.round(longest * 100)}%, shortest ${Math.round(shortest * 100)}%`);
  assert.ok(longest <= MAX_LENGTH_GIVEAWAY, `${name}: the correct answer is too often the longest`);
  assert.ok(shortest <= MAX_LENGTH_GIVEAWAY, `${name}: the correct answer is too often the shortest`);
}

// ---------- Answer rules ----------
const multi = MOCK_QUESTIONS.find(isMulti);
const [first, second] = multi.answer;
const wrong = multi.options.findIndex((_, i) => !multi.answer.includes(i));
const one = toggleOption(multi, null, second);
const both = toggleOption(multi, one, first);
assert.ok(!isAnswered(multi, one) && !isCorrect(multi, one), "one of two is incomplete");
assert.ok(isAnswered(multi, both) && isCorrect(multi, both), "both correct options score");
assert.deepEqual(toggleOption(multi, both, wrong), both, "a third choice is ignored");
assert.equal(toggleOption(multi, one, second), null, "unselecting the only choice clears the answer");
assert.ok(!isCorrect(multi, toggleOption(multi, one, wrong)), "one right and one wrong does not score");
for (const q of pool) {
  const texts = (x) => correctIndexes(x).map((i) => x.options[i]).sort();
  assert.deepEqual(texts(shuffleOptions(q)), texts(q), "shuffling options must keep the answer");
}

// ---------- Mock exams ----------
for (let run = 0; run < RUNS; run++) {
  const served = {};
  let previous = new Set();
  const casesSeen = new Set();
  for (let attempt = 1; attempt <= 4; attempt++) {
    const exam = buildMockExam(served);
    const ids = new Set(exam.map((q) => quizCardId(q.prompt)));
    assert.equal(exam.length, MOCK_LENGTH);
    assert.equal(ids.size, MOCK_LENGTH, "repeated question in one exam");
    for (const [id, target] of Object.entries(SECTION_TARGETS)) {
      assert.equal(exam.filter((q) => q.section === id).length, target, `${id} is off target`);
    }
    const caseQuestions = exam.filter((q) => q.caseStudy);
    const cases = new Set(caseQuestions.map((q) => q.caseStudy));
    assert.equal(cases.size, CASES_PER_EXAM);
    assert.equal(caseQuestions.length, CASES_PER_EXAM * QUESTIONS_PER_CASE);
    assert.equal(exam.filter((q) => isMulti(q) && !q.caseStudy).length, MULTI_PER_EXAM);
    if (attempt <= 2) {
      cases.forEach((c) => casesSeen.add(c));
      assert.ok(exam.every((q) => MOCK_QUESTIONS.some((m) => m.prompt === q.prompt)), "early mocks use mock-only questions");
      assert.ok([...ids].every((id) => !previous.has(id)), "the second mock repeats a question");
    }
    for (const id of ids) served[id] = (served[id] || 0) + 1;
    previous = ids;
  }
  assert.equal(casesSeen.size, CASE_STUDIES.length, "two mocks should cover all case studies");
}

// ---------- Daily Review ----------
const deck = getReviewDeck();
const mockIds = new Set(MOCK_QUESTIONS.map((q) => quizCardId(q.prompt)));
const state = { cards: {}, newLog: {}, newPerDay: 100000 };
assert.ok(buildSession(state, deck).every((c) => !mockIds.has(c.id)), "an unseen mock question appeared in Daily Review");
const [missedId] = mockIds;
state.cards[missedId] = { b: 0, d: "2000-01-01" };
assert.ok(buildSession(state, deck).some((c) => c.id === missedId), "a missed mock question must reach Daily Review");

const multiCount = MOCK_QUESTIONS.filter(isMulti).length;
console.log(`OK: ${pool.length} questions (${multiCount} multiple-select), ${RUNS * 4} mock exams built, ${deck.filter((c) => !c.onlyWhenMissed).length} regular review cards`);
