import { CLOUD_OPS_TABLE } from "../../data/matrices.js";
import { SRE_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderSreDeepDive(target) {
  target.innerHTML = `
    <div class="space-y-6">
      <div id="sre-cheat-sheet"></div>
      <!-- Quick Reference -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-bold">SRE &amp; Well-Architected Operations (Section 6.1)</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Ground operational excellence in measurable SLIs/SLOs, error-budget policies, automated observability, and blameless postmortems.
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--sidebar)] border border-[var(--border)] shrink-0" style="color: var(--chart-6);">
            ~12.5–14% Domain
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-1);">SLI (Indicator)</div>
            <div class="text-base font-bold">Measured Metric</div>
            <p class="text-xs text-[var(--muted-foreground)]">Quantifiable ratio: good requests ÷ valid total requests, or p99 latency &lt; 300ms.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-2);">SLO (Objective)</div>
            <div class="text-base font-bold">Internal Target</div>
            <p class="text-xs text-[var(--muted-foreground)]">Target reliability (e.g. 99.9% over 28d). Stricter than your external SLA.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-3);">SLA (Agreement)</div>
            <div class="text-base font-bold">Customer Contract</div>
            <p class="text-xs text-[var(--muted-foreground)]">External promise with financial credits/penalties if breached.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-6);">Error Budget</div>
            <div class="text-base font-bold">100% − SLO</div>
            <p class="text-xs text-[var(--muted-foreground)]">Allowed unreliability before freezing feature launches to prioritize stability.</p>
          </div>
        </div>
      </section>

      <!-- Interactive SLO & Error Budget Burn Calculator -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="space-y-1">
          <h3 class="text-base font-semibold">Interactive SLO &amp; Error Budget Burn Calculator</h3>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">See how many minutes of downtime a "number of nines" SLO allows—and how incidents burn the error budget.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">SLO Availability Target</span>
            <select id="sre-slo-select" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="99.0">99.0% (2 nines)</option>
              <option value="99.5">99.5%</option>
              <option value="99.9" selected>99.9% (3 nines)</option>
              <option value="99.95">99.95%</option>
              <option value="99.99">99.99% (4 nines)</option>
              <option value="99.999">99.999% (5 nines — Spanner)</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Compliance Window</span>
            <select id="sre-window-select" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="40320">28-Day Rolling (40,320 min)</option>
              <option value="43200" selected>30-Day Month (43,200 min)</option>
              <option value="525600">Annual (525,600 min)</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <div class="flex items-center justify-between font-semibold text-[var(--muted-foreground)]">
              <span>Simulated Downtime</span>
              <span id="sre-down-val" class="font-mono tabular-nums text-[var(--foreground)]">20 min</span>
            </div>
            <input id="sre-down-slider" type="range" min="0" max="120" step="1" value="20" class="w-full accent-[var(--primary)] mt-2" />
          </label>
        </div>

        <div class="w-full overflow-x-auto">
          <svg id="sre-budget-svg" viewBox="0 0 680 110" class="w-full min-w-[480px] h-auto" role="img" aria-label="SLO error budget burn gauge"></svg>
        </div>

        <div id="sre-diagnosis" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- Cloud Operations Suite Matrix -->
      <div id="sre-ops-table-mount" class="space-y-3"></div>

      <!-- Well-Architected Operational Excellence & Postmortems -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 text-xs sm:text-sm space-y-2">
        <h3 class="text-base font-semibold">Operational Excellence &amp; Incident Best Practices</h3>
        <ul class="list-disc pl-5 space-y-1 text-[var(--muted-foreground)]">
          <li><strong>Alert on Burn Rate, Not Noise:</strong> Trigger pages on fast error-budget burn rate (symptoms impacting users) rather than transient single-VM CPU spikes.</li>
          <li><strong>Blameless Postmortems:</strong> Focus on systemic gaps, missing tests, and automation fixes rather than blaming individuals; track action items to completion.</li>
          <li><strong>Eliminate Toil via Managed Services:</strong> Prefer GKE Autopilot, Cloud Run, Cloud SQL/Spanner, and Cloud Logging Log Router automation over manual SSH patching.</li>
        </ul>
      </section>

      <!-- SRE Quick-Check -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-semibold">SRE &amp; Observability Quick-Check Scenarios (3)</h3>
            <p class="text-xs text-[var(--muted-foreground)]">Practice error budget math, Cloud Logging cost control, and Cloud Trace vs. Profiler.</p>
          </div>
          <span id="sre-quiz-score" class="text-xs sm:text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="sre-quiz-container" class="space-y-3"></div>
      </section>
    </div>
  `;

  target.querySelector("#sre-cheat-sheet").appendChild(renderCheatSheet("sre"));
  target.querySelector("#sre-ops-table-mount").appendChild(renderResponsiveTable(CLOUD_OPS_TABLE));

  const sloSel = target.querySelector("#sre-slo-select");
  const winSel = target.querySelector("#sre-window-select");
  const downSlider = target.querySelector("#sre-down-slider");
  const downVal = target.querySelector("#sre-down-val");
  const svg = target.querySelector("#sre-budget-svg");
  const diagnosis = target.querySelector("#sre-diagnosis");

  function renderSreBudget() {
    const slo = Number(sloSel.value);
    const totalMin = Number(winSel.value);
    const budgetMin = Number(((100 - slo) / 100 * totalMin).toFixed(2));

    // Scale slider ceiling sensibly so 99.999% and 99.0% are both explorable
    const maxSlider = Math.max(30, Math.min(600, Math.ceil(budgetMin * 2.5)));
    downSlider.max = String(maxSlider);
    if (Number(downSlider.value) > maxSlider) downSlider.value = String(maxSlider);

    const downtime = Number(downSlider.value);
    downVal.textContent = `${downtime} min`;

    const consumedPct = budgetMin === 0 ? 100 : Math.round((downtime / budgetMin) * 100);
    const cappedPct = Math.min(100, consumedPct);
    const remainingMin = Math.max(0, Number((budgetMin - downtime).toFixed(2)));

    let barColor = "var(--success)";
    let policy = "Normal Velocity: Ship features & run planned experiments freely.";
    if (consumedPct >= 100) {
      barColor = "var(--error)";
      policy = "Budget Exhausted! Freeze non-critical feature launches and focus engineering on reliability fixes.";
    } else if (consumedPct >= 75) {
      barColor = "var(--warning)";
      policy = "Warning Zone (>75% burned): Tighten canary gates and review top incident drivers.";
    }

    const svgNS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.appendChild(el);
      return el;
    };

    add("text", { x: 16, y: 24, "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, `Allowed Error Budget: ${budgetMin} min (${slo}% SLO)`);
    add("text", { x: 664, y: 24, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: barColor }, `${consumedPct}% Burned`);

    const barX = 16;
    const barY = 38;
    const barW = 648;
    const barH = 34;
    add("rect", { x: barX, y: barY, width: barW, height: barH, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.5 });
    if (cappedPct > 0) {
      add("rect", { x: barX, y: barY, width: Math.round((cappedPct / 100) * barW), height: barH, rx: 8, fill: barColor });
    }
    add("text", { x: 16, y: 94, "font-size": 12, fill: "var(--muted-foreground)" }, `Simulated outage: ${downtime} min  •  Remaining budget: ${remainingMin} min`);

    diagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Allowed Downtime</div>
        <div class="text-base font-bold tabular-nums">${budgetMin} min</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Budget Remaining</div>
        <div class="text-base font-bold tabular-nums" style="color: ${barColor};">${remainingMin} min</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs" style="color: ${barColor};">
        <strong>SRE Policy:</strong> ${policy}
      </div>
    `;
  }

  sloSel.addEventListener("change", renderSreBudget);
  winSel.addEventListener("change", renderSreBudget);
  downSlider.addEventListener("input", renderSreBudget);
  renderSreBudget();

  const sreAnswers = new Array(SRE_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#sre-quiz-container"),
    scoreEl: target.querySelector("#sre-quiz-score"),
    questions: SRE_QUESTIONS,
    answersState: sreAnswers
  });
}
