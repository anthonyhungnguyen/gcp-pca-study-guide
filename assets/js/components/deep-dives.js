import { DEEP_DIVES } from "../data/deep-dives.js";
import { FINOPS_DISCOUNT_TABLE } from "../data/matrices.js";
import { FINOPS_QUESTIONS } from "../data/quiz.js";
import { renderResponsiveTable } from "./wizards.js";
import { renderQuizList } from "./quiz.js";

function renderFinopsContent(target) {
  target.innerHTML = `
    <div class="space-y-6">
      <!-- Overview & Quick Reference Strip -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-bold">Business Goals &amp; FinOps (Section 1.1)</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
              The Google Cloud FinOps lifecycle follows <strong>Inform → Optimize → Operate</strong>. Golden exam rule: <em>Rightsize usage first, then optimize rates with CUDs, SUDs, or Spot VMs.</em>
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--sidebar)] border border-[var(--border)] shrink-0" style="color: var(--chart-1);">
            High-Yield Topic
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-1);">Sustained Use (SUDs)</div>
            <div class="text-base font-bold tabular-nums">Up to 30% off</div>
            <p class="text-xs text-[var(--muted-foreground)]">Automatic, zero commitment for N1/N2/N2D/C2/M1/M2. <strong>Not E2.</strong></p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-2);">Flexible CUDs</div>
            <div class="text-base font-bold tabular-nums">28% (1yr) / 46% (3yr)</div>
            <p class="text-xs text-[var(--muted-foreground)]">Spend-based across VM families &amp; regions; pooled at billing account.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-3);">Resource-based CUDs</div>
            <div class="text-base font-bold tabular-nums">Up to 57%–70% off</div>
            <p class="text-xs text-[var(--muted-foreground)]">Locked to region &amp; family (up to 70% on M-series). Enable <strong>Discount Sharing</strong>.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-4);">Spot VMs</div>
            <div class="text-base font-bold tabular-nums">60%–91% off</div>
            <p class="text-xs text-[var(--muted-foreground)]">30-sec preemption notice, no SLA. Fault-tolerant batch &amp; CI/CD only.</p>
          </div>
        </div>
      </section>

      <!-- Visual FinOps Load-Curve Mental Model -->
      <section id="finops-visual-card" class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="space-y-1">
          <h3 class="text-base font-semibold">Visual Mental Model: Layering CUDs, SUDs, On-Demand &amp; Spot VMs</h3>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
            Slide your CUD commitment over a 24-hour demand curve. Size CUDs to the <strong>steady trough (~46%)</strong>; SUDs only cover <em>uncovered</em> steady usage above the CUD line (and disappear on <strong>E2</strong>).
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
            <select id="curve-family" class="px-2.5 py-1 rounded-md text-xs bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="sud-eligible">N2 / C2 / M-series (SUD eligible)</option>
              <option value="e2">E2 (No SUDs — lower baseline)</option>
            </select>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input id="curve-spot-toggle" type="checkbox" checked class="accent-[var(--primary)]" />
            <span class="font-semibold text-[var(--foreground)]">Show Spot VM Batch Jobs</span>
          </label>
        </div>

        <div class="w-full overflow-x-auto">
          <svg id="finops-curve-svg" viewBox="0 0 680 250" class="w-full min-w-[540px] h-auto" role="img" aria-label="24-hour compute demand curve with CUD, SUD, On-Demand, and Spot VM layers"></svg>
        </div>

        <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-1);"></span><span>CUD Covered Baseline</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-3);"></span><span>SUD Covered (Non-E2)</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0 opacity-45" style="background: var(--muted-foreground);"></span><span>On-Demand Spikes / E2</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0" style="background: var(--chart-4);"></span><span>Spot VM Batch (60–91% off)</span></div>
          <div class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm shrink-0 opacity-65" style="background: var(--error);"></span><span>Wasted CUD (Over-committed)</span></div>
        </div>

        <div id="curve-diagnosis" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- Build vs. Buy vs. Modify -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div>
          <h3 class="text-base font-semibold">Build vs. Buy vs. Modify Decision Framework</h3>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">Match the strategy to business differentiation, time-to-market, engineering capacity, and compliance constraints.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[var(--card-border)] pt-4">
          <div class="space-y-2">
            <div class="font-bold text-sm" style="color: var(--chart-2);">BUY (SaaS / Managed / Marketplace)</div>
            <p class="text-xs sm:text-sm">Adopt off-the-shelf SaaS, Cloud Marketplace solutions, or fully managed GCP services for non-differentiating capabilities.</p>
            <ul class="text-xs space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> Identity Platform, Google Workspace, Cloud SQL, Cloud Marketplace SIEM/firewalls.</li>
              <li><strong>Pros:</strong> Fastest time-to-market, lowest ops toil, converts CapEx → predictable OpEx.</li>
              <li><strong>Watch out:</strong> Vendor lock-in, limited deep customization.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <div class="font-bold text-sm" style="color: var(--chart-1);">MODIFY (Replatform / Extend)</div>
            <p class="text-xs sm:text-sm">Retain proven core logic or pre-trained foundations, and modernize the runtime, API layer, or grounding data.</p>
            <ul class="text-xs space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> Containerizing legacy apps onto GKE Autopilot, migrating Oracle → AlloyDB, Apigee wrappers, Vertex AI RAG / fine-tuning Gemini instead of training an LLM from scratch.</li>
              <li><strong>Pros:</strong> Balances speed, existing investment, and cloud elasticity.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <div class="font-bold text-sm" style="color: var(--chart-4);">BUILD (Custom Cloud-Native)</div>
            <p class="text-xs sm:text-sm">Engineer bespoke systems when the software is your core competitive IP or requires strict latency/sovereignty guarantees.</p>
            <ul class="text-xs space-y-1 text-[var(--muted-foreground)] list-disc pl-4">
              <li><strong>Examples:</strong> Proprietary trading/routing engines on Cloud Run + Spanner, custom ML pipelines on Vertex AI.</li>
              <li><strong>Pros:</strong> Full architectural control, tailored differentiation.</li>
              <li><strong>Watch out:</strong> Highest engineering &amp; ongoing maintenance TCO.</li>
            </ul>
          </div>
        </div>
        <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs">
          <strong>PCA Exam Trigger Phrases:</strong> <em>"Minimize operational overhead / small team"</em> → <strong>Buy / Managed</strong>; <em>"Core competitive differentiator / unique algorithm"</em> → <strong>Build</strong>; <em>"Preserve existing investments / bring existing licenses (BYOL) / modernize gradually"</em> → <strong>Modify / Replatform</strong> (e.g., Sole-Tenant Nodes for per-socket/core BYOL).
        </div>
      </section>

      <!-- TCO & FinOps Governance -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <h3 class="text-base font-semibold">Total Cost of Ownership (TCO) &amp; FinOps Governance</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-[var(--card-border)] pt-4">
          <div class="space-y-2">
            <div class="text-sm font-bold">Hidden TCO Cost Drivers</div>
            <ul class="text-xs sm:text-sm space-y-1.5 list-disc pl-4">
              <li><strong>Network Egress:</strong> Cross-zone, cross-region, and internet egress fees add up fast. Mitigate with <strong>Cloud CDN</strong>, regional co-location, and Interconnect (lower egress rates).</li>
              <li><strong>Storage Classes &amp; Minimum Durations:</strong> Nearline (30d), Coldline (90d), Archive (365d) charge early-deletion &amp; retrieval fees—use <strong>Autoclass</strong> or Lifecycle policies.</li>
              <li><strong>OS &amp; Database Licensing:</strong> Evaluate PAYG vs. BYOL (Sole-Tenant Nodes with node affinity) vs. refactoring SQL Server/Oracle to PostgreSQL/AlloyDB.</li>
              <li><strong>Operational Labor (Toil):</strong> Self-managed VMs/OSS databases may appear cheaper per hour than Cloud Run or Spanner, but staff patching/HA ops raise true TCO.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <div class="text-sm font-bold">GCP FinOps &amp; TCO Tooling</div>
            <ul class="text-xs sm:text-sm space-y-1.5 list-disc pl-4">
              <li><strong>Migration Center &amp; Pricing Calculator:</strong> Automated on-prem asset discovery, rightsize modeling, and cloud TCO estimation before migrating.</li>
              <li><strong>FinOps Hub:</strong> Central command center displaying FinOps score, realized vs. potential savings, and prioritized Active Assist actions.</li>
              <li><strong>Cloud Billing Export to BigQuery:</strong> Granular line-item export paired with <strong>Labels</strong> (<code>env</code>, <code>team</code>, <code>cost-center</code>) and Looker Studio for chargeback/showback.</li>
              <li><strong>Budgets &amp; Alerts:</strong> Threshold notifications via email or Pub/Sub. <span style="color: var(--warning);" class="font-semibold">Exam Trap:</span> Budgets do <em>not</em> automatically stop spend—wire a Pub/Sub budget alert to a Cloud Run Function to cap non-prod spend.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Compute Discount Matrix + Nuances -->
      <div id="finops-discount-table-mount" class="space-y-3"></div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 text-xs sm:text-sm space-y-1.5">
        <div class="font-semibold">Critical PCA Exam Nuances</div>
        <ul class="list-disc pl-5 space-y-1 text-[var(--muted-foreground)]">
          <li><strong>No double-dipping on SUDs + CUDs:</strong> CUDs cover baseline vCPUs first; SUDs only discount <em>uncovered</em> on-demand usage exceeding the commitment.</li>
          <li><strong>Discount Sharing:</strong> Resource-based CUDs stay trapped in a single project unless <strong>Discount Sharing</strong> is enabled on the Cloud Billing account; Flexible/spend-based CUDs share across the billing account automatically.</li>
          <li><strong>E2 Machine Family:</strong> Priced lower at baseline on-demand, so E2 does <strong>not</strong> receive SUDs—but E2 <em>is</em> eligible for Flexible and Resource-based CUDs.</li>
          <li><strong>Spot VMs:</strong> Always pair with shutdown scripts (handle the 30s preemption signal) and checkpointing to Cloud Storage.</li>
        </ul>
      </div>

      <!-- Interactive FinOps Simulator -->
      <section id="finops-sim" class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-semibold">Interactive FinOps Discount &amp; Strategy Simulator</h3>
            <p class="text-xs text-[var(--muted-foreground)]">Model how workload behavior and commitment terms change your recommended GCP rate strategy.</p>
          </div>
          <span class="text-xs px-2 py-0.5 rounded-md bg-[var(--sidebar)] border border-[var(--card-border)] text-[var(--muted-foreground)]">Illustrative PCA Estimates</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label class="space-y-1.5 block">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Workload Profile</span>
            <select id="sim-profile" class="w-full px-3 py-2 rounded-lg text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="steady-fixed">Steady 24/7 (Fixed region &amp; family)</option>
              <option value="steady-evolving">Steady 24/7 (Evolving families/regions)</option>
              <option value="batch-fault-tolerant">Fault-tolerant Batch / Transcoding / CI</option>
              <option value="spiky-stateless">Unpredictable Bursty HTTP / Events</option>
              <option value="dev-variable">Variable / Short-term Dev &amp; Test</option>
            </select>
          </label>
          <label class="space-y-1.5 block">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Commitment Term</span>
            <select id="sim-term" class="w-full px-3 py-2 rounded-lg text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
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

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="p-3.5 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Recommended Strategy</div>
            <div id="sim-strategy" class="text-sm font-bold mt-0.5 text-[var(--primary)]">—</div>
          </div>
          <div class="p-3.5 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Estimated Discount</div>
            <div id="sim-discount" class="text-base font-bold tabular-nums mt-0.5">—</div>
          </div>
          <div class="p-3.5 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
            <div class="text-xs text-[var(--muted-foreground)]">Est. Monthly / Annual Savings</div>
            <div id="sim-savings" class="text-base font-bold tabular-nums mt-0.5" style="color: var(--success);">—</div>
          </div>
        </div>

        <div id="sim-tip" class="p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs sm:text-sm"></div>
      </section>

      <!-- Rightsizing Playbook -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-3">
        <h3 class="text-base font-semibold">Rightsizing Playbook: 5-Step Order of Operations</h3>
        <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">Never lock in 1- or 3-year CUDs on oversized resources. Follow this sequence:</p>
        <ol class="space-y-2 text-xs sm:text-sm list-decimal pl-5">
          <li><strong>Attribute Spend:</strong> Enable Cloud Billing export to BigQuery and enforce resource labels (<code>env</code>, <code>owner</code>, <code>cost-center</code>) via Terraform/Organization Policy.</li>
          <li><strong>Eliminate Idle Waste:</strong> Apply <strong>Active Assist / Recommender</strong> insights to remove idle VMs, unattached Persistent Disks, unused static IPs, and oversized Cloud SQL instances.</li>
          <li><strong>Rightsize Compute &amp; Schedules:</strong> Downsize low-CPU/RAM VMs, use <strong>Custom Machine Types</strong> when workloads have skewed vCPU-to-memory ratios, enable GKE VPA / Autopilot, and apply <strong>Instance Schedules</strong> to shut down dev/test VMs off-hours.</li>
          <li><strong>Optimize Storage &amp; Network:</strong> Turn on Cloud Storage <strong>Autoclass</strong> or Lifecycle transition rules, cache egress-heavy assets with <strong>Cloud CDN</strong>, and keep chatty microservices in the same zone/region where HA allows.</li>
          <li><strong>Commit Last:</strong> Cover the stable ~70–80% baseline with Resource-based or Flexible CUDs (with <strong>Discount Sharing</strong>), let autoscaling + SUDs absorb spikes, and route fault-tolerant batch to <strong>Spot VMs</strong>.</li>
        </ol>
      </section>

      <!-- FinOps Quick-Check Scenarios -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-semibold">FinOps Quick-Check Scenarios (3)</h3>
            <p class="text-xs text-[var(--muted-foreground)]">Validate your instincts on common PCA cost-optimization traps.</p>
          </div>
          <span id="finops-quiz-score" class="text-xs sm:text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="finops-quiz-container" class="space-y-3"></div>
      </section>
    </div>
  `;

  // Mount Compute Discount Table
  target.querySelector("#finops-discount-table-mount").appendChild(renderResponsiveTable(FINOPS_DISCOUNT_TABLE));

  // Mount Load-Curve SVG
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
        ? "0% CUD on E2: you pay lower E2 on-demand rates, but earn zero SUDs. Add CUDs for steady baseline."
        : "0% CUD: automatic SUDs cushion steady hours (up to 30% off), leaving deep CUD savings on the table.";
    } else if (cud > 46) {
      takeaway = `Over-committed! ${wastePct}% of your CUD spend sits idle during overnight troughs—size CUDs to the ~46% baseline.`;
      takeawayColor = "var(--error)";
    } else if (cud >= 40) {
      takeaway = isE2
        ? "Optimal ~46% trough coverage! Because E2 excludes SUDs, CUDs lock in deep savings while on-demand handles midday peaks."
        : "Optimal trough coverage: 100% CUD utilization with zero waste, while SUDs discount steady uncovered hours.";
      takeawayColor = "var(--success)";
    } else {
      takeaway = "Under-committed: 100% CUD utilization, but steady baseline hours above your CUD line pay higher rates.";
    }

    curveDiagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">CUD Utilization</div>
        <div class="text-base font-bold tabular-nums" style="color: ${wastePct > 0 ? "var(--error)" : "var(--success)"};">${cud === 0 ? "N/A (0% CUD)" : `${utilPct}% (${wastePct}% waste)`}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)]">
        <div class="text-xs text-[var(--muted-foreground)]">Uncovered Demand Share</div>
        <div class="text-base font-bold tabular-nums">${uncoveredPct}% ${isE2 ? "(E2 On-Demand)" : "(SUD + Spike)"}</div>
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs" style="color: ${takeawayColor};">
        <strong>Takeaway:</strong> ${takeaway}
      </div>
    `;
  }

  curveSlider.addEventListener("input", renderFinopsCurve);
  curveFamily.addEventListener("change", renderFinopsCurve);
  curveSpotToggle.addEventListener("change", renderFinopsCurve);
  renderFinopsCurve();

  // Mount FinOps Simulator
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
        pct = 57;
        tip = "<strong>Exam Tip:</strong> Rightsize with Active Assist first, cover ~75–80% steady baseline with Resource-based CUDs (up to 70% on M-series), and enable Discount Sharing on the Cloud Billing account.";
      } else if (term === 1) {
        strategy = "1-Yr Resource-based CUD + Discount Sharing";
        pct = 37;
        tip = "<strong>Exam Tip:</strong> A 1-year Resource-based CUD yields ~37% savings for predictable regional workloads without locking into a 3-year hardware horizon.";
      } else {
        strategy = "Sustained Use Discounts (SUDs) or E2 On-Demand";
        pct = 30;
        tip = "<strong>Exam Tip:</strong> Without a commitment, N1/N2/N2D/C2/M-series VMs earn up to 30% SUD automatically; E2 has lower baseline pricing instead of SUDs. Consider a 1-yr CUD for 24/7 workloads.";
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

  // Mount FinOps Quiz
  const finopsAnswers = new Array(FINOPS_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#finops-quiz-container"),
    scoreEl: target.querySelector("#finops-quiz-score"),
    questions: FINOPS_QUESTIONS,
    answersState: finopsAnswers
  });
}

export function mountDeepDives(container) {
  let activeTopicId = "finops";

  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold">Deep Dive Topics</h2>
          <span class="text-xs text-[var(--muted-foreground)]">Focused modules for high-weight PCA exam areas</span>
        </div>
        <div id="deep-dive-pills" class="flex flex-wrap gap-2"></div>
      </div>
      <div id="deep-dive-body"></div>
    </div>
  `;

  const pillsEl = container.querySelector("#deep-dive-pills");
  const bodyEl = container.querySelector("#deep-dive-body");

  function renderPills() {
    pillsEl.innerHTML = "";
    for (const item of DEEP_DIVES) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = item.id === activeTopicId;
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer flex items-center gap-2";
      btn.style.backgroundColor = isActive ? "var(--primary)" : "var(--secondary)";
      btn.style.color = isActive ? "var(--primary-foreground)" : "var(--secondary-foreground)";
      btn.style.borderColor = isActive ? "var(--primary)" : "var(--border)";
      btn.textContent = `${item.title} (${item.sectionRef})${item.status === "planned" ? " • Soon" : ""}`;
      btn.addEventListener("click", () => selectTopic(item.id));
      pillsEl.appendChild(btn);
    }
  }

  function selectTopic(topicId) {
    const found = DEEP_DIVES.find((d) => d.id === topicId) || DEEP_DIVES[0];
    activeTopicId = found.id;
    renderPills();

    if (found.id === "finops") {
      renderFinopsContent(bodyEl);
    } else {
      bodyEl.innerHTML = `
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 space-y-2">
          <h3 class="text-base font-bold">${found.title} (${found.sectionRef})</h3>
          <p class="text-sm text-[var(--muted-foreground)]">${found.summary}</p>
          <p class="text-xs text-[var(--muted-foreground)] pt-1">Planned deep dive module — use the Exam Syllabus, Decision Wizards, and Practice Scenarios meanwhile.</p>
        </div>
      `;
    }
  }

  selectTopic(activeTopicId);

  return {
    openTopic(topicId) {
      selectTopic(topicId);
    }
  };
}
