import { clearProgress, loadTheme, saveTheme } from "./state.js";
import { PRACTICE_QUESTIONS } from "./data/quiz.js";
import { mountSyllabus } from "./components/syllabus.js";
import { mountDeepDives } from "./components/deep-dives.js";
import { mountWizardsAndMatrices } from "./components/wizards.js";
import { mountCaseStudies } from "./components/cases.js";
import { mountFlashcards } from "./components/flashcards.js";
import { mountReview } from "./components/review.js";
import { getReviewDeck } from "./data/review-deck.js";
import { countDue, loadReview } from "./review-store.js";
import { renderQuizList } from "./components/quiz.js";
import { renderCheatSheet } from "./components/cheat-sheet.js";

const STUDY_STEPS = [
  { step: "syllabus", route: "syllabus", subtopic: null, label: "1. Exam Syllabus", title: "Exam Syllabus" },
  { step: "deep-dives/requirements", route: "deep-dives", subtopic: "requirements", label: "2. Requirements & Design", title: "Requirements & Design" },
  { step: "deep-dives/finops", route: "deep-dives", subtopic: "finops", label: "3. Business & FinOps", title: "Business & FinOps" },
  { step: "deep-dives/resilience", route: "deep-dives", subtopic: "resilience", label: "4. HA, DR & Latency", title: "HA, DR & Latency" },
  { step: "deep-dives/compute", route: "deep-dives", subtopic: "compute", label: "5. Compute Selection", title: "Compute Selection" },
  { step: "deep-dives/storage", route: "deep-dives", subtopic: "storage", label: "6. Storage & Data", title: "Storage & Data" },
  { step: "deep-dives/cloudnet", route: "deep-dives", subtopic: "cloudnet", label: "7. Cloud Networking", title: "Cloud Networking" },
  { step: "deep-dives/ai", route: "deep-dives", subtopic: "ai", label: "8. AI & ML", title: "AI & ML" },
  { step: "deep-dives/migration", route: "deep-dives", subtopic: "migration", label: "9. Migration Strategy", title: "Migration Strategy" },
  { step: "deep-dives/networking", route: "deep-dives", subtopic: "networking", label: "10. Hybrid Networking", title: "Hybrid Networking" },
  { step: "deep-dives/security", route: "deep-dives", subtopic: "security", label: "11. Security & KMS", title: "Security & KMS" },
  { step: "deep-dives/delivery", route: "deep-dives", subtopic: "delivery", label: "12. CI/CD & Migrations", title: "CI/CD & Migrations" },
  { step: "deep-dives/sre", route: "deep-dives", subtopic: "sre", label: "13. SRE & Cloud Ops", title: "SRE & Cloud Ops" },
  { step: "wizards", route: "wizards", subtopic: null, label: "14. Wizards & Matrices", title: "Wizards & Matrices" },
  { step: "cases", route: "cases", subtopic: null, label: "15. Official Case Studies", title: "Official Case Studies" },
  { step: "flashcards", route: "flashcards", subtopic: null, label: "16. Contrast Flashcards", title: "Contrast Flashcards" },
  { step: "practice", route: "practice", subtopic: null, label: "17. Practice Scenarios", title: "Practice Scenarios" }
];

const ROUTES = ["review", "syllabus", "deep-dives", "wizards", "cases", "flashcards", "practice"];
const SITE_TITLE = "PCA Study Guide";

const prefersReducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

// Maps any hash (valid or not) to a known study step. Unknown routes fall back to the
// syllabus; unknown deep-dive subtopics fall back to the first deep dive.
// Daily Review sits outside the numbered study path, so it has no previous/next step.
const REVIEW_STEP = { step: "review", route: "review", subtopic: null, label: "Daily Review", title: "Daily Review" };

