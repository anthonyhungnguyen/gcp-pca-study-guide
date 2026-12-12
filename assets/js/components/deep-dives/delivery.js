import { MIGRATION_TOOLING_TABLE } from "../../data/matrices.js";
import { DELIVERY_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderDeliveryDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">CI/CD, Migrations &amp; Implementation (Sections 4 &amp; 5)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Automate progressive rollouts with Cloud Build + Cloud Deploy, pick migration tools by acceptable downtime and WAN bandwidth, and govern APIs with Apigee or API Gateway.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">Cloud Build + Deploy</dt>
            <dd class="text-base font-bold mt-0.5">Managed CI/CD</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Canary/rolling rollouts + gates.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">Apigee vs. API GW</dt>
            <dd class="text-base font-bold mt-0.5">API Management</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Monetization vs. lightweight proxy.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">DMS &amp; Datastream</dt>
            <dd class="text-base font-bold mt-0.5">Near-Zero Downtime</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">DB migrations &amp; live BigQuery CDC.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">Gemini Cloud Assist</dt>
            <dd class="text-base font-bold mt-0.5">AI-Assisted Ops</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Troubleshooting &amp; IaC guidance.</dd>
          </div>
        </dl>
      </header>

      <div id="delivery-cheat-sheet"></div>

      <!-- 2. Interactive Progressive Delivery Visualizer -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive Progressive Delivery Visualizer</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Compare Canary, Blue/Green, and Rolling Updates across deployment stages to inspect blast radius, rollback speed, and capacity cost.</p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
            <span class="font-semibold text-[var(--muted-foreground)]">Deployment Strategy:</span>
            <select id="delivery-strategy" class="max-w-full min-w-0 px-2.5 py-1 rounded-md text-xs bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="canary">Canary (Cloud Deploy / Load Balancer Split)</option>
              <option value="bluegreen">Blue/Green (Instant Cutover)</option>
              <option value="rolling">Rolling Update (MIG / K8s Deployment)</option>
            </select>
          </label>
          <label class="flex items-center gap-2.5 min-w-0">
            <span class="font-semibold text-[var(--muted-foreground)]">Rollout Stage:</span>
            <input id="delivery-stage" type="range" min="0" max="3" step="1" value="1" class="w-36 sm:w-44 accent-[var(--primary)]" />
            <span id="delivery-stage-label" class="font-mono font-bold tabular-nums text-[var(--foreground)]">Stage 1</span>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="delivery-rollout-svg" viewBox="0 0 680 190" class="w-full min-w-[520px] h-auto" role="img" aria-label="Deployment traffic split between stable v1 and new v2"></svg>
        </div>

        <div id="delivery-metrics" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 3. Migration Tooling & API Rules -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div id="delivery-migration-table-mount"></div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2">
            <h3 class="text-base font-semibold">Apigee vs. API Gateway</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Apigee:</strong> Full lifecycle enterprise API platform—developer portals, API monetization, advanced OAuth/quota mediation, and hybrid/multi-cloud deployment.</li>
              <li><strong class="text-[var(--foreground)]">API Gateway:</strong> Lightweight serverless proxy for Cloud Run, Cloud Functions, and App Engine when you need OpenAPI routing + JWT/API-key auth.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h3 class="text-base font-semibold">Release Readiness &amp; Support</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Pre-cutover validation:</strong> Run load tests and DR failover drills before DNS/Load Balancer cutover, and request quota increases early.</li>
              <li><strong class="text-[var(--foreground)]">Support &amp; TAMs:</strong> Engage Technical Account Managers and Event Management Service ahead of major launches or Black Friday spikes.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 4. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Test Transfer Appliance thresholds, Datastream CDC, and Cloud Deploy rollouts.</p>
          </div>
          <span id="delivery-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="delivery-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#delivery-cheat-sheet").appendChild(renderCheatSheet("delivery"));
  target.querySelector("#delivery-migration-table-mount").appendChild(renderResponsiveTable(MIGRATION_TOOLING_TABLE));

  const stratSel = target.querySelector("#delivery-strategy");
  const stageSlider = target.querySelector("#delivery-stage");
  const stageLabel = target.querySelector("#delivery-stage-label");
  const svg = target.querySelector("#delivery-rollout-svg");
  const metrics = target.querySelector("#delivery-metrics");

  const strategyProfiles = {
    canary: {
      splits: [
        { v1: 100, v2: 0, note: "Baseline (v1 only)" },
        { v1: 90, v2: 10, note: "10% Canary Validation" },
        { v1: 50, v2: 50, note: "50% Expanded Canary" },
        { v1: 0, v2: 100, note: "100% Promoted to v2" }
      ],
      blast: "Low (10% initial exposure)",
      rollback: "Instant (shift traffic weight back to 0%)",
      cost: "Minimal extra capacity (+10%–20%)"
    },
    bluegreen: {
      splits: [
        { v1: 100, v2: 0, note: "Blue live, Green idle/smoke-tested" },
        { v1: 100, v2: 0, note: "Green verified internally before switch" },
        { v1: 0, v2: 100, note: "Instant DNS/LB flip to Green (v2)" },
        { v1: 0, v2: 100, note: "Blue retained briefly for instant rollback" }
      ],
      blast: "High on cutover (0% → 100% flip)",
      rollback: "Instant (flip LB back to Blue)",
      cost: "2x capacity during cutover window"
    },
    rolling: {
      splits: [
        { v1: 100, v2: 0, note: "All instances on v1" },
        { v1: 67, v2: 33, note: "1/3 instances replaced in place" },
        { v1: 33, v2: 67, note: "2/3 instances replaced in place" },
        { v1: 0, v2: 100, note: "All instances updated to v2" }
      ],
      blast: "Medium (grows with each batch)",
      rollback: "Slow (must roll backward instance-by-instance)",
      cost: "Low (only surge capacity, e.g. +1 instance)"
    }
  };

  function renderDeliverySvg() {
    const profile = strategyProfiles[stratSel.value];
    const stIdx = Number(stageSlider.value);
    const st = profile.splits[stIdx];
    stageLabel.textContent = `Stage ${stIdx}`;

    const svgNS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.appendChild(el);
      return el;
    };

    add("text", { x: 24, y: 26, "font-size": 13, "font-weight": "700", fill: "var(--foreground)" }, st.note);

    const barX = 24;
    const barY = 48;
    const barW = 632;
    const barH = 44;
    const v1W = Math.round((st.v1 / 100) * barW);
    const v2W = barW - v1W;

    add("rect", { x: barX, y: barY, width: barW, height: barH, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.5 });
    if (v1W > 0) {
      add("rect", { x: barX, y: barY, width: v1W, height: barH, rx: v2W === 0 ? 8 : 0, fill: "var(--chart-1)" });
    }
    if (v2W > 0) {
      add("rect", { x: barX + v1W, y: barY, width: v2W, height: barH, rx: v1W === 0 ? 8 : 0, fill: "var(--chart-6)" });
    }

    add("rect", { x: 24, y: 118, width: 14, height: 14, rx: 3, fill: "var(--chart-1)" });
    add("text", { x: 46, y: 130, "font-size": 12, "font-weight": "600", fill: "var(--foreground)" }, `v1 Stable: ${st.v1}% traffic`);

    add("rect", { x: 240, y: 118, width: 14, height: 14, rx: 3, fill: "var(--chart-6)" });
    add("text", { x: 262, y: 130, "font-size": 12, "font-weight": "600", fill: "var(--foreground)" }, `v2 Candidate: ${st.v2}% traffic`);

    add("text", { x: 24, y: 164, "font-size": 12, fill: "var(--muted-foreground)" }, "Mixed versions run simultaneously during Canary & Rolling — ensure DB schema changes are backward-compatible!");

    metrics.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block text-[var(--muted-foreground)] mb-0.5">Blast Radius</strong>
        <span class="font-semibold text-[var(--foreground)]">${profile.blast}</span>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block text-[var(--muted-foreground)] mb-0.5">Rollback Speed</strong>
        <span class="font-semibold text-[var(--foreground)]">${profile.rollback}</span>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block text-[var(--muted-foreground)] mb-0.5">Compute Overhead</strong>
        <span class="font-semibold text-[var(--foreground)]">${profile.cost}</span>
      </div>
    `;
  }

  stratSel.addEventListener("change", renderDeliverySvg);
  stageSlider.addEventListener("input", renderDeliverySvg);
  renderDeliverySvg();

  const delAnswers = new Array(DELIVERY_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#delivery-quiz-container"),
    scoreEl: target.querySelector("#delivery-quiz-score"),
    questions: DELIVERY_QUESTIONS,
    answersState: delAnswers
  });
}
