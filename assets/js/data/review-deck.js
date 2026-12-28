import { CHEAT_SHEETS } from "./cheat-sheets.js";
import { TRAP_STATEMENTS } from "./trap-statements.js";
import { MEMORY_HOOKS } from "./memory-hooks.js";
import { SIGNALS, SIGNAL_CATEGORIES } from "./signals.js";
import { CONTRAST_FLASHCARDS } from "./flashcards.js";
import * as QUIZ from "./quiz.js";
import { CASE_STUDY_QUESTIONS } from "./case-study-quiz.js";
import { MOCK_QUESTIONS } from "./mock-questions.js";
import { REQUIREMENTS_QUESTIONS } from "./labs/requirements.js";
import { STORAGE_QUESTIONS } from "./labs/storage.js";
import { CLOUDNET_QUESTIONS } from "./labs/cloudnet.js";
import { AI_QUESTIONS } from "./labs/ai.js";
import { PROVISIONING_QUESTIONS } from "./labs/provisioning.js";
import { MLOPS_QUESTIONS } from "./labs/mlops.js";
import { GOVERNANCE_QUESTIONS } from "./labs/governance.js";
import { OPERATIONS_QUESTIONS } from "./labs/operations.js";
import { CASE_STUDIES } from "./case-studies.js";
import { hashText, quizCardId, signalCardId } from "../review-store.js";

// Every card has a stable id derived from its content, a source label, and one of four kinds:
//   recall: front/back, self-rated
//   truefalse: statements { t, f }, auto-graded
//   choice: a multiple-choice question, auto-graded
// These sheets summarise cards that already exist (case pairs, flashcards, signal phrases),
// so only their traps are used.
const SUMMARY_SHEETS = new Set(["cases", "flashcards", "wizards"]);
const STUDY_TIP_SHEETS = new Set(["flashcards"]);

function cheatSheetCards() {
  const cards = [];
  for (const [key, sheet] of Object.entries(CHEAT_SHEETS)) {
    for (const [left, right] of SUMMARY_SHEETS.has(key) ? [] : sheet.rows) {
      cards.push({
        id: `rule:${key}:${hashText(left)}`,
        kind: "recall",
        source: `Cheat sheet · ${sheet.title}`,
        prompt: sheet.rightHeader,
        front: left,
        back: right
      });
    }
    if (STUDY_TIP_SHEETS.has(key)) continue;
    const statements = TRAP_STATEMENTS[key] || [];
    sheet.traps.forEach((trap, i) => {
      const s = statements[i];
      if (!s || !s.t || !s.f) return;
      cards.push({
        id: `trap:${key}:${hashText(trap)}`,
        kind: "truefalse",
        source: `Trap · ${sheet.title}`,
        t: s.t,
        f: s.f,
        explanation: trap
      });
    });
  }
  return cards;
}

const SECTION_DEFAULTS = new Map([
  [QUIZ.FINOPS_QUESTIONS, "section-1"],
  [QUIZ.RESILIENCE_QUESTIONS, "section-1"],
  [QUIZ.COMPUTE_QUESTIONS, "section-1"],
  [QUIZ.MIGRATION_QUESTIONS, "section-1"],
  [REQUIREMENTS_QUESTIONS, "section-1"],
  [STORAGE_QUESTIONS, "section-1"],
  [CLOUDNET_QUESTIONS, "section-1"],
  [AI_QUESTIONS, "section-1"],
  [QUIZ.NETWORKING_QUESTIONS, "section-2"],
  [QUIZ.SECURITY_QUESTIONS, "section-3"],
  [QUIZ.SRE_QUESTIONS, "section-6"]
]);

export function getAllQuestions() {
  const groups = [
    QUIZ.PRACTICE_QUESTIONS,
    CASE_STUDY_QUESTIONS,
    REQUIREMENTS_QUESTIONS,
    QUIZ.FINOPS_QUESTIONS,
    QUIZ.RESILIENCE_QUESTIONS,
    QUIZ.COMPUTE_QUESTIONS,
    STORAGE_QUESTIONS,
    CLOUDNET_QUESTIONS,
    AI_QUESTIONS,
    QUIZ.MIGRATION_QUESTIONS,
    QUIZ.NETWORKING_QUESTIONS,
    PROVISIONING_QUESTIONS,
    MLOPS_QUESTIONS,
    QUIZ.SECURITY_QUESTIONS,
    GOVERNANCE_QUESTIONS,
    QUIZ.DELIVERY_QUESTIONS,
    QUIZ.SRE_QUESTIONS,
    OPERATIONS_QUESTIONS
  ];
  const all = [];
  const seen = new Set();
  for (const list of groups) {
    const defaultSection = SECTION_DEFAULTS.get(list);
    for (const q of list) {
      if (seen.has(q.prompt)) continue;
      seen.add(q.prompt);
      all.push(q.section ? q : { ...q, section: defaultSection || "section-1" });
    }
  }
  return all;
}

function quizCards() {
  const toCard = (q) => ({
    id: quizCardId(q.prompt),
    kind: "choice",
    source: `Question · ${q.domain}`,
    question: q
  });
  return [
    ...getAllQuestions().map(toCard),
    // Mock-only questions are never introduced as new cards, so Daily Review can't spoil the
    // mock exam. They join the review once missed in a mock.
    ...MOCK_QUESTIONS.map((q) => ({ ...toCard(q), onlyWhenMissed: true }))
  ];
}

function caseCards() {
  const cards = [];
  for (const cs of CASE_STUDIES) {
    for (const pair of cs.likelyTested) {
      const [need, answer] = pair.split("→").map((s) => s.trim());
      if (!need || !answer) continue;
      cards.push({
        id: `case:${hashText(cs.title + pair)}`,
        kind: "recall",
        source: `Case study · ${cs.title}`,
        prompt: "Which service answers this requirement?",
        front: need,
        back: answer
      });
    }
  }
  return cards;
}

function flashcardCards() {
  return CONTRAST_FLASHCARDS.map((fc) => ({
    id: `flash:${fc.id}`,
    kind: "recall",
    source: `Flashcard · ${fc.category}`,
    prompt: "What is the difference?",
    front: fc.front,
    back: fc.trigger ? `${fc.answer} Exam trigger: ${fc.trigger}.` : fc.answer
  }));
}

function hookCards() {
  return MEMORY_HOOKS.map((h) => ({
    id: `hook:${h.id}`,
    kind: "recall",
    source: "Memory hook",
    prompt: `Recall ${h.title.charAt(0).toLowerCase()}${h.title.slice(1)}`,
    front: `Hook: ${h.hook}`,
    back: h.items.join(" → ")
  }));
}

function signalCards() {
  return SIGNALS.map((s) => ({
    id: signalCardId(s.cue),
    kind: "recall",
    source: `Signal · ${SIGNAL_CATEGORIES[s.category]}`,
    prompt: "Which service or pattern does this point to?",
    front: s.cue,
    back: s.answer
  }));
}

let cached = null;

export function getReviewDeck() {
  if (cached) return cached;
  const all = [
    ...hookCards(),
    ...cheatSheetCards(),
    ...signalCards(),
    ...caseCards(),
    ...flashcardCards(),
    ...quizCards()
  ];
  // Drop accidental duplicates (same id) so one fact is never scheduled twice.
  const seen = new Set();
  cached = all.filter((c) => (seen.has(c.id) ? false : (seen.add(c.id), true)));
  return cached;
}