function resolveStep(rawHash) {
  const raw = (rawHash || "").replace(/^#/, "");
  if (raw === REVIEW_STEP.step) return REVIEW_STEP;
  const exact = STUDY_STEPS.find((s) => s.step === raw);
  if (exact) return exact;
  const [route] = raw.split("/");
  if (route === "deep-dives") return STUDY_STEPS.find((s) => s.route === "deep-dives");
  return STUDY_STEPS[0];
}

// Runs one view's mount function in isolation so a failure in one view
// does not prevent navigation and the remaining views from working.
function safeMount(name, viewEl, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`Failed to render "${name}" view`, err);
    if (viewEl) {
      viewEl.innerHTML = "";
      const h1 = document.createElement("h1");
      h1.className = "text-2xl font-bold";
      h1.textContent = "This section failed to load";
      const p = document.createElement("p");
      p.className = "text-sm text-[var(--muted-foreground)]";
      p.textContent = "Try reloading the page. Other sections remain available from the navigation.";
      viewEl.append(h1, p);
    }
    return null;
  }
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle-btn");
  const getEffectiveTheme = () => {
    const explicit = document.documentElement.dataset.theme;
    if (explicit === "light" || explicit === "dark") return explicit;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const updateLabel = () => {
    btn.textContent = getEffectiveTheme() === "dark" ? "Light Mode" : "Dark Mode";
  };

  const saved = loadTheme();
  if (saved) document.documentElement.dataset.theme = saved;
  updateLabel();

  btn.addEventListener("click", () => {
    const next = getEffectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    saveTheme(next);
    updateLabel();
  });
}

function bootstrap() {
  safeMount("theme", null, initThemeToggle);

  const readinessLabel = document.getElementById("readiness-label");
  const readinessBar = document.getElementById("readiness-bar");
  const readinessBarWrap = document.getElementById("readiness-bar-wrap");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-step]"));
  const footerEl = document.getElementById("study-path-footer");
  const viewEls = Object.fromEntries(ROUTES.map((r) => [r, document.getElementById(`view-${r}`)]));

  let syllabusApi = null;
  const updateReadiness = () => {
    if (!syllabusApi) return;
    const { total, checked } = syllabusApi.getStats();
    const pct = total ? Math.round((checked / total) * 100) : 0;
    readinessLabel.textContent = `${checked}/${total} • ${pct}%`;
    readinessBar.style.width = `${pct}%`;
    readinessBarWrap.setAttribute("aria-valuenow", String(pct));
    readinessBarWrap.setAttribute("aria-valuetext", `${checked} of ${total} topics checked (${pct}%)`);
  };

  const reviewBadge = document.getElementById("review-due-badge");
  const reviewLink = document.getElementById("review-nav-link");
  function updateReviewBadge() {
    let due = 0;
    try {
      due = countDue(loadReview(), getReviewDeck());
    } catch (err) {
      console.error("Failed to count review cards", err);
    }
    reviewBadge.textContent = String(due);
    reviewBadge.hidden = due === 0;
    reviewLink.setAttribute("aria-label", due ? `Daily Review, ${due} card${due === 1 ? "" : "s"} due` : "Daily Review");
  }

  let renderedStepKey = null;

  function focusViewHeading(route) {
    const heading = viewEls[route] && viewEls[route].querySelector("h1");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  function renderFooterNav(activeStep) {
    const idx = STUDY_STEPS.indexOf(activeStep);
    const prev = idx > 0 ? STUDY_STEPS[idx - 1] : null;
    const next = idx >= 0 && idx < STUDY_STEPS.length - 1 ? STUDY_STEPS[idx + 1] : null;

    const makeBtn = (target, direction) => {
      const btn = document.createElement("a");
      btn.href = `#${target.step}`;
      btn.className = `${direction === "prev" ? "text-left" : "text-right"} px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--sidebar)] cursor-pointer transition-colors no-underline`;
      const hint = document.createElement("span");
      hint.className = "block text-xs text-[var(--muted-foreground)]";
      hint.textContent = direction === "prev" ? "← Previous" : "Next →";
      const label = document.createElement("span");
      label.className = `text-sm font-semibold ${direction === "prev" ? "text-[var(--foreground)]" : "text-[var(--primary)]"}`;
      label.textContent = target.label;
      btn.append(hint, label);
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        goTo(target);
      });
      return btn;
    };

    footerEl.innerHTML = "";
    footerEl.appendChild(prev ? makeBtn(prev, "prev") : document.createElement("span"));
    if (next) footerEl.appendChild(makeBtn(next, "next"));
  }

  // Renders a resolved study step. Idempotent: rendering the same step twice is a no-op
  // (hashchange and popstate can both fire for one history traversal).
  function renderStep(step, { moveFocus = false, scrollTop = false } = {}) {
    if (step.step === renderedStepKey) return;
    renderedStepKey = step.step;

    for (const r of ROUTES) {
      viewEls[r].hidden = r !== step.route;
    }

    for (const link of navLinks) {
      if (link.dataset.navStep === step.step) {
        link.setAttribute("aria-current", "page");
        link.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else {
        link.removeAttribute("aria-current");
      }
    }

    if (step.route === "deep-dives" && deepDivesApi) {
      deepDivesApi.openTopic(step.subtopic);
    }
    if (step.route === "review" && reviewApi) {
      reviewApi.refresh();
    }

    renderFooterNav(step);
    document.title = `${step.title} — ${SITE_TITLE}`;

    if (moveFocus) focusViewHeading(step.route);
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  // User-initiated navigation: adds a history entry so Back/Forward work.
  function goTo(step) {
    const nextHash = `#${step.step}`;
    if (window.location.hash !== nextHash) {
      history.pushState(null, "", nextHash);
    }
    renderStep(step, { moveFocus: true, scrollTop: true });
  }

  // Location-driven render (initial load, Back/Forward, manual hash edits).
  // Invalid hashes are normalised in place with replaceState.
  function syncFromLocation({ moveFocus }) {
    const step = resolveStep(window.location.hash);
    const canonical = `#${step.step}`;
    if (window.location.hash && window.location.hash !== canonical) {
      history.replaceState(null, "", canonical);
    }
    renderStep(step, { moveFocus, scrollTop: moveFocus });
  }

  const reviewApi = safeMount("review", viewEls["review"], () => mountReview(viewEls["review"]));
  updateReviewBadge();
  window.addEventListener("review:changed", updateReviewBadge);
  window.addEventListener("storage", updateReviewBadge);

  const deepDivesApi = safeMount("deep-dives", viewEls["deep-dives"], () => mountDeepDives(viewEls["deep-dives"]));

  syllabusApi = safeMount("syllabus", viewEls["syllabus"], () =>
    mountSyllabus(viewEls["syllabus"], {
      onProgressChange: updateReadiness,
      onOpenDeepDive: (topicId) => goTo(resolveStep(`deep-dives/${topicId}`))
    })
  );
  updateReadiness();

  resetProgressBtn.addEventListener("click", () => {
    if (!syllabusApi) return;
    if (!window.confirm("Reset your syllabus checklist progress? This cannot be undone.")) return;
    clearProgress();
    syllabusApi.resetCheckboxes();
    updateReadiness();
  });

  safeMount("wizards", viewEls["wizards"], () => mountWizardsAndMatrices(viewEls["wizards"]));
  safeMount("cases", viewEls["cases"], () => mountCaseStudies(viewEls["cases"]));
  safeMount("flashcards", viewEls["flashcards"], () => mountFlashcards(viewEls["flashcards"]));
  safeMount("practice", viewEls["practice"], () => mountPractice(viewEls["practice"]));

  for (const link of navLinks) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      goTo(resolveStep(link.dataset.navStep));
    });
  }

  window.addEventListener("popstate", () => syncFromLocation({ moveFocus: true }));
  window.addEventListener("hashchange", () => syncFromLocation({ moveFocus: true }));
  syncFromLocation({ moveFocus: false });
}

