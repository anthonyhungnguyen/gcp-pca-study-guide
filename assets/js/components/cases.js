import { CASE_STUDIES } from "../data/case-studies.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function mountCaseStudies(container) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Official PCA Case Studies (~20–30% of Exam)</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          During the exam you receive a split-screen view of each case study. Know each company's business priorities, compliance guardrails, and technical bottlenecks beforehand so you can evaluate answers rapidly.
        </p>
      </header>

      <div id="cases-cheat-sheet"></div>

      <div class="divide-y divide-[var(--card-border)]">
        ${CASE_STUDIES.map((cs, idx) => `
          <section class="py-8 first:pt-2 space-y-4">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h2 class="text-xl font-bold text-[var(--foreground)]">${idx + 1}. ${cs.title}</h2>
              <span class="text-xs font-semibold" style="color: ${cs.colorVar};">${cs.domainTag}</span>
            </div>
            <dl class="prose-measure space-y-3 text-sm sm:text-base">
              <div>
                <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Business Goals</dt>
                <dd class="mt-0.5 text-[var(--foreground)]">${cs.goals}</dd>
              </div>
              <div>
                <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Constraints &amp; Compliance</dt>
                <dd class="mt-0.5 text-[var(--foreground)]">${cs.constraints}</dd>
              </div>
              <div>
                <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">Recommended GCP Stack</dt>
                <dd class="mt-0.5 text-[var(--foreground)]">${cs.stack}</dd>
              </div>
            </dl>
            <p class="prose-measure text-sm bg-[var(--sidebar)] border border-[var(--card-border)] rounded-lg p-3.5 text-[var(--foreground)]">
              <strong style="color: var(--warning);">Exam Trap:</strong> ${cs.traps}
            </p>
          </section>
        `).join("")}
      </div>
    </article>
  `;
  container.querySelector("#cases-cheat-sheet").appendChild(renderCheatSheet("cases"));
}
