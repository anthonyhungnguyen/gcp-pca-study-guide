import { CLOUD_OPS_TABLE } from "../../data/matrices.js";
import { SRE_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";
import { mapFigure, flow } from "../concept-maps.js";

export function renderSreDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">SRE &amp; Well-Architected Operations (Sections 6.1 &amp; 6.2)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Measure user experience with SLIs, set internal SLO targets tighter than external SLAs, and use error budgets to balance release velocity against reliability.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">SLI (Indicator)</dt>
            <dd class="text-base font-bold mt-0.5">Measured Metric</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Good requests ÷ total, or p99 latency.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">SLO (Objective)</dt>
            <dd class="text-base font-bold mt-0.5">Internal Target</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Tighter than external SLA (e.g. 99.9%).</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">SLA (Agreement)</dt>
            <dd class="text-base font-bold mt-0.5">Customer Contract</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">External promise with SLA credits.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-6);">Error Budget</dt>
            <dd class="text-base font-bold mt-0.5">100% − SLO</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Freeze launches when 100% burned.</dd>
          </div>
        </dl>
      </header>

      <div id="sre-cheat-sheet"></div>

      <!-- 2. Well-Architected Operational Excellence (Section 6.1) -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Well-Architected Operational Excellence Pillar (Section 6.1)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Standardize readiness, automation, incident response, and continuous learning before adding headcount.</p>
        </div>
        <div id="sre-waf-ops-mount"></div>
      </section>

      <!-- 3. Interactive SLO & Error Budget Calculator -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive SLO &amp; Error Budget Burn Calculator</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">See how many minutes of downtime a "number of nines" SLO allows—and how outages trigger error-budget policy.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">SLO Availability Target</span>
            <select id="sre-slo-select" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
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
            <select id="sre-window-select" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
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

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="sre-budget-svg" viewBox="0 0 680 110" class="w-full min-w-[480px] h-auto" role="img" aria-label="SLO error budget burn gauge"></svg>
        </div>

        <div id="sre-diagnosis" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 3. Cloud Operations Matrix & Best Practices -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div id="sre-ops-table-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Operational Excellence &amp; Incident Best Practices</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Alert on Burn Rate, Not Noise:</strong> Page on fast error-budget burn rate (user symptoms) rather than transient single-VM CPU spikes.</li>
            <li><strong class="text-[var(--foreground)]">Blameless Postmortems:</strong> Focus on systemic gaps, missing tests, and automation fixes rather than blaming individuals.</li>
            <li><strong class="text-[var(--foreground)]">Eliminate Toil via Managed Services:</strong> Prefer GKE Autopilot, Cloud Run, and Cloud Logging Log Router automation over manual patching.</li>
          </ul>
        </div>
      </section>

      <!-- 4. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice error budget math, Cloud Logging cost control, and Cloud Trace vs. Profiler.</p>
          </div>
          <span id="sre-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="sre-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#sre-cheat-sheet").appendChild(renderCheatSheet("sre"));
  target.querySelector("#sre-waf-ops-mount").appendChild(
    mapFigure({
      title: "Operational excellence pillar: five continuous practices",
      body: flow(
        [
          { title: "Operational readiness", detail: "Runbooks, SLOs, quotas, and launch checklists", tone: "blue" },
          { title: "Automation", detail: "IaC, Cloud Deploy, and managed services cut toil", tone: "teal" },
          { title: "Incident management", detail: "Burn-rate paging and fast rollback paths", tone: "amber" },
          { title: "Resource optimization", detail: "Drop noisy logs and rightsize capacity", tone: "violet" },
          { title: "Continuous improvement", detail: "Blameless postmortems feed backlog fixes", tone: "green" }
        ],
        { label: "Well-Architected operational excellence practices" }
      )
    })
  );
  target.querySelector("#sre-ops-table-mount").appendChild(renderResponsiveTable(CLOUD_OPS_TABLE));

  const sloSel = target.querySelector("#sre-slo-select");
  const winSel = target.querySelector("#sre-window-select");
  const downSlider = target.querySelector("#sre-down-slider");
  const downVal = target.querySelector("#sre-down-val");
  const svg = target.querySelector("#sre-budget-svg");
  const diagnosis = target.querySelector("#sre-diagnosis");

  // Slider granularity scales with the budget so every SLO/window combination is usable:
  // 99.999% over 30 days is only ~0.43 min, while 99.0% annual is 5,256 min.
  function sliderStepFor(budget) {
    if (budget < 2) return 0.01;
    if (budget < 20) return 0.1;
    if (budget < 200) return 1;
    if (budget < 2000) return 5;
    return 10;
  }

  const round = (value, digits) => Number(value.toFixed(digits));

  function formatMin(value) {
    if (value > 0 && value < 1) return `${round(value, 2)} min (${Math.round(value * 60)} s)`;
    return `${round(value, 2).toLocaleString("en-US")} min`;
  }

  function renderSreBudget() {
    const slo = Number(sloSel.value);
    const totalMin = Number(winSel.value);
    // Round to 3 decimals to strip floating-point noise from (100 - 99.9).
    const budgetMin = Math.round((100 - slo) * totalMin * 10) / 1000;

    const step = sliderStepFor(budgetMin);
    const stepDigits = step < 1 ? String(step).split(".")[1].length : 0;
    const maxSlider = round(Math.ceil((budgetMin * 1.5) / step) * step, stepDigits);
    downSlider.step = String(step);
    downSlider.max = String(maxSlider);
    if (Number(downSlider.value) > maxSlider) downSlider.value = String(maxSlider);

    const downtime = round(Number(downSlider.value), stepDigits);
    downVal.textContent = formatMin(downtime);
    downSlider.setAttribute("aria-valuetext", formatMin(downtime));

    // "Exhausted" only when downtime actually reaches the budget; the displayed percentage
    // is floored so 99.5% burned never shows as 100%.
    const ratio = downtime / budgetMin;
    const exhausted = downtime >= budgetMin;
    const consumedPct = exhausted ? Math.floor(ratio * 100) : Math.min(99, Math.floor(ratio * 100));
    const cappedPct = Math.min(100, ratio * 100);
    const remainingMin = Math.max(0, round(budgetMin - downtime, 3));

    let barColor = "var(--success)";
    let policy = "Normal Velocity: Ship features & run planned experiments freely.";
    if (exhausted) {
      barColor = "var(--error)";
      policy = "Budget Exhausted! Freeze non-critical feature launches and focus engineering on reliability fixes.";
    } else if (ratio >= 0.75) {
      barColor = "var(--warning)";
      policy = "Warning Zone (≥75% burned): Tighten canary gates and review top incident drivers.";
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

    add("text", { x: 16, y: 24, "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, `Allowed Error Budget: ${formatMin(budgetMin)} (${slo}% SLO)`);
    add("text", { x: 664, y: 24, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: barColor }, `${consumedPct}% Burned`);

    const barX = 16;
    const barY = 38;
    const barW = 648;
    const barH = 34;
    add("rect", { x: barX, y: barY, width: barW, height: barH, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.5 });
    if (cappedPct > 0) {
      add("rect", { x: barX, y: barY, width: Math.max(1, Math.round((cappedPct / 100) * barW)), height: barH, rx: 8, fill: barColor });
    }
    add("text", { x: 16, y: 94, "font-size": 12, fill: "var(--muted-foreground)" }, `Simulated outage: ${formatMin(downtime)}  •  Remaining budget: ${formatMin(remainingMin)}`);

    diagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Allowed Downtime</div>
        <div class="text-base font-bold tabular-nums">${formatMin(budgetMin)}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Budget Remaining</div>
        <div class="text-base font-bold tabular-nums" style="color: ${barColor};">${formatMin(remainingMin)}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs" style="color: ${barColor};">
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