function mountPractice(practiceView) {
  practiceView.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-3 border-b border-[var(--card-border)] pb-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Practice Scenarios</h1>
          <div class="flex items-center gap-3 shrink-0">
            <span id="quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / ${PRACTICE_QUESTIONS.length}</span>
            <button id="reset-quiz-btn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Reset Quiz
            </button>
          </div>
        </div>
        <p class="prose-measure text-[var(--muted-foreground)]">
          Test your architectural judgment across all 6 domains and the 4 official case studies. Each option reveals why the winning choice satisfies the prompt's constraints and why the distractors fail.
        </p>
      </header>

      <div id="practice-cheat-sheet"></div>
      <div id="quiz-container" class="space-y-5"></div>
    </article>
  `;

  let practiceAnswers = new Array(PRACTICE_QUESTIONS.length).fill(null);
  practiceView.querySelector("#practice-cheat-sheet").appendChild(renderCheatSheet("practice"));
  const quizContainer = practiceView.querySelector("#quiz-container");
  const quizScore = practiceView.querySelector("#quiz-score");
  const resetQuizBtn = practiceView.querySelector("#reset-quiz-btn");

  const renderPractice = () => {
    renderQuizList({
      container: quizContainer,
      scoreEl: quizScore,
      questions: PRACTICE_QUESTIONS,
      answersState: practiceAnswers
    });
  };

  resetQuizBtn.addEventListener("click", () => {
    practiceAnswers = new Array(PRACTICE_QUESTIONS.length).fill(null);
    renderPractice();
  });
  renderPractice();
}

bootstrap();
