import { PRACTICE_QUESTIONS } from "../data/quiz.js";
import { CASE_STUDY_QUESTIONS } from "../data/case-study-quiz.js";
import { CASE_STUDIES } from "../data/case-studies.js";
import { EXAM_SECTIONS } from "../data/sections.js";
import { getAllQuestions } from "../data/review-deck.js";
import { recordQuizMisses, shuffle } from "../review-store.js";
import { renderQuizList } from "./quiz.js";
import { renderCheatSheet } from "./cheat-sheet.js";

const MOCK_EXAM_SECONDS = 120 * 60;
const SECTION_TARGETS = {
  "section-1": 13,
  "section-2": 9,
  "section-3": 9,
  "section-4": 7,
  "section-5": 6,
  "section-6": 6
};

const SECTION_RECOMMENDED_LAB = {
  "section-1": "deep-dives/requirements",
  "section-2": "deep-dives/networking",
  "section-3": "deep-dives/governance",
  "section-4": "deep-dives/delivery",
  "section-5": "deep-dives/provisioning",
  "section-6": "deep-dives/sre"
};

const FILTER_BTN_BASE = "px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer transition-colors";
const FILTER_BTN_ON = `${FILTER_BTN_BASE} bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)]`;
const FILTER_BTN_OFF = `${FILTER_BTN_BASE} bg-[var(--card)] text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--sidebar)]`;

const letter = (idx) => String.fromCharCode(65 + idx);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

export function getFullQuestionPool() {
  return getAllQuestions();
}

export function buildMockExam() {
  const pool = getAllQuestions();
  const chosen = [];
  const chosenPrompts = new Set();
  const secCounts = Object.fromEntries(Object.keys(SECTION_TARGETS).map((k) => [k, 0]));

  // Draw 3 questions per official case study (12 total, ~24% of the 50-question exam).
  for (const cs of CASE_STUDIES) {
    const csQs = shuffle(pool.filter((q) => q.caseStudy === cs.title));
    let added = 0;
    for (const q of csQs) {
      if (added >= 3) break;
      if (secCounts[q.section] < SECTION_TARGETS[q.section]) {
        chosen.push(q);
        chosenPrompts.add(q.prompt);
        secCounts[q.section]++;
        added++;
      }
    }
  }

  // Fill remaining blueprint quotas per section, preferring non-case-study questions first
  // so draws stay close to 12 case-study items while allowing fallback if a section needs it.
  for (const [secId, target] of Object.entries(SECTION_TARGETS)) {
    const nonCase = shuffle(pool.filter((q) => q.section === secId && !q.caseStudy && !chosenPrompts.has(q.prompt)));
    const extraCase = shuffle(pool.filter((q) => q.section === secId && q.caseStudy && !chosenPrompts.has(q.prompt)));
    for (const q of [...nonCase, ...extraCase]) {
      if (secCounts[secId] >= target) break;
      chosen.push(q);
      chosenPrompts.add(q.prompt);
      secCounts[secId]++;
    }
  }

  if (chosen.length < 50) {
    for (const q of shuffle(pool.filter((item) => !chosenPrompts.has(item.prompt)))) {
      if (chosen.length >= 50) break;
      chosen.push(q);
      chosenPrompts.add(q.prompt);
    }
  }

  return shuffle(chosen);
}

function renderCaseReferenceDetails(caseTitle) {
  const cs = CASE_STUDIES.find((c) => c.title === caseTitle);
  if (!cs) return null;

  const details = el("details", "rounded-xl border border-[var(--card-border)] bg-[var(--sidebar)] overflow-hidden accordion");
  const summary = el("summary", "px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] justify-between");
  summary.append(
    el("span", "", `Case Study Reference: ${cs.title}`),
    el("span", "text-xs font-medium text-[var(--muted-foreground)]", cs.domainTag)
  );

  const body = el("div", "px-4 pb-4 pt-3 border-t border-[var(--card-border)] bg-[var(--card)] space-y-3 text-xs");
  body.append(el("p", "prose-measure text-[var(--muted-foreground)]", cs.summary));

  const cols = el("div", "grid grid-cols-1 md:grid-cols-3 gap-4");
  const groups = [
    ["Existing Environment", cs.environment],
    ["Business Requirements", cs.business],
    ["Technical Requirements", cs.technical]
  ];
  for (const [heading, items] of groups) {
    const col = el("div", "space-y-1.5");
    col.append(el("div", "font-semibold text-[var(--foreground)]", heading));
    const ul = el("ul", "list-disc pl-4 space-y-1 text-[var(--muted-foreground)]");
    for (const text of items) ul.append(el("li", "", text));
    col.append(ul);
    cols.append(col);
  }
  body.append(cols);
  details.append(summary, body);
  return details;
}

