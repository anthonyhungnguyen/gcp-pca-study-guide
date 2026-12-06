import { clearProgress, loadTheme, saveTheme } from "./state.js";
import { PRACTICE_QUESTIONS } from "./data/quiz.js";
import { mountSyllabus } from "./components/syllabus.js";
import { mountDeepDives } from "./components/deep-dives.js";
import { mountWizardsAndMatrices } from "./components/wizards.js";
import { mountCaseStudies } from "./components/cases.js";
import { mountFlashcards } from "./components/flashcards.js";
import { renderQuizList } from "./components/quiz.js";
import { renderCheatSheet } from "./components/cheat-sheet.js";

const STUDY_STEPS = [
  { step: "syllabus", route: "syllabus", subtopic: null, label: "1. Exam Syllabus" },
  { step: "deep-dives/finops", route: "deep-dives", subtopic: "finops", label: "2. Business & FinOps" },
  { step: "deep-dives/migration", route: "deep-dives", subtopic: "migration", label: "3. Migration Strategy" },
  { step: "deep-dives/resilience", route: "deep-dives", subtopic: "resilience", label: "4. HA, DR & Latency" },
  { step: "deep-dives/compute", route: "deep-dives", subtopic: "compute", label: "5. Compute Selection" },
  { step: "deep-dives/networking", route: "deep-dives", subtopic: "networking", label: "6. Hybrid Networking" },
  { step: "deep-dives/security", route: "deep-dives", subtopic: "security", label: "7. Security & KMS" },
  { step: "deep-dives/delivery", route: "deep-dives", subtopic: "delivery", label: "8. CI/CD & Migrations" },
  { step: "deep-dives/sre", route: "deep-dives", subtopic: "sre", label: "9. SRE & Cloud Ops" },
  { step: "wizards", route: "wizards", subtopic: null, label: "10. Wizards & Matrices" },
  { step: "cases", route: "cases", subtopic: null, label: "11. Official Case Studies" },
  { step: "flashcards", route: "flashcards", subtopic: null, label: "12. Contrast Flashcards" },
  { step: "practice", route: "practice", subtopic: null, label: "13. Practice Scenarios" }
];

const ROUTES = ["syllabus", "deep-dives", "wizards", "cases", "flashcards", "practice"];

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
  initThemeToggle();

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
  };

  const deepDivesApi = mountDeepDives(viewEls["deep-dives"]);

  function renderFooterNav(activeStepKey) {
    const idx = STUDY_STEPS.findIndex((s) => s.step === activeStepKey);
    const prev = idx > 0 ? STUDY_STEPS[idx - 1] : null;
    const next = idx >= 0 && idx < STUDY_STEPS.length - 1 ? STUDY_STEPS[idx + 1] : null;

    footerEl.innerHTML = "";
    if (prev) {
      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "text-left px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--sidebar)] cursor-pointer transition-colors";
      prevBtn.innerHTML = `<span class="block text-xs text-[var(--muted-foreground)]">← Previous</span><span class="text-sm font-semibold text-[var(--foreground)]">${prev.label}</span>`;
      prevBtn.addEventListener("click", () => navigateTo(prev.route, { subtopic: prev.subtopic, scrollTop: true }));
      footerEl.appendChild(prevBtn);
    } else {
      footerEl.appendChild(document.createElement("span"));
    }

    if (next) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "text-right px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--sidebar)] cursor-pointer transition-colors";
      nextBtn.innerHTML = `<span class="block text-xs text-[var(--muted-foreground)]">Next →</span><span class="text-sm font-semibold text-[var(--primary)]">${next.label}</span>`;
      nextBtn.addEventListener("click", () => navigateTo(next.route, { subtopic: next.subtopic, scrollTop: true }));
      footerEl.appendChild(nextBtn);
    }
  }

  function navigateTo(route, { updateHash = true, subtopic = null, scrollTop = false } = {}) {
    const targetRoute = ROUTES.includes(route) ? route : "syllabus";
    const resolvedSub = targetRoute === "deep-dives" ? (subtopic || "finops") : null;
    const activeStepKey = targetRoute === "deep-dives" ? `deep-dives/${resolvedSub}` : targetRoute;

    for (const r of ROUTES) {
      viewEls[r].hidden = r !== targetRoute;
    }

    for (const link of navLinks) {
      if (link.dataset.navStep === activeStepKey) {
        link.setAttribute("aria-current", "page");
        link.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else {
        link.removeAttribute("aria-current");
      }
    }

    if (targetRoute === "deep-dives") {
      deepDivesApi.openTopic(resolvedSub);
    }

    renderFooterNav(activeStepKey);

    if (updateHash) {
      const nextHash = `#${activeStepKey}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  syllabusApi = mountSyllabus(viewEls["syllabus"], {
    onProgressChange: updateReadiness,
    onOpenDeepDive: (topicId) => navigateTo("deep-dives", { subtopic: topicId, scrollTop: true })
  });
  updateReadiness();

  resetProgressBtn.addEventListener("click", () => {
    clearProgress();
    syllabusApi.resetCheckboxes();
    updateReadiness();
  });

  mountWizardsAndMatrices(viewEls["wizards"]);
  mountCaseStudies(viewEls["cases"]);
  mountFlashcards(viewEls["flashcards"]);

  // Practice Scenarios View
  const practiceView = viewEls["practice"];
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

  for (const link of navLinks) {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const [r, sub] = link.dataset.navStep.split("/");
      navigateTo(r, { subtopic: sub || null, scrollTop: true });
    });
  }

  const syncFromHash = () => {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) {
      navigateTo("syllabus", { updateHash: false });
      return;
    }
    const [route, subtopic] = raw.split("/");
    navigateTo(route, { updateHash: false, subtopic: subtopic || null });
  };

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
}

bootstrap();
