import { clearProgress, loadTheme, saveTheme } from "./state.js";
import { PRACTICE_QUESTIONS } from "./data/quiz.js";
import { mountSyllabus } from "./components/syllabus.js";
import { mountDeepDives } from "./components/deep-dives.js";
import { mountWizardsAndMatrices } from "./components/wizards.js";
import { mountCaseStudies } from "./components/cases.js";
import { renderQuizList } from "./components/quiz.js";
import { renderCheatSheet } from "./components/cheat-sheet.js";

const ROUTES = ["syllabus", "deep-dives", "wizards", "cases", "practice"];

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
  const navLinks = Array.from(document.querySelectorAll("[data-route]"));
  const viewEls = Object.fromEntries(ROUTES.map((r) => [r, document.getElementById(`view-${r}`)]));

  let syllabusApi = null;
  const updateReadiness = () => {
    if (!syllabusApi) return;
    const { total, checked } = syllabusApi.getStats();
    const pct = total ? Math.round((checked / total) * 100) : 0;
    readinessLabel.textContent = `${checked} / ${total} topics (${pct}%)`;
    readinessBar.style.width = `${pct}%`;
    readinessBarWrap.setAttribute("aria-valuenow", String(pct));
  };

  let deepDivesApi = null;
  deepDivesApi = mountDeepDives(viewEls["deep-dives"], {
    onTopicChange: (topicId) => {
      const nextHash = `#deep-dives/${topicId}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }
  });

  function navigateTo(route, { updateHash = true, subtopic = null } = {}) {
    const targetRoute = ROUTES.includes(route) ? route : "syllabus";

    for (const r of ROUTES) {
      const isMatch = r === targetRoute;
      viewEls[r].hidden = !isMatch;
    }

    for (const link of navLinks) {
      const isMatch = link.dataset.route === targetRoute;
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }

    if (targetRoute === "deep-dives" && subtopic) {
      deepDivesApi.openTopic(subtopic);
    }

    if (updateHash) {
      const nextHash = subtopic && targetRoute === "deep-dives" ? `#deep-dives/${subtopic}` : `#${targetRoute}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }
  }

  syllabusApi = mountSyllabus(viewEls["syllabus"], {
    onProgressChange: updateReadiness,
    onOpenDeepDive: (topicId) => {
      navigateTo("deep-dives", { subtopic: topicId });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  updateReadiness();

  resetProgressBtn.addEventListener("click", () => {
    clearProgress();
    syllabusApi.resetCheckboxes();
    updateReadiness();
  });

  mountWizardsAndMatrices(viewEls["wizards"]);
  mountCaseStudies(viewEls["cases"]);

  // Practice Scenarios View
  const practiceView = viewEls["practice"];
  practiceView.innerHTML = `
    <div class="space-y-4">
      <div id="practice-cheat-sheet"></div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 class="text-base sm:text-lg font-bold">PCA Architecture Scenario Practice</h2>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">Test your decision-making across all 6 domains and the 4 official case studies.</p>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          <span id="quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / ${PRACTICE_QUESTIONS.length}</span>
          <button id="reset-quiz-btn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
            Reset Quiz
          </button>
        </div>
      </div>
      <div id="quiz-container" class="space-y-4"></div>
    </div>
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
      navigateTo(link.dataset.route);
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