function formatClock(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function createFilterBar({ container, filters, initialId, onSelect }) {
  let activeId = initialId;
  const buttons = new Map();
  container.innerHTML = "";

  function sync() {
    for (const [id, btn] of buttons) {
      const on = id === activeId;
      btn.className = on ? FILTER_BTN_ON : FILTER_BTN_OFF;
      btn.setAttribute("aria-pressed", String(on));
    }
  }

  for (const f of filters) {
    const btn = el("button", FILTER_BTN_OFF, f.label);
    btn.type = "button";
    btn.addEventListener("click", () => {
      if (activeId === f.id) return;
      activeId = f.id;
      sync();
      onSelect(f.id);
    });
    buttons.set(f.id, btn);
    container.appendChild(btn);
  }
  sync();

  return {
    getActive: () => activeId,
    setLabel: (id, text) => {
      const btn = buttons.get(id);
      if (btn) btn.textContent = text;
    }
  };
}

function mountFilteredQuiz({ filterGroup, quizContainer, scoreEl, resetBtn, filters, questions, filterFn, onFilterChange }) {
  let activeFilter = filters[0].id;
  let answers = new Map();

  function render() {
    if (onFilterChange) onFilterChange(activeFilter);
    const filtered = activeFilter === "all" ? questions : questions.filter((q) => filterFn(q, activeFilter));
    const stateProxy = filtered.map((q) => answers.get(q.prompt) ?? null);
    renderQuizList({
      container: quizContainer,
      scoreEl,
      questions: filtered,
      answersState: new Proxy(stateProxy, {
        set(target, prop, value) {
          target[prop] = value;
          const idx = Number(prop);
          if (!Number.isNaN(idx) && filtered[idx]) {
            answers.set(filtered[idx].prompt, value);
          }
          return true;
        }
      })
    });
  }

  createFilterBar({
    container: filterGroup,
    filters,
    initialId: activeFilter,
    onSelect: (id) => {
      activeFilter = id;
      render();
    }
  });

  resetBtn.addEventListener("click", () => {
    answers = new Map();
    render();
  });

  render();
}

export function mountPractice(practiceView) {
  practiceView.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Practice &amp; Mock Exam</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          Drill standalone scenarios across all six domains, test yourself on the four official v6.1 case studies, or sit a full 50-question timed mock exam weighted to the official PCA blueprint.
        </p>
      </header>

      <div id="practice-cheat-sheet"></div>

      <div role="tablist" aria-label="Practice mode" class="flex flex-wrap gap-2 border-b border-[var(--card-border)]">
        <button type="button" role="tab" id="practice-tab-scenarios" aria-controls="practice-panel-scenarios" aria-selected="true" class="practice-tab px-3 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer">
          Practice Scenarios (${PRACTICE_QUESTIONS.length})
        </button>
        <button type="button" role="tab" id="practice-tab-cases" aria-controls="practice-panel-cases" aria-selected="false" tabindex="-1" class="practice-tab px-3 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer">
          Case Study Sets (${CASE_STUDY_QUESTIONS.length})
        </button>
        <button type="button" role="tab" id="practice-tab-mock" aria-controls="practice-panel-mock" aria-selected="false" tabindex="-1" class="practice-tab px-3 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer">
          Timed Mock Exam (50 Q)
        </button>
      </div>

      <!-- Tab 1: Practice Scenarios -->
      <section id="practice-panel-scenarios" role="tabpanel" aria-labelledby="practice-tab-scenarios" class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div id="scenarios-filter-group" class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter scenarios by exam section"></div>
          <div class="flex items-center gap-3 shrink-0">
            <span id="quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / ${PRACTICE_QUESTIONS.length}</span>
            <button id="reset-quiz-btn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Reset Quiz
            </button>
          </div>
        </div>
        <div id="quiz-container" class="space-y-5"></div>
      </section>

      <!-- Tab 2: Case Study Sets -->
      <section id="practice-panel-cases" role="tabpanel" aria-labelledby="practice-tab-cases" class="space-y-5" hidden>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div id="cases-filter-group" class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by official case study"></div>
          <div class="flex items-center gap-3 shrink-0">
            <span id="cases-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / ${CASE_STUDY_QUESTIONS.length}</span>
            <button id="reset-cases-quiz-btn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Reset Cases
            </button>
          </div>
        </div>
        <div id="cases-reference-mount"></div>
        <div id="cases-quiz-container" class="space-y-5"></div>
      </section>

      <!-- Tab 3: Timed Mock Exam -->
      <section id="practice-panel-mock" role="tabpanel" aria-labelledby="practice-tab-mock" class="space-y-6" hidden>
        <div id="mock-exam-stage"></div>
      </section>
    </article>
  `;

  practiceView.querySelector("#practice-cheat-sheet").appendChild(renderCheatSheet("practice"));

  // ---------- Tabs ----------
  const tabs = Array.from(practiceView.querySelectorAll(".practice-tab"));
  const panels = {
    "practice-tab-scenarios": practiceView.querySelector("#practice-panel-scenarios"),
    "practice-tab-cases": practiceView.querySelector("#practice-panel-cases"),
    "practice-tab-mock": practiceView.querySelector("#practice-panel-mock")
  };

  function selectTab(tab, { focus = false } = {}) {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      t.style.borderColor = on ? "var(--primary)" : "transparent";
      t.style.color = on ? "var(--foreground)" : "var(--muted-foreground)";
      panels[t.id].hidden = !on;
    }
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const next = tabs[(i + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next, { focus: true });
    });
  });
  selectTab(tabs[0]);

  // ---------- Tab 1: Practice Scenarios ----------
  mountFilteredQuiz({
    filterGroup: practiceView.querySelector("#scenarios-filter-group"),
    quizContainer: practiceView.querySelector("#quiz-container"),
    scoreEl: practiceView.querySelector("#quiz-score"),
    resetBtn: practiceView.querySelector("#reset-quiz-btn"),
    filters: [{ id: "all", label: "All Sections" }, ...EXAM_SECTIONS.map((s) => ({ id: s.id, label: s.shortTitle }))],
    questions: PRACTICE_QUESTIONS,
    filterFn: (q, id) => q.section === id
  });

  // ---------- Tab 2: Case Study Sets ----------
  const casesRefMount = practiceView.querySelector("#cases-reference-mount");
  mountFilteredQuiz({
    filterGroup: practiceView.querySelector("#cases-filter-group"),
    quizContainer: practiceView.querySelector("#cases-quiz-container"),
    scoreEl: practiceView.querySelector("#cases-quiz-score"),
    resetBtn: practiceView.querySelector("#reset-cases-quiz-btn"),
    filters: [{ id: "all", label: "All Case Studies" }, ...CASE_STUDIES.map((c) => ({ id: c.title, label: c.title }))],
    questions: CASE_STUDY_QUESTIONS,
    filterFn: (q, id) => q.caseStudy === id,
    onFilterChange: (id) => {
      casesRefMount.innerHTML = "";
      if (id !== "all") {
        const ref = renderCaseReferenceDetails(id);
        if (ref) casesRefMount.appendChild(ref);
      }
    }
  });

  // ---------- Tab 3: Timed Mock Exam ----------
  const mockStage = practiceView.querySelector("#mock-exam-stage");
  let mockState = {
    mode: "intro", // "intro" | "active" | "results"
    untimed: false,
    paused: false,
    questions: [],
    answers: [],
    flagged: [],
    currentIdx: 0,
    secondsLeft: MOCK_EXAM_SECONDS,
    elapsedSeconds: 0,
    reviewFilter: "missed" // "missed" | "flagged" | "all"
  };
  let timerId = null;

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (mockState.untimed) return;
    timerId = setInterval(() => {
      if (!mockStage.isConnected) {
        stopTimer();
        return;
      }
      // Pause ticks automatically when the user navigates to another tab or view.
      if (
        mockState.mode !== "active" ||
        mockState.paused ||
        practiceView.hidden ||
        panels["practice-panel-mock"].hidden
      ) {
        return;
      }
      mockState.secondsLeft = Math.max(0, mockState.secondsLeft - 1);
      mockState.elapsedSeconds++;
      const clockEl = mockStage.querySelector("#mock-clock");
      if (clockEl) {
        clockEl.textContent = formatClock(mockState.secondsLeft);
        if (mockState.secondsLeft <= 300) {
          clockEl.style.color = "var(--error)";
        }
      }
      if (mockState.secondsLeft === 0) {
        submitMockExam();
      }
    }, 1000);
  }

  function submitMockExam() {
    stopTimer();
    // Only queue questions that the user actually answered incorrectly (skipping unanswered
    // blanks so early submissions don't reset mastered Daily Review cards to Box 0).
    const missedPrompts = mockState.questions
      .filter((q, i) => mockState.answers[i] !== null && mockState.answers[i] !== q.answer)
      .map((q) => q.prompt);
    recordQuizMisses(missedPrompts);
    mockState.mode = "results";
    mockState.paused = false;
    renderMockStage();
  }

  function exitMockExam() {
    const answered = mockState.answers.filter((a) => a !== null).length;
    if (answered > 0 && !window.confirm("Discard this mock exam attempt and return to the start screen?")) {
      return;
    }
    stopTimer();
    mockState.mode = "intro";
    mockState.paused = false;
    renderMockStage();
  }

  function startMockExam(untimed) {
    const questions = buildMockExam();
    mockState = {
      mode: "active",
      untimed,
      paused: false,
      questions,
      answers: new Array(questions.length).fill(null),
      flagged: new Array(questions.length).fill(false),
      currentIdx: 0,
      secondsLeft: MOCK_EXAM_SECONDS,
      elapsedSeconds: 0,
      reviewFilter: "missed"
    };
    startTimer();
    renderMockStage();
  }

  function renderMockIntro() {
    const pool = getAllQuestions();
    const card = el("div", "bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-5 sm:p-7 space-y-5");
    card.append(
      el("h2", "text-xl font-bold text-[var(--foreground)]", "Full-Length PCA Mock Exam (50 Questions)"),
      el(
        "p",
        "prose-measure text-sm text-[var(--muted-foreground)]",
        `Simulates the real Professional Cloud Architect exam structure: 50 unique questions drawn from this guide's ${pool.length}-question bank, weighted to the official blueprint across Sections 1–6 and including at least 12 case-study questions (3+ per v6.1 case study). Answers stay hidden until you submit.`
      )
    );

    const specs = el("dl", "grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[var(--card-border)]");
    const specItems = [
      ["Questions", "50 MCQs", "Weighted across 6 domains"],
      ["Time Limit", "120 min", "Matches exam pacing"],
      ["Case Studies", "12+ Q (~24%)", "3+ per official v6.1 case"],
      ["Benchmark", "70% (35/50)", "Unofficial readiness target"]
    ];
    for (const [dt, dd, sub] of specItems) {
      const wrap = el("div", "");
      wrap.append(
        el("dt", "text-xs font-semibold text-[var(--muted-foreground)]", dt),
        el("dd", "text-base font-bold tabular-nums text-[var(--foreground)] mt-0.5", dd),
        el("dd", "text-xs text-[var(--muted-foreground)]", sub)
      );
      specs.append(wrap);
    }
    card.append(specs);

    const untimedWrap = el("label", "inline-flex items-center gap-2 text-sm text-[var(--foreground)] cursor-pointer");
    const untimedCb = document.createElement("input");
    untimedCb.type = "checkbox";
    untimedCb.className = "accent-[var(--primary)]";
    untimedCb.checked = mockState.untimed;
    untimedWrap.append(untimedCb, el("span", "", "Practice untimed (no 120-minute countdown)"));

    const startBtn = el(
      "button",
      "px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] hover:opacity-90 cursor-pointer",
      "Start 50-Question Mock Exam"
    );
    startBtn.type = "button";
    startBtn.addEventListener("click", () => startMockExam(untimedCb.checked));

    const actionRow = el("div", "flex flex-col sm:flex-row sm:items-center justify-between gap-4");
    actionRow.append(untimedWrap, startBtn);
    card.append(actionRow);
    card.append(
      el(
        "p",
        "text-xs text-[var(--muted-foreground)]",
        "Note: Google Cloud uses scaled scoring and does not publish an official passing percentage; 70% is used here as a study benchmark."
      )
    );
    mockStage.append(card);
  }

  function renderMockActive() {
    const { questions, answers, flagged, untimed } = mockState;

    const topBar = el("div", "flex flex-wrap items-center justify-between gap-3 bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl px-4 py-3");
    const leftMeta = el("div", "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm tabular-nums");
    const qPosEl = el("span", "font-bold text-[var(--foreground)]");
    const answeredEl = el("span", "text-[var(--muted-foreground)]");
    const flaggedEl = el("span", "text-[var(--muted-foreground)]");
    leftMeta.append(qPosEl, answeredEl, flaggedEl);

    const rightControls = el("div", "flex flex-wrap items-center gap-2");
    let pauseBtn = null;
    if (!untimed) {
      const clock = el("span", "font-mono text-sm font-bold tabular-nums px-2.5 py-1 rounded-md bg-[var(--card)] border border-[var(--border)]", formatClock(mockState.secondsLeft));
      clock.id = "mock-clock";
      if (mockState.secondsLeft <= 300) clock.style.color = "var(--error)";
      pauseBtn = el("button", "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90", "Pause");
      pauseBtn.type = "button";
      rightControls.append(clock, pauseBtn);
    } else {
      rightControls.append(el("span", "text-xs font-semibold text-[var(--muted-foreground)]", "Untimed mode"));
    }

    const exitBtn = el("button", "px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--card)] text-[var(--muted-foreground)] border border-[var(--border)] cursor-pointer hover:text-[var(--foreground)]", "Discard & Exit");
    exitBtn.type = "button";
    exitBtn.addEventListener("click", exitMockExam);

    const submitBtn = el("button", "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] cursor-pointer hover:opacity-90", "Submit Exam");
    submitBtn.type = "button";
    submitBtn.addEventListener("click", () => {
      const answeredCount = mockState.answers.filter((a) => a !== null).length;
      const missing = questions.length - answeredCount;
      if (missing > 0 && !window.confirm(`You still have ${missing} unanswered question${missing === 1 ? "" : "s"}. Submit exam anyway?`)) {
        return;
      }
      submitMockExam();
    });
    rightControls.append(exitBtn, submitBtn);
    topBar.append(leftMeta, rightControls);
    mockStage.append(topBar);

    const pauseCard = el("div", "bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-8 text-center space-y-3");
    pauseCard.hidden = !mockState.paused;
    pauseCard.append(
      el("h3", "text-lg font-bold text-[var(--foreground)]", "Exam Paused"),
      el("p", "text-sm text-[var(--muted-foreground)]", "The timer is stopped and the current question is hidden.")
    );
    const resumeBtn = el("button", "px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] cursor-pointer", "Resume Exam");
    resumeBtn.type = "button";
    pauseCard.append(resumeBtn);
    mockStage.append(pauseCard);

    const qCard = el("div", "bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5 sm:p-6 space-y-4");
    qCard.hidden = mockState.paused;
    const qHead = el("div", "flex flex-wrap items-center justify-between gap-2");
    const badges = el("div", "flex flex-wrap items-center gap-2 text-xs");
    const flagBtn = el("button", "", "");
    flagBtn.type = "button";
    qHead.append(badges, flagBtn);

    const refMount = el("div", "");
    const promptEl = el("p", "prose-measure font-medium text-[var(--foreground)]");
    promptEl.tabIndex = -1;
    const optsWrap = el("div", "space-y-2 max-w-[70ch]");
    optsWrap.setAttribute("role", "group");

    const navRow = el("div", "flex items-center justify-between gap-3 pt-2 border-t border-[var(--card-border)]");
    const prevBtn = el("button", "px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed", "← Previous");
    prevBtn.type = "button";
    const nextBtn = el("button", "px-3.5 py-2 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed", "Next →");
    nextBtn.type = "button";
    navRow.append(prevBtn, nextBtn);

    qCard.append(qHead, refMount, promptEl, optsWrap, navRow);
    mockStage.append(qCard);

    // Question Navigator Grid (1..50)
    const navGridCard = el("div", "bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 space-y-2.5");
    navGridCard.hidden = mockState.paused;
    const navHead = el("div", "flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]");
    navHead.append(
      el("span", "font-semibold text-[var(--foreground)]", "Question Navigator"),
      el("span", "", "Bold outline = current · Check = answered · Flag = review")
    );
    const grid = el("div", "grid grid-cols-5 sm:grid-cols-10 gap-1.5");
    const gridCells = questions.map((_, idx) => {
      const cell = el("button", "");
      cell.type = "button";
      cell.addEventListener("click", () => goToQuestion(idx, { focusPrompt: true }));
      grid.append(cell);
      return cell;
    });
    navGridCard.append(navHead, grid);
    mockStage.append(navGridCard);

    let optionRows = [];

    function syncTopCounts() {
      const answeredCount = answers.filter((a) => a !== null).length;
      const flaggedCount = flagged.filter(Boolean).length;
      qPosEl.textContent = `Question ${mockState.currentIdx + 1} / ${questions.length}`;
      answeredEl.textContent = `Answered: ${answeredCount}/${questions.length}`;
      flaggedEl.textContent = `Flagged: ${flaggedCount}`;
    }

    function syncGridCell(idx) {
      const cell = gridCells[idx];
      const isCurrent = idx === mockState.currentIdx;
      const isAns = answers[idx] !== null;
      const isFlag = flagged[idx];
      cell.className = `px-2 py-1.5 rounded-md text-xs font-semibold tabular-nums border cursor-pointer transition-colors ${
        isCurrent
          ? "border-2 border-[var(--primary)] bg-[var(--card)] text-[var(--primary)]"
          : isAns
            ? "border-[var(--primary)] bg-[var(--card)] text-[var(--foreground)]"
            : "border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
      }`;
      cell.textContent = `${idx + 1}${isFlag ? "⚑" : isAns ? "✓" : ""}`;
      cell.setAttribute("aria-label", `Question ${idx + 1}${isAns ? ", answered" : ", unanswered"}${isFlag ? ", flagged" : ""}`);
      if (isCurrent) cell.setAttribute("aria-current", "step");
      else cell.removeAttribute("aria-current");
    }

    function syncFlagButton() {
      const isFlagged = flagged[mockState.currentIdx];
      flagBtn.className = `px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
        isFlagged
          ? "bg-[var(--sidebar)] text-[var(--warning)] border-[var(--warning)]"
          : "bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:text-[var(--foreground)]"
      }`;
      flagBtn.textContent = isFlagged ? "⚑ Flagged" : "Flag for review";
      flagBtn.setAttribute("aria-pressed", String(isFlagged));
    }

    function syncOptionButtons() {
      const chosen = answers[mockState.currentIdx];
      optionRows.forEach(({ btn, letterSpan }, optIdx) => {
        const selected = chosen === optIdx;
        btn.className = `w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
          selected
            ? "bg-[var(--sidebar)] border-[var(--primary)] border-2"
            : "bg-[var(--card)] border-[var(--border)] hover:bg-[var(--sidebar)]"
        }`;
        letterSpan.className = `font-semibold shrink-0 ${selected ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]"}`;
        btn.setAttribute("aria-pressed", String(selected));
      });
    }

    function renderQuestionBody() {
      const idx = mockState.currentIdx;
      const q = questions[idx];

      badges.innerHTML = "";
      badges.append(el("span", "font-semibold text-[var(--primary)]", q.domain));
      if (q.caseStudy) {
        badges.append(el("span", "px-2 py-0.5 rounded-md bg-[var(--sidebar)] border border-[var(--border)] font-semibold text-[var(--foreground)]", `Case Study: ${q.caseStudy}`));
      }

      refMount.innerHTML = "";
      if (q.caseStudy) {
        const ref = renderCaseReferenceDetails(q.caseStudy);
        if (ref) refMount.append(ref);
      }

      promptEl.textContent = q.prompt;
      optsWrap.setAttribute("aria-label", `Answer choices for question ${idx + 1}`);
      optsWrap.innerHTML = "";
      optionRows = q.options.map((optText, optIdx) => {
        const btn = el("button", "");
        btn.type = "button";
        const letterSpan = el("span", "", `${letter(optIdx)}.`);
        const textSpan = el("span", "flex-1 min-w-0 break-words text-[var(--foreground)]", optText);
        btn.append(letterSpan, textSpan);
        btn.addEventListener("click", () => {
          mockState.answers[mockState.currentIdx] = optIdx;
          syncOptionButtons();
          syncTopCounts();
          syncGridCell(mockState.currentIdx);
        });
        optsWrap.append(btn);
        return { btn, letterSpan };
      });

      syncFlagButton();
      syncOptionButtons();
      syncTopCounts();
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === questions.length - 1;
      questions.forEach((_, gIdx) => syncGridCell(gIdx));
    }

    function goToQuestion(nextIdx, { focusPrompt = false } = {}) {
      const prevIdx = mockState.currentIdx;
      if (nextIdx === prevIdx) return;
      mockState.currentIdx = nextIdx;
      renderQuestionBody();
      syncGridCell(prevIdx);
      syncGridCell(nextIdx);
      if (focusPrompt) promptEl.focus({ preventScroll: true });
    }

    flagBtn.addEventListener("click", () => {
      mockState.flagged[mockState.currentIdx] = !mockState.flagged[mockState.currentIdx];
      syncFlagButton();
      syncTopCounts();
      syncGridCell(mockState.currentIdx);
    });

    prevBtn.addEventListener("click", () => {
      const target = Math.max(0, mockState.currentIdx - 1);
      goToQuestion(target, { focusPrompt: target === 0 });
    });

    nextBtn.addEventListener("click", () => {
      const target = Math.min(questions.length - 1, mockState.currentIdx + 1);
      goToQuestion(target, { focusPrompt: target === questions.length - 1 });
    });

    function setPaused(nextPaused) {
      mockState.paused = nextPaused;
      pauseCard.hidden = !nextPaused;
      qCard.hidden = nextPaused;
      navGridCard.hidden = nextPaused;
      if (pauseBtn) pauseBtn.textContent = nextPaused ? "Resume" : "Pause";
      if (nextPaused) resumeBtn.focus();
      else if (pauseBtn) pauseBtn.focus();
    }

    if (pauseBtn) pauseBtn.addEventListener("click", () => setPaused(!mockState.paused));
    resumeBtn.addEventListener("click", () => setPaused(false));

    renderQuestionBody();
  }

  function renderMockResults() {
    const { questions, answers, flagged, elapsedSeconds, untimed } = mockState;
    const total = questions.length;
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 70;

    const summaryCard = el("div", "bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-5 sm:p-6 space-y-5");
    const head = el("div", "flex flex-col sm:flex-row sm:items-center justify-between gap-3");
    const titleWrap = el("div", "space-y-1");
    const verdict = el("h2", "text-xl font-bold", `Mock Exam Result: ${correct} / ${total} (${pct}%)`);
    verdict.style.color = passed ? "var(--success)" : "var(--warning)";
    const sub = el(
      "p",
      "text-sm text-[var(--muted-foreground)]",
      `${passed ? "Above 70% study benchmark." : "Below 70% study benchmark — target weak sections below."} ${
        untimed ? "Completed untimed." : `Time used: ${formatClock(elapsedSeconds)}.`
      } Incorrect answers were added to today's Daily Review.`
    );
    titleWrap.append(verdict, sub);

    const retakeBtn = el("button", "px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] cursor-pointer hover:opacity-90 shrink-0", "Start New Mock Exam");
    retakeBtn.type = "button";
    retakeBtn.addEventListener("click", () => {
      mockState.mode = "intro";
      renderMockStage();
    });
    head.append(titleWrap, retakeBtn);
    summaryCard.append(head);

    const breakdownRows = [
      ...EXAM_SECTIONS.map((s) => ({
        id: s.id,
        label: s.shortTitle,
        href: `#${SECTION_RECOMMENDED_LAB[s.id] || "syllabus"}`,
        items: questions.map((q, i) => ({ q, i })).filter(({ q }) => q.section === s.id)
      })),
      {
        id: "cases",
        label: "Official Case Studies (Subset)",
        href: "#cases",
        items: questions.map((q, i) => ({ q, i })).filter(({ q }) => Boolean(q.caseStudy))
      }
    ];

    const breakdownWrap = el("div", "space-y-2.5 pt-4 border-t border-[var(--card-border)]");
    breakdownWrap.append(el("h3", "text-sm font-bold text-[var(--foreground)]", "Score Breakdown by Section"));
    for (const row of breakdownRows) {
      const rTotal = row.items.length;
      const rCorrect = row.items.reduce((n, { q, i }) => n + (answers[i] === q.answer ? 1 : 0), 0);
      const rPct = rTotal ? Math.round((rCorrect / rTotal) * 100) : 0;
      const weak = rPct < 70;

      const line = el("div", "flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm py-1.5 border-b border-[var(--card-border)] last:border-b-0");
      const nameSpan = el("span", "font-medium text-[var(--foreground)]", row.label);
      const right = el("div", "flex items-center gap-3 tabular-nums");
      const scoreSpan = el("span", "font-semibold", `${rCorrect} / ${rTotal} (${rPct}%)`);
      scoreSpan.style.color = weak ? "var(--warning)" : "var(--success)";
      right.append(scoreSpan);
      if (weak) {
        const link = el("a", "text-xs font-semibold text-[var(--link)] hover:underline", "Review lab →");
        link.href = row.href;
        right.append(link);
      }
      line.append(nameSpan, right);
      breakdownWrap.append(line);
    }
    summaryCard.append(breakdownWrap);
    mockStage.append(summaryCard);

    const reviewHeader = el("div", "flex flex-wrap items-center justify-between gap-3 pt-2");
    reviewHeader.append(el("h3", "text-lg font-bold text-[var(--foreground)]", "Question-by-Question Review"));
    const filterGroup = el("div", "flex flex-wrap items-center gap-1.5");
    filterGroup.setAttribute("role", "group");
    filterGroup.setAttribute("aria-label", "Filter reviewed questions");
    const missedCount = questions.filter((q, i) => answers[i] !== q.answer).length;
    const flaggedCount = flagged.filter(Boolean).length;
    reviewHeader.append(filterGroup);
    mockStage.append(reviewHeader);

    const reviewListMount = el("div", "");
    mockStage.append(reviewListMount);

    function renderReviewList(filterId) {
      reviewListMount.innerHTML = "";
      const visibleItems = questions
        .map((q, i) => ({ q, i }))
        .filter(({ q, i }) => {
          if (filterId === "missed") return answers[i] !== q.answer;
          if (filterId === "flagged") return flagged[i];
          return true;
        });

      if (visibleItems.length === 0) {
        reviewListMount.append(el("p", "text-sm text-[var(--muted-foreground)] py-4", "No questions match this filter."));
        return;
      }

      const list = el("div", "divide-y divide-[var(--card-border)] border-t border-[var(--card-border)]");
      for (const { q, i } of visibleItems) {
        const chosen = answers[i];
        const ok = chosen === q.answer;
        const item = el("article", "py-5 space-y-2.5");
        const meta = el("div", "flex flex-wrap items-center justify-between gap-2 text-xs");
        meta.append(
          el("span", "font-semibold text-[var(--primary)]", `Q${i + 1} · ${q.domain}`),
          el("span", "font-semibold", ok ? "✓ Correct" : chosen === null ? "✗ Unanswered" : "✗ Incorrect")
        );
        meta.lastElementChild.style.color = ok ? "var(--success)" : "var(--error)";

        item.append(meta, el("p", "prose-measure font-medium text-[var(--foreground)]", q.prompt));

        const answerInfo = el("div", "text-xs sm:text-sm space-y-1 p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] max-w-[70ch]");
        if (!ok) {
          const yours = chosen === null ? "No answer selected" : `${letter(chosen)}. ${q.options[chosen]}`;
          answerInfo.append(el("div", "text-[var(--error)] font-medium", `Your answer: ${yours}`));
        }
        answerInfo.append(
          el("div", "text-[var(--success)] font-semibold", `Correct answer: ${letter(q.answer)}. ${q.options[q.answer]}`),
          el("p", "text-[var(--foreground)] pt-1", q.rationale)
        );
        item.append(answerInfo);
        list.append(item);
      }
      reviewListMount.append(list);
    }

    createFilterBar({
      container: filterGroup,
      filters: [
        { id: "missed", label: `Missed (${missedCount})` },
        { id: "flagged", label: `Flagged (${flaggedCount})` },
        { id: "all", label: `All (${total})` }
      ],
      initialId: mockState.reviewFilter,
      onSelect: (id) => {
        mockState.reviewFilter = id;
        renderReviewList(id);
      }
    });
    renderReviewList(mockState.reviewFilter);
  }

  function renderMockStage() {
    mockStage.innerHTML = "";
    mockStage.className = "space-y-5";
    if (mockState.mode === "intro") renderMockIntro();
    else if (mockState.mode === "active") renderMockActive();
    else renderMockResults();
  }

  renderMockStage();
}
