import { CASE_STUDIES } from "../data/case-studies.js";
import { renderCheatSheet } from "./cheat-sheet.js";

const ddRow = (label, value) =>
  value
    ? `
              <div>
                <dt class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">${label}</dt>
                <dd class="mt-0.5 text-[var(--foreground)]">${value}</dd>
              </div>`
    : "";

const isHttpUrl = (url) => typeof url === "string" && /^https:\/\//.test(url);

export function mountCaseStudies(container) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Official PCA Case Studies (~20–30% of Exam)</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          During the exam you receive a split-screen view of each case study. The environment and requirements below are paraphrased from Google's official v6.1 case studies (linked for each company); the suggested stack and exam traps are this guide's study notes, not official guidance.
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
            ${isHttpUrl(cs.sourceUrl) ? `
            <p class="text-xs">
              <a href="${cs.sourceUrl}" target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--link)] hover:underline">Official case study (PDF) ↗<span class="sr-only"> for ${cs.title}, opens in a new tab</span></a>
            </p>` : ""}
            <dl class="prose-measure space-y-3 text-sm sm:text-base">
              ${ddRow("Existing Environment", cs.environment)}
              ${ddRow("Business Requirements", cs.goals)}
              ${ddRow("Technical Requirements", cs.constraints)}
              ${ddRow("Suggested GCP Stack (study notes)", cs.stack)}
            </dl>
            ${cs.traps ? `
            <p class="prose-measure text-sm bg-[var(--sidebar)] border border-[var(--card-border)] rounded-lg p-3.5 text-[var(--foreground)]">
              <strong style="color: var(--warning);">Exam Trap (study notes):</strong> ${cs.traps}
            </p>` : ""}
          </section>
        `).join("")}
      </div>
    </article>
  `;
  container.querySelector("#cases-cheat-sheet").appendChild(renderCheatSheet("cases"));
}
