import { EXAM_SECTIONS } from "../data/sections.js";
import { loadProgress, saveProgress } from "../state.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function mountSyllabus(container, { onProgressChange, onOpenDeepDive }) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Exam Syllabus &amp; Readiness</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          The Professional Cloud Architect exam covers six domains. Use the checklist below to track your readiness, filter by keyword, or jump straight into an interactive Deep Dive lab.
        </p>
      </header>

      <div id="syllabus-cheat-sheet"></div>

      <!-- Domain Weight Bar (Flat Editorial Block) -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2 class="text-lg font-bold">Domain Weight Distribution</h2>
          <span class="text-xs text-[var(--muted-foreground)]">Approximate blueprint weighting</span>
        </div>
        <div class="flex h-3 w-full rounded-full overflow-hidden border border-[var(--card-border)]" aria-label="Domain weight breakdown">
          ${EXAM_SECTIONS.map((s) => `<div style="width: ${s.weightPct}%; background: ${s.colorVar};" title="${s.title} (${s.weightLabel})"></div>`).join("")}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-1.5 gap-x-4 text-xs pt-1">
          ${EXAM_SECTIONS.map((s) => `
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background: ${s.colorVar};"></span>
              <span>${s.shortTitle} <span class="text-[var(--muted-foreground)]">(${s.weightLabel})</span></span>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Filter & Expand Controls -->
      <section class="pt-6 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label class="flex items-center gap-2.5 flex-1 min-w-0">
            <span class="text-xs font-semibold text-[var(--muted-foreground)] shrink-0">Filter topics:</span>
            <input id="topic-filter" type="search" placeholder="e.g. Spanner, KMS, Interconnect, SLO, Gemini..." class="w-full max-w-md px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)] placeholder:text-[var(--placeholder)]" />
          </label>
          <div class="flex items-center gap-2.5 shrink-0">
            <span id="filter-count" class="text-xs text-[var(--muted-foreground)] tabular-nums" aria-live="polite" aria-atomic="true"></span>
            <button type="button" commandfor="sections-accordion" command="--toggle-all" aria-expanded="false" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              <span class="label-expand">Expand all</span>
              <span class="label-collapse">Collapse all</span>
            </button>
          </div>
        </div>

        <section id="sections-accordion" class="accordion divide-y divide-[var(--card-border)] border-y border-[var(--card-border)]" aria-label="Six Exam Sections"></section>
      </section>
    </article>
  `;

  container.querySelector("#syllabus-cheat-sheet").appendChild(renderCheatSheet("syllabus"));
  const accordion = container.querySelector("#sections-accordion");
  const saved = loadProgress();

  for (const sec of EXAM_SECTIONS) {
    const details = document.createElement("details");
    details.className = "section-card bg-transparent";
    if (sec.defaultOpen) details.open = true;

    const summary = document.createElement("summary");
    summary.className = "py-4 justify-between hover:text-[var(--primary)] transition-colors";
    summary.innerHTML = `
      <span class="font-semibold text-base flex-1 min-w-0">${sec.title}</span>
      <span class="text-xs font-semibold shrink-0 tabular-nums" style="color: ${sec.colorVar};">${sec.weightLabel}</span>
    `;

    const body = document.createElement("div");
    body.className = "pb-6 pt-1 pl-6 space-y-5";

    for (const grp of sec.groups) {
      const grpWrap = document.createElement("div");
      grpWrap.className = "space-y-2.5";

      const grpTitle = document.createElement("div");
      grpTitle.className = "text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]";
      grpTitle.textContent = grp.heading;
      grpWrap.appendChild(grpTitle);

      for (const topic of grp.topics) {
        const label = document.createElement("label");
        label.className = "topic-item flex items-start gap-3 py-1.5 rounded-md cursor-pointer";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.className = "topic-check mt-1.5 accent-[var(--primary)] shrink-0";
        cb.dataset.topic = topic.id;
        cb.checked = Boolean(saved[topic.id]);

        const span = document.createElement("span");
        span.className = "prose-measure flex-1 min-w-0";
        span.innerHTML = `<strong class="text-[var(--foreground)]">${topic.title}:</strong> <span class="text-[var(--muted-foreground)]">${topic.detail}</span>`;
        // Filter on topic title + detail only (not on button labels such as "Deep Dive").
        label.dataset.search = span.textContent.toLowerCase();

        if (topic.deepDiveId) {
          const jumpBtn = document.createElement("button");
          jumpBtn.type = "button";
          jumpBtn.className = "ml-2 inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--sidebar)] text-[var(--primary)] border border-[var(--border)] hover:opacity-90 cursor-pointer align-baseline";
          jumpBtn.textContent = "Deep Dive →";
          jumpBtn.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            if (onOpenDeepDive) onOpenDeepDive(topic.deepDiveId);
          });
          span.appendChild(jumpBtn);
        }

        label.append(cb, span);
        grpWrap.appendChild(label);
      }

      body.appendChild(grpWrap);
    }

    details.append(summary, body);
    accordion.appendChild(details);
  }

  const toggleAllBtn = container.querySelector('[command="--toggle-all"]');
  const sectionDetails = Array.from(accordion.querySelectorAll(":scope > details"));

  function syncToggleAllBtn() {
    if (!toggleAllBtn) return;
    toggleAllBtn.setAttribute("aria-expanded", String(sectionDetails.every((d) => d.open)));
  }

  function runToggleAll() {
    const expand = toggleAllBtn.getAttribute("aria-expanded") !== "true";
    for (const d of sectionDetails) d.open = expand;
    syncToggleAllBtn();
  }

  document.addEventListener("command", (event) => {
    if (event.command === "--toggle-all") runToggleAll();
  }, { capture: true });

  if (!Object.hasOwn(HTMLButtonElement.prototype, "commandForElement") && toggleAllBtn) {
    toggleAllBtn.addEventListener("click", runToggleAll);
  }

  document.addEventListener("toggle", (event) => {
    if (event.target.matches("#sections-accordion > details")) syncToggleAllBtn();
  }, { capture: true });
  syncToggleAllBtn();

  const filterInput = container.querySelector("#topic-filter");
  const filterCount = container.querySelector("#filter-count");
  filterInput.addEventListener("input", () => {
    const q = filterInput.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const card of sectionDetails) {
      const items = Array.from(card.querySelectorAll(".topic-item"));
      let cardMatches = 0;
      for (const item of items) {
        const match = !q || (item.dataset.search || "").includes(q);
        item.classList.toggle("hidden", !match);
        if (match) {
          cardMatches++;
          visibleCount++;
        }
      }
      card.classList.toggle("hidden", q.length > 0 && cardMatches === 0);
      if (q.length > 0 && cardMatches > 0) card.open = true;
    }

    filterCount.textContent = q.length > 0
      ? `${visibleCount} match${visibleCount === 1 ? "" : "es"}`
      : "";
  });

  const checkboxes = Array.from(container.querySelectorAll(".topic-check"));
  for (const cb of checkboxes) {
    cb.addEventListener("change", () => {
      const next = loadProgress();
      next[cb.dataset.topic] = cb.checked;
      saveProgress(next);
      onProgressChange();
    });
  }

  return {
    getStats() {
      const total = checkboxes.length;
      const checked = checkboxes.filter((cb) => cb.checked).length;
      return { total, checked };
    },
    resetCheckboxes() {
      for (const cb of checkboxes) cb.checked = false;
    }
  };
}
