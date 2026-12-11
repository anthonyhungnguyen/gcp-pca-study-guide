import { FINOPS_DISCOUNT_TABLE } from "../../data/matrices.js";
import { FINOPS_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderFinopsDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Business Goals &amp; FinOps (Section 1.1)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Google Cloud FinOps follows <strong>Inform → Optimize → Operate</strong>. Always rightsize idle capacity <em>before</em> locking in commitments, then layer CUDs, SUDs, or Spot VMs by workload stability.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">Sustained Use (SUDs)</dt>
            <dd class="text-base font-bold tabular-nums mt-0.5">Up to 20–30% off</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">30% N1/M1/M2 · 20% N2/N2D/C2. Not E2.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">Flexible CUDs</dt>
            <dd class="text-base font-bold tabular-nums mt-0.5">~28% (1yr) / ~46% (3yr)</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Most families; G2 &amp; Cloud Run lower.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">Resource CUDs</dt>
            <dd class="text-base font-bold tabular-nums mt-0.5">Up to 55%–70%</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">1 region/family + Discount Sharing.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">Spot VMs</dt>
            <dd class="text-base font-bold tabular-nums mt-0.5">60%–91% off</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">30s warning; batch &amp; CI only.</dd>
          </div>
        </dl>
      </header>

      <div id="finops-cheat-sheet"></div>

      <!-- 2. Interactive Visual Mental Model -->
      <section id="finops-visual-card" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Visual Mental Model: Layering CUDs, SUDs, On-Demand &amp; Spot VMs</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">
            Slide your CUD commitment over a 24-hour demand curve. Size CUDs to the <strong>steady trough (~46%)</strong>; SUDs only cover <em>uncovered</em> steady usage above the CUD line (and vanish on <strong>E2</strong>).
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="flex items-center gap-2.5 min-w-0">
            <span class="font-semibold text-[var(--muted-foreground)]">CUD Commitment:</span>
            <input id="curve-cud-slider" type="range" min="0" max="100" step="2" value="46" class="w-36 sm:w-44 accent-[var(--primary)]" />
            <span id="curve-cud-val" class="font-mono font-bold tabular-nums text-[var(--foreground)]">46%</span>
          </label>
          <label class="flex items-center gap-2 min-w-0">
            <span class="font-semibold text-[var(--muted-foreground)]">Machine Family:</span>
            <select id="curve-family" class="px-2.5 py-1 rounded-md text-xs bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="sud-eligible">N2 / C2 / M-series (SUD eligible)</option>
              <option value="e2">E2 (No SUDs — lower baseline)</option>
            </select>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input id="curve-spot-toggle" type="checkbox" checked class="accent-[var(--primary)]" />
            <span class="font-semibold text-[var(--foreground)]">Show Spot VM Batch Jobs</span>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="finops-curve-svg" viewBox="0 0 680 250" class="w-full min-w-[540px] h-auto" role="img" aria-label="24-hour compute demand curve with CUD, SUD, On-Demand, and Spot VM layers"></svg>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-1);"></span><span>CUD Covered Baseline</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-3);"></span><span>SUD Covered (Non-E2)</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0 opacity-45" style="background: var(--muted-foreground);"></span><span>On-Demand Spikes / E2</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-4);"></span><span>Spot VM Batch (60–91% off)</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0 opacity-65" style="background: var(--error);"></span><span>Wasted CUD (Over-committed)</span></div>
        </div>

        <div id="curve-diagnosis" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 2B. Discount vs. Flexibility Scatter Map -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Discount vs. Flexibility Trade-Off Map</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Higher guaranteed savings require either longer commitment lock-in (Resource CUDs) or accepting preemption risk (Spot VMs).</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="finops-scatter-svg" viewBox="0 0 680 260" class="w-full min-w-[520px] h-auto" role="img" aria-label="Discount percentage versus workload flexibility across GCP pricing models"></svg>
        </div>
      </section>

      <!-- 3. Build vs. Buy vs. Modify -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Build vs. Buy vs. Modify</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Match the delivery model to business differentiation, time-to-market, and team capacity.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="space-y-2">
            <h3 class="font-bold text-sm" style="color: var(--chart-2);">BUY (SaaS / Managed / Marketplace)</h3>
            <p class="text-sm text-[var(--foreground)]">Adopt off-the-shelf SaaS or fully managed GCP services for non-differentiating needs.</p>
            <ul class="text-xs sm:text-sm space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> Identity Platform, Cloud SQL, Cloud Marketplace SIEM.</li>
              <li><strong>Benefit:</strong> Fastest launch, lowest ops toil, converts CapEx → OpEx.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h3 class="font-bold text-sm" style="color: var(--chart-1);">MODIFY (Replatform / Extend)</h3>
            <p class="text-sm text-[var(--foreground)]">Keep proven core logic or pre-trained models and modernize runtime or grounding data.</p>
            <ul class="text-xs sm:text-sm space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> GKE Autopilot containers, Oracle → AlloyDB, Vertex AI RAG on Gemini.</li>
              <li><strong>Benefit:</strong> Balances speed, existing investment, and cloud elasticity.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h3 class="font-bold text-sm" style="color: var(--chart-4);">BUILD (Custom Cloud-Native)</h3>
            <p class="text-sm text-[var(--foreground)]">Engineer bespoke systems only when software is your core competitive IP.</p>
            <ul class="text-xs sm:text-sm space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> Custom low-latency routing engines on Cloud Run + Spanner.</li>
              <li><strong>Trade-off:</strong> Maximum differentiation, highest engineering TCO.</li>
            </ul>
          </div>
        </div>
        <p class="prose-measure text-sm bg-[var(--sidebar)] border border-[var(--card-border)] rounded-lg p-3.5">
          <strong>Exam Signal Phrases:</strong> <em>"Minimize operational overhead"</em> → <strong>Buy / Managed</strong>; <em>"Core competitive differentiator"</em> → <strong>Build</strong>; <em>"Bring existing licenses (BYOL)"</em> → <strong>Modify / Sole-Tenant Nodes</strong>.
        </p>
      </section>

      <!-- 4. TCO & FinOps Governance -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <h2 class="text-xl font-bold">Total Cost of Ownership (TCO) &amp; Governance</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Hidden TCO Cost Drivers</h3>
            <ul class="prose-measure text-sm space-y-2 list-disc pl-5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Network Egress:</strong> Cross-zone, cross-region, and internet egress fees add up—mitigate with Cloud CDN, co-location, and Interconnect.</li>
              <li><strong class="text-[var(--foreground)]">Storage Minimum Durations:</strong> Nearline (30d), Coldline (90d), Archive (365d) charge early-deletion &amp; retrieval fees—prefer Autoclass or Lifecycle rules.</li>
              <li><strong class="text-[var(--foreground)]">Licensing &amp; Toil:</strong> Compare PAYG vs. BYOL (Sole-Tenant Nodes) and factor patching/HA labor into VM vs. serverless TCO.</li>
            </ul>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">GCP FinOps Tooling</h3>
            <ul class="prose-measure text-sm space-y-2 list-disc pl-5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Migration Center &amp; FinOps Hub:</strong> Pre-migration TCO discovery plus centralized FinOps score and Active Assist savings tracking.</li>
              <li><strong class="text-[var(--foreground)]">BigQuery Billing Export + Labels:</strong> Granular line-item export paired with <code>env</code>/<code>team</code> labels for department chargeback.</li>
              <li><strong class="text-[var(--foreground)]">Budgets &amp; Alerts Trap:</strong> Budgets only send notifications—wire a Pub/Sub budget alert to a Cloud Run Function to cap runaway dev spend.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 5. Compute Discount Matrix & Nuances -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <div id="finops-discount-table-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Critical PCA Exam Nuances</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">No double-dipping:</strong> CUDs cover baseline vCPUs first; SUDs only discount <em>uncovered</em> on-demand usage above the commitment.</li>
            <li><strong class="text-[var(--foreground)]">Discount Sharing:</strong> Resource-based CUDs are project-scoped by default—enable Discount Sharing at the billing account to pool across projects.</li>
            <li><strong class="text-[var(--foreground)]">G2 &amp; E2 Exceptions:</strong> E2 excludes SUDs (eligible for CUDs). G2 GPU Resource CUDs require mandatory attached reservations; Flexible CUDs cover G2 without reservations.</li>
          </ul>
        </div>
      </section>

      <!-- 6. Interactive FinOps Simulator -->
      <section id="finops-sim" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div>
          <h2 class="text-lg font-bold">Interactive FinOps Discount &amp; Strategy Simulator</h2>
          <p class="text-sm text-[var(--muted-foreground)]">Model how workload behavior and commitment terms change your recommended rate strategy.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label class="space-y-1.5 block">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Workload Profile</span>
            <select id="sim-profile" class="w-full px-3 py-2 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="steady-fixed">Steady 24/7 (Fixed region &amp; family)</option>
              <option value="steady-evolving">Steady 24/7 (Evolving families/regions)</option>
              <option value="batch-fault-tolerant">Fault-tolerant Batch / Transcoding / CI</option>
              <option value="spiky-stateless">Unpredictable Bursty HTTP / Events</option>
              <option value="dev-variable">Variable / Short-term Dev &amp; Test</option>
            </select>
          </label>
          <label class="space-y-1.5 block">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Commitment Term</span>
            <select id="sim-term" class="w-full px-3 py-2 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="0">No Commitment (On-demand / SUD / Spot)</option>
              <option value="1">1-Year Commitment</option>
              <option value="3" selected>3-Year Commitment</option>
            </select>
          </label>
          <label class="space-y-1.5 block">
            <div class="flex items-center justify-between text-xs font-semibold text-[var(--muted-foreground)]">
              <span>Monthly On-Demand Spend</span>
              <span id="sim-spend-val" class="font-mono tabular-nums text-[var(--foreground)]">$10,000</span>
            </div>
            <input id="sim-spend" type="range" min="500" max="50000" step="500" value="10000" class="w-full accent-[var(--primary)] mt-2" />
          </label>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3" aria-live="polite" aria-atomic="true">
          <div class="p-3.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Recommended Strategy</div>
            <div id="sim-strategy" class="text-sm font-bold mt-0.5 text-[var(--primary)]">—</div>
          </div>
          <div class="p-3.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Estimated Discount</div>
            <div id="sim-discount" class="text-base font-bold tabular-nums mt-0.5">—</div>
          </div>
          <div class="p-3.5 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Est. Monthly / Annual Savings</div>
            <div id="sim-savings" class="text-base font-bold tabular-nums mt-0.5" style="color: var(--success);">—</div>
          </div>
        </div>

        <div id="sim-tip" aria-live="polite" aria-atomic="true" class="prose-measure text-sm text-[var(--foreground)]"></div>
      </section>

      <!-- 7. Rightsizing Playbook -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-3">
        <h2 class="text-xl font-bold">Rightsizing Playbook: 5-Step Order of Operations</h2>
        <p class="prose-measure text-sm text-[var(--muted-foreground)]">Never lock in 1- or 3-year CUDs on oversized resources. Follow this sequence:</p>
        <ol class="prose-measure space-y-2 text-sm list-decimal pl-5 text-[var(--muted-foreground)]">
          <li><strong class="text-[var(--foreground)]">Attribute Spend:</strong> Enable Cloud Billing export to BigQuery and enforce resource labels (<code>env</code>, <code>owner</code>, <code>cost-center</code>).</li>
          <li><strong class="text-[var(--foreground)]">Eliminate Idle Waste:</strong> Apply Active Assist / Recommender insights to remove idle VMs, unattached disks, static IPs, and oversized Cloud SQL.</li>
          <li><strong class="text-[var(--foreground)]">Rightsize Compute &amp; Schedules:</strong> Downsize VMs, use Custom Machine Types for skewed CPU/RAM, and schedule off-hours shutdowns for dev/test.</li>
          <li><strong class="text-[var(--foreground)]">Optimize Storage &amp; Egress:</strong> Turn on Autoclass/Lifecycle rules and cache egress-heavy assets behind Cloud CDN.</li>
          <li><strong class="text-[var(--foreground)]">Commit Last:</strong> Cover the ~70–80% steady baseline with CUDs (+ Discount Sharing), absorb spikes via SUDs/autoscaling, and run fault-tolerant batch on Spot VMs.</li>
        </ol>
      </section>

      <!-- 8. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Test your instincts on common FinOps exam traps.</p>
          </div>
          <span id="finops-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="finops-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#finops-cheat-sheet").appendChild(renderCheatSheet("finops"));
  target.querySelector("#finops-discount-table-mount").appendChild(renderResponsiveTable(FINOPS_DISCOUNT_TABLE));

  const curveSlider = target.querySelector("#curve-cud-slider");
  const curveVal = target.querySelector("#curve-cud-val");
  const curveFamily = target.querySelector("#curve-family");
  const curveSpotToggle = target.querySelector("#curve-spot-toggle");
  const curveSvg = target.querySelector("#finops-curve-svg");
  const curveDiagnosis = target.querySelector("#curve-diagnosis");

  const demand24h = [46, 46, 46, 48, 50, 54, 62, 74, 82, 86, 88, 86, 82, 84, 86, 80, 72, 66, 64, 64, 60, 54, 48, 46];
  const spotHours = new Set([0, 1, 2, 3, 4, 21, 22, 23]);

  function renderFinopsCurve() {
    const cud = Number(curveSlider.value);
    const isE2 = curveFamily.value === "e2";
    const showSpot = curveSpotToggle.checked;
    curveVal.textContent = `${cud}%`;

    const svgNS = "http://www.w3.org/2000/svg";
    curveSvg.innerHTML = "";
    const padL = 44;
    const padR = 16;
    const padT = 22;
    const padB = 34;
    const plotW = 680 - padL - padR;
    const plotH = 250 - padT - padB;
    const colW = plotW / demand24h.length;
    const barW = colW - 3;

    const yFor = (pct) => padT + plotH * (1 - pct / 100);
    const addEl = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      curveSvg.appendChild(el);
      return el;
    };

    for (const tick of [0, 25, 50, 75, 100]) {
      const y = yFor(tick);
      addEl("line", {
        x1: padL, y1: y, x2: 680 - padR, y2: y,
        stroke: "var(--border)", "stroke-width": tick === 0 ? 1.5 : 1,
        "stroke-dasharray": tick === 0 ? "" : "3 3", opacity: 0.7
      });
      addEl("text", {
        x: padL - 6, y: y + 4, "text-anchor": "end",
        "font-size": 12, fill: "var(--muted-foreground)"
      }, `${tick}%`);
    }

    let totalDemand = 0;
    let cudUsed = 0;
    const cudTotal = cud * demand24h.length;
    let uncoveredTotal = 0;

    demand24h.forEach((load, hr) => {
      const x = padL + hr * colW + 1.5;
      totalDemand += load;
      const covered = Math.min(load, cud);
      cudUsed += covered;
      const uncovered = Math.max(0, load - cud);
      uncoveredTotal += uncovered;

      if (covered > 0) {
        addEl("rect", {
          x, y: yFor(covered), width: barW, height: yFor(0) - yFor(covered),
          rx: 2, fill: "var(--chart-1)"
        });
      }

      if (uncovered > 0) {
        if (!isE2) {
          const sudTop = Math.min(load, 72);
          const sudHeight = Math.max(0, sudTop - cud);
          if (sudHeight > 0) {
            addEl("rect", {
              x, y: yFor(sudTop), width: barW, height: yFor(cud) - yFor(sudTop),
              rx: 2, fill: "var(--chart-3)"
            });
          }
          const spikeBase = Math.max(cud, 72);
          if (load > spikeBase) {
            addEl("rect", {
              x, y: yFor(load), width: barW, height: yFor(spikeBase) - yFor(load),
              rx: 2, fill: "var(--muted-foreground)", opacity: 0.45
            });
          }
        } else {
          addEl("rect", {
            x, y: yFor(load), width: barW, height: yFor(cud) - yFor(load),
            rx: 2, fill: "var(--muted-foreground)", opacity: 0.45
          });
        }
      }

      if (cud > load) {
        addEl("rect", {
          x, y: yFor(cud), width: barW, height: yFor(load) - yFor(cud),
          rx: 2, fill: "var(--error)", opacity: 0.55,
          stroke: "var(--error)", "stroke-width": 1, "stroke-dasharray": "2 2"
        });
      }

      if (showSpot && spotHours.has(hr)) {
        const spotBase = Math.max(load, cud);
        const spotTop = Math.min(98, spotBase + 16);
        if (spotTop > spotBase) {
          addEl("rect", {
            x, y: yFor(spotTop), width: barW, height: yFor(spotBase) - yFor(spotTop),
            rx: 2, fill: "var(--chart-4)", opacity: 0.9
          });
        }
      }

      if (hr % 4 === 0 || hr === 23) {
        addEl("text", {
          x: x + barW / 2, y: 250 - 10, "text-anchor": "middle",
          "font-size": 12, fill: "var(--muted-foreground)"
        }, `${String(hr).padStart(2, "0")}:00`);
      }
    });

    const cudY = yFor(cud);
    addEl("line", {
      x1: padL, y1: cudY, x2: 680 - padR, y2: cudY,
      stroke: cud > 46 ? "var(--error)" : "var(--foreground)",
      "stroke-width": 2, "stroke-dasharray": "6 4"
    });
    const labelY = cud > 88 ? cudY + 16 : cudY - 6;
    addEl("text", {
      x: 680 - padR - 4, y: labelY, "text-anchor": "end",
      "font-size": 12, "font-weight": "700",
      fill: cud > 46 ? "var(--error)" : "var(--foreground)"
    }, `CUD Line: ${cud}%`);

    const utilPct = cudTotal === 0 ? 100 : Math.round((cudUsed / cudTotal) * 100);
    const wastePct = cudTotal === 0 ? 0 : 100 - utilPct;
    const uncoveredPct = Math.round((uncoveredTotal / totalDemand) * 100);

    let takeaway = "";
    let takeawayColor = "var(--foreground)";
    if (cud === 0) {
      takeaway = isE2
        ? "0% CUD on E2: lower baseline rates, but zero SUDs. Add CUDs for steady baseline."
        : "0% CUD: automatic SUDs cushion steady hours (up to 20–30% off), leaving deep CUD savings unused.";
    } else if (cud > 46) {
      takeaway = `Over-committed! ${wastePct}% of CUD spend sits idle overnight—size CUDs to the ~46% baseline.`;
      takeawayColor = "var(--error)";
    } else if (cud >= 40) {
      takeaway = isE2
        ? "Optimal ~46% trough coverage! CUDs lock deep savings while E2 on-demand handles midday peaks."
        : "Optimal trough coverage: 100% CUD utilization with zero waste, while SUDs discount steady uncovered hours.";
      takeawayColor = "var(--success)";
    } else {
      takeaway = "Under-committed: 100% CUD utilization, but steady baseline hours above your CUD line pay higher rates.";
    }

    curveDiagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">CUD Utilization</div>
        <div class="text-base font-bold tabular-nums" style="color: ${wastePct > 0 ? "var(--error)" : "var(--success)"};">${cud === 0 ? "N/A (0% CUD)" : `${utilPct}% (${wastePct}% waste)`}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Uncovered Demand Share</div>
        <div class="text-base font-bold tabular-nums">${uncoveredPct}% ${isE2 ? "(E2 On-Demand)" : "(SUD + Spike)"}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs" style="color: ${takeawayColor};">
        <strong>Takeaway:</strong> ${takeaway}
      </div>
    `;
  }

  curveSlider.addEventListener("input", renderFinopsCurve);
  curveFamily.addEventListener("change", renderFinopsCurve);
  curveSpotToggle.addEventListener("change", renderFinopsCurve);
  renderFinopsCurve();

  // Render Discount vs Flexibility Scatter Chart
  const scatterSvg = target.querySelector("#finops-scatter-svg");
  const sNS = "http://www.w3.org/2000/svg";
  const sAdd = (tag, attrs, text) => {
    const el = document.createElementNS(sNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    scatterSvg.appendChild(el);
    return el;
  };
  sAdd("rect", { x: 74, y: 20, width: 576, height: 196, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.2 });
  sAdd("line", { x1: 74, y1: 118, x2: 650, y2: 118, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  sAdd("line", { x1: 362, y1: 20, x2: 362, y2: 216, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  sAdd("text", { x: 362, y: 244, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "Workload Flexibility / Low Lock-In →");
  sAdd("text", { x: 24, y: 118, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)", transform: "rotate(-90 24 118)" }, "Max Discount % →");

  const pts = [
    { x: 590, y: 195, label: "On-Demand (0%)", color: "var(--muted-foreground)" },
    { x: 520, y: 145, label: "SUDs (up to 20–30%)", color: "var(--chart-3)" },
    { x: 390, y: 108, label: "Flexible CUD (28–46%)", color: "var(--chart-2)" },
    { x: 185, y: 74, label: "Resource CUD (57–70%)", color: "var(--chart-1)" },
    { x: 465, y: 46, label: "Spot VMs (60–91%, no SLA)", color: "var(--chart-4)" }
  ];
  for (const p of pts) {
    sAdd("circle", { cx: p.x, cy: p.y, r: 9, fill: p.color });
    sAdd("text", { x: p.x, y: p.y - 14, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, p.label);
  }

  const simProfile = target.querySelector("#sim-profile");
  const simTerm = target.querySelector("#sim-term");
  const simSpend = target.querySelector("#sim-spend");
  const simSpendVal = target.querySelector("#sim-spend-val");
  const simStrategy = target.querySelector("#sim-strategy");
  const simDiscount = target.querySelector("#sim-discount");
  const simSavings = target.querySelector("#sim-savings");
  const simTip = target.querySelector("#sim-tip");

  function updateSimulator() {
    const profile = simProfile.value;
    const term = Number(simTerm.value);
    const spend = Number(simSpend.value);
    simSpendVal.textContent = `$${spend.toLocaleString("en-US")}`;

    let strategy = "";
    let pct = 0;
    let tip = "";

    if (profile === "steady-fixed") {
      if (term === 3) {
        strategy = "3-Yr Resource-based CUD + Discount Sharing";
        pct = 55;
        tip = "<strong>Exam Tip:</strong> Rightsize with Active Assist first, cover ~75–80% steady baseline with Resource-based CUDs (up to 70% on M-series), and enable Discount Sharing on the Cloud Billing account.";
      } else if (term === 1) {
        strategy = "1-Yr Resource-based CUD + Discount Sharing";
        pct = 37;
        tip = "<strong>Exam Tip:</strong> A 1-year Resource-based CUD yields ~37% savings for predictable regional workloads without locking into a 3-year hardware horizon.";
      } else {
        strategy = "Sustained Use Discounts (SUDs) or E2 On-Demand";
        pct = 20;
        tip = "<strong>Exam Tip:</strong> Without a commitment, N1/M1/M2 VMs earn up to 30% SUD automatically and N2/N2D/C2 up to 20%; E2 has lower baseline pricing instead of SUDs.";
      }
    } else if (profile === "steady-evolving") {
      if (term === 3) {
        strategy = "3-Yr Compute Flexible CUD (Spend-based)";
        pct = 46;
        tip = "<strong>Exam Tip:</strong> Flexible CUDs (~46% for 3-yr) pool across the billing account and let you switch VM families (e.g. N2 → C3/N4) and regions without losing your discount.";
      } else if (term === 1) {
        strategy = "1-Yr Compute Flexible CUD (Spend-based)";
        pct = 28;
        tip = "<strong>Exam Tip:</strong> 1-year Flexible CUDs (~28% off) cover shifting workloads across regions, projects, and modern VM families automatically.";
      } else {
        strategy = "Sustained Use Discounts (SUDs) + Active Assist";
        pct = 25;
        tip = "<strong>Exam Tip:</strong> If architecture changes are imminent, avoid CUD lock-in and rely on SUDs + rightsizing until the target footprint stabilizes.";
      }
    } else if (profile === "batch-fault-tolerant") {
      strategy = "Spot VMs + Cloud Batch / Checkpointing";
      pct = 75;
      tip = term > 0
        ? "<strong>Exam Warning:</strong> Do NOT buy CUDs for fault-tolerant batch workloads—Spot VMs save 60%–91% with zero commitment! Pair with shutdown scripts for the 30-second preemption notice."
        : "<strong>Exam Tip:</strong> Spot VMs + Cloud Batch deliver 60%–91% savings for transcoding, HPC, and CI runners when jobs checkpoint state to Cloud Storage.";
    } else if (profile === "spiky-stateless") {
      strategy = "Cloud Run (Scale-to-Zero) + Optional Flexible CUD";
      pct = term === 3 ? 25 : term === 1 ? 17 : 15;
      tip = "<strong>Exam Tip:</strong> For unpredictable bursts, paying only per request/active CPU via Cloud Run (scale-to-zero) beats idle VM commitments. Cover only the predictable minimum floor with CUDs.";
    } else {
      strategy = "Instance Schedules + E2 / Active Assist Rightsizing";
      pct = 65;
      tip = term > 0
        ? "<strong>Exam Warning:</strong> Avoid 1- or 3-year CUDs on variable dev/test environments! Shutting down VMs nights &amp; weekends (12h/day, 5d/wk) cuts compute spend by ~65%."
        : "<strong>Exam Tip:</strong> Use Instance Schedules for off-hours shutdown, E2 micro/small shapes, and FinOps Hub + Pub/Sub budget alerts to prevent runaway dev spend.";
    }

    const monthlySave = Math.round(spend * (pct / 100));
    const annualSave = monthlySave * 12;

    simStrategy.textContent = strategy;
    simDiscount.textContent = `~${pct}%`;
    simSavings.textContent = `$${monthlySave.toLocaleString("en-US")}/mo ($${annualSave.toLocaleString("en-US")}/yr)`;
    simTip.innerHTML = tip;
  }

  simProfile.addEventListener("change", updateSimulator);
  simTerm.addEventListener("change", updateSimulator);
  simSpend.addEventListener("input", updateSimulator);
  updateSimulator();

  const finopsAnswers = new Array(FINOPS_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#finops-quiz-container"),
    scoreEl: target.querySelector("#finops-quiz-score"),
    questions: FINOPS_QUESTIONS,
    answersState: finopsAnswers
  });
}
