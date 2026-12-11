import { CASE_STUDIES } from "../data/case-studies.js";
import { renderCheatSheet } from "./cheat-sheet.js";

const isHttpUrl = (url) => typeof url === "string" && /^https:\/\//.test(url);

const bulletList = (items, extraClass = "") =>
  Array.isArray(items) && items.length
    ? `<ul class="list-disc pl-5 space-y-1 ${extraClass}">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`
    : "";

const column = (label, items) =>
  Array.isArray(items) && items.length
    ? `
              <div class="space-y-1.5">
                <h3 class="text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">${label}</h3>
                ${bulletList(items, "text-sm text-[var(--foreground)]")}
              </div>`
    : "";

export function mountCaseStudies(container) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Official PCA Case Studies (~20–30% of Exam)</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          Each exam shows two of these in a split-screen view. Learn the requirements well enough to spot which one a question is testing. Environment and requirements are paraphrased from Google's official v6.1 case studies; "Most likely tested" and "Watch out" are this guide's study notes.
        </p>
      </header>

      <div id="cases-cheat-sheet"></div>

      <div class="divide-y divide-[var(--card-border)]">
        ${CASE_STUDIES.map((cs, idx) => `
          <section class="py-8 first:pt-2 space-y-5">
            <div class="space-y-1">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <h2 class="text-xl font-bold text-[var(--foreground)]">${idx + 1}. ${cs.title}</h2>
                <span class="text-xs font-semibold" style="color: ${cs.colorVar};">${cs.domainTag}</span>
              </div>
              ${cs.summary ? `<p class="prose-measure text-sm text-[var(--muted-foreground)]">${cs.summary}</p>` : ""}
              ${isHttpUrl(cs.sourceUrl) ? `
              <p class="text-xs">
                <a href="${cs.sourceUrl}" target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--link)] hover:underline">Official case study (PDF) ↗<span class="sr-only"> for ${cs.title}, opens in a new tab</span></a>
              </p>` : ""}
            </div>

            <div class="grid gap-5 md:grid-cols-3">
              ${column("Today", cs.environment)}
              ${column("Business needs", cs.business)}
              ${column("Technical needs", cs.technical)}
            </div>

            <div class="grid gap-3 lg:grid-cols-2">
              ${Array.isArray(cs.likelyTested) && cs.likelyTested.length ? `
              <div class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-lg p-3.5 space-y-1.5">
                <h3 class="text-sm font-bold" style="color: var(--primary);">Most likely tested (study notes)</h3>
                ${bulletList(cs.likelyTested, "text-sm text-[var(--foreground)]")}
              </div>` : ""}
              ${Array.isArray(cs.traps) && cs.traps.length ? `
              <div class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-lg p-3.5 space-y-1.5">
                <h3 class="text-sm font-bold" style="color: var(--warning);">Watch out (study notes)</h3>
                ${bulletList(cs.traps, "text-sm text-[var(--foreground)]")}
              </div>` : ""}
            </div>
          </section>
        `).join("")}
      </div>
    </article>
  `;
  container.querySelector("#cases-cheat-sheet").appendChild(renderCheatSheet("cases"));
}
