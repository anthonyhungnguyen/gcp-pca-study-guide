import { CASE_STUDIES } from "../data/case-studies.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function mountCaseStudies(container) {
  container.innerHTML = `
    <div class="space-y-5">
      <div id="cases-cheat-sheet"></div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="space-y-1 max-w-3xl">
          <h2 class="text-base sm:text-lg font-bold">Official PCA Case Studies (~20–30% of Exam)</h2>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
            During the exam you get a split-screen view of the case text. Memorize each company's constraints and compliance boundaries so you don't waste exam time re-reading from scratch.
          </p>
        </div>
        <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] shrink-0">
          4 Active Profiles
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        ${CASE_STUDIES.map((cs, idx) => `
          <article class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2 border-b border-[var(--card-border)] pb-2.5">
              <h3 class="text-base font-bold text-[var(--foreground)]">${idx + 1}. ${cs.title}</h3>
              <span class="px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--sidebar)] border border-[var(--card-border)]" style="color: ${cs.colorVar};">${cs.domainTag}</span>
            </div>
            <div class="space-y-2.5 text-sm">
              <p><strong>Business Goals:</strong> ${cs.goals}</p>
              <p><strong>Constraints &amp; Security:</strong> ${cs.constraints}</p>
              <p><strong>Recommended GCP Stack:</strong> ${cs.stack}</p>
              <p class="text-xs sm:text-sm text-[var(--muted-foreground)] bg-[var(--sidebar)] p-3 rounded-lg border border-[var(--card-border)]">
                <strong class="text-[var(--foreground)]">Exam Traps:</strong> ${cs.traps}
              </p>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
  container.querySelector("#cases-cheat-sheet").appendChild(renderCheatSheet("cases"));
}
