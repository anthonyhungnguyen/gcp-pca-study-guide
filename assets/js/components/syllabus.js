import { EXAM_SECTIONS } from "../data/sections.js";
import { loadProgress, saveProgress } from "../state.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function mountSyllabus(container, { onProgressChange, onOpenDeepDive }) {
  container.innerHTML = `
    <div class="space-y-5">
      <div id="syllabus-cheat-sheet"></div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base sm:text-lg font-bold">Exam Weight Distribution by Domain</h2>
          <span class="text-xs text-[var(--muted-foreground)]">Approximate blueprint weighting across 6 sections</span>
        </div>
        <div class="flex h-3.5 w-full rounded-full overflow-hidden border border-[var(--card-border)]" aria-label="Domain weight breakdown">
          ${EXAM_SECTIONS.map((s) => `<div style="width: ${s.weightPct}%; background: ${s.colorVar};" title="${s.title} (${s.weightLabel})"></div>`).join("")}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
          ${EXAM_SECTIONS.map((s) => `
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-sm shrink-0" style="background: ${s.colorVar};"></span>
              <span>${s.shortTitle} (${s.weightLabel})</span>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3.5">
        <label class="flex items-center gap-2.5 flex-1 min-w-0">
          <span class="text-xs font-medium text-[var(--muted-foreground)] shrink-0">Filter topics:</span>
          <input id="topic-filter" type="search" placeholder="e.g. Spanner, KMS, Interconnect, SLO, Gemini..." class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)] placeholder:text-[var(--placeholder)]" />
        </label>
        <div class="flex items-center gap-2 shrink-0">
          <span id="filter-count" class="text-xs text-[var(--muted-foreground)] tabular-nums hidden"></span>
          <button type="button" commandfor="sections-accordion" command="--toggle-all" aria-expanded="false" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
            <span class="label-expand">Expand all</span>
            <span class="label-collapse">Collapse all</span>
          </button>
        </div>
      </div>

      <section id="sections-accordion" class="accordion space-y-3" aria-label="Six Exam Sections"></section>
    </div>
  `;

  container.querySelector("#syllabus-cheat-sheet").appendChild(renderCheatSheet("syllabus"));
  const accordion = container.querySelector("#sections-accordion");
  const saved = loadProgress();

  for (const sec of EXAM_SECTIONS) {
    const details = document.createElement("details");
    details.className = "section-card bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden";
    if (sec.defaultOpen) details.open = true;

    const summary = document.createElement("summary");
    summary.className = "px-4 py-3.5 bg-[var(--sidebar)] border-b border-[var(--card-border)] justify-between";
    summary.innerHTML = `
      <span class="font-semibold text-sm sm:text-base flex-1 min-w-0">${sec.title}</span>
      <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 border border-[var(--border)] bg-[var(--card)] tabular-nums" style="color: ${sec.colorVar};">${sec.weightLabel}</span>
    `;

    const body = document.createElement("div");
    body.className = "p-4 space-y-4";

    const cols = document.createElement("div");
    cols.className = sec.groups.length > 1 ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-3";

    for (const grp of sec.groups) {
      const grpWrap = document.createElement("div");
      grpWrap.className = "space-y-2";

      const grpTitle = document.createElement("div");
      grpTitle.className = "text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]";
      grpTitle.textContent = grp.heading;
      grpWrap.appendChild(grpTitle);

      for (const topic of grp.topics) {
        const label = document.createElement("label");
        label.className = "topic-item flex items-start gap-2.5 p-2 rounded-lg hover:bg-[var(--sidebar)] cursor-pointer";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.className = "topic-check mt-1 accent-[var(--primary)]";
        cb.dataset.topic = topic.id;
        cb.checked = Boolean(saved[topic.id]);

        const span = document.createElement("span");
        span.className = "text-sm flex-1 min-w-0";
        span.innerHTML = `<strong>${topic.title}:</strong> ${topic.detail}`;

        if (topic.deepDiveId) {
          const jumpBtn = document.createElement("button");
          jumpBtn.type = "button";
          jumpBtn.className = "ml-2 inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--primary)] border border-[var(--border)] hover:opacity-90 cursor-pointer align-baseline";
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

      cols.appendChild(grpWrap);
    }

    body.appendChild(cols);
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

  // Filter topics
  const filterInput = container.querySelector("#topic-filter");
  const filterCount = container.querySelector("#filter-count");
  filterInput.addEventListener("input", () => {
    const q = filterInput.value.trim().toLowerCase();
    let visibleCount = 0;

    for (const card of sectionDetails) {
      const items = Array.from(card.querySelectorAll(".topic-item"));
      let cardMatches = 0;
      for (const item of items) {
        const match = !q || item.textContent.toLowerCase().includes(q);
        item.classList.toggle("hidden", !match);
        if (match) {
          cardMatches++;
          visibleCount++;
        }
      }
      card.classList.toggle("hidden", q.length > 0 && cardMatches === 0);
      if (q.length > 0 && cardMatches > 0) card.open = true;
    }

    if (q.length > 0) {
      filterCount.textContent = `${visibleCount} match${visibleCount === 1 ? "" : "es"}`;
      filterCount.classList.remove("hidden");
    } else {
      filterCount.classList.add("hidden");
    }
  });

  // Checkboxes sync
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
