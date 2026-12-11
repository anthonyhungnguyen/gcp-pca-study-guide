import { DR_PATTERNS_TABLE } from "../../data/matrices.js";
import { RESILIENCE_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderResilienceDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">HA, DR &amp; Latency (Section 1.2)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> High Availability (HA) keeps an app online across local/zonal faults, while Disaster Recovery (DR) restores service after a catastrophic regional outage within your business <strong>RTO</strong> (downtime) and <strong>RPO</strong> (data loss) targets.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">RTO vs. RPO</dt>
            <dd class="text-base font-bold mt-0.5">Time vs. Data</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Max downtime vs. max data loss.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">Cold → Active-Active</dt>
            <dd class="text-base font-bold mt-0.5">4 DR Tiers</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Trade standby cost for lower RTO/RPO.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">Failure Domains</dt>
            <dd class="text-base font-bold mt-0.5">Zone vs. Region</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Regional HA ≠ Multi-region DR.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">Latency &amp; Elasticity</dt>
            <dd class="text-base font-bold mt-0.5">Anycast + CDN</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Premium Tier &amp; Cloud Run min-instances.</dd>
          </div>
        </dl>
      </header>

      <div id="resilience-cheat-sheet"></div>

      <!-- 2. Interactive RTO / RPO & Failover Simulator -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive RTO / RPO &amp; Failover Simulator</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Select a DR pattern and a failure scope to visualize data loss (RPO), recovery downtime (RTO), and which GCP layer handles failover.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">DR Architecture</span>
            <select id="dr-pattern" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="cold">Cold Standby (Backup &amp; Restore)</option>
              <option value="warm" selected>Warm Standby (Pilot Light)</option>
              <option value="hot">Hot Standby (Active-Passive)</option>
              <option value="active">Active-Active (Multi-Region)</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Simulated Failure Scope</span>
            <select id="dr-failure" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="vm">Single VM / Pod Crash</option>
              <option value="zone">Entire Zone Outage</option>
              <option value="region" selected>Full Region Outage</option>
            </select>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="dr-timeline-svg" viewBox="0 0 700 220" class="w-full min-w-[540px] h-auto" role="img" aria-label="RPO and RTO timeline visualization during failure and failover"></svg>
        </div>

        <div id="dr-diagnosis" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 3. Visual Memory Map: Standby Cost vs Recovery Speed -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Visual Memory Map: DR Standby Cost vs. Recovery Speed</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Picture this trade-off curve when balancing budget constraints against strict RTO/RPO requirements.</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="dr-tradeoff-svg" viewBox="0 0 680 260" class="w-full min-w-[520px] h-auto" role="img" aria-label="Standby cost versus recovery speed across Cold, Warm, Hot, and Active-Active DR"></svg>
        </div>
      </section>

      <!-- 4. Comparison Matrix & Core Engineering Concepts -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-8">
        <div id="dr-patterns-table-mount"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Zonal vs. Regional vs. Multi-Regional Failover</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Zonal (Single Zone):</strong> Lowest cost for dev/test or fault-tolerant batch; a single zone failure takes the service down.</li>
              <li><strong class="text-[var(--foreground)]">Regional HA (Multi-Zone):</strong> Regional MIGs, Regional GKE, and Cloud SQL HA (primary + standby across zones) automatically survive a zone outage—<em>not</em> a region loss.</li>
              <li><strong class="text-[var(--foreground)]">Multi-Regional DR:</strong> Global External App LB routes users across regions automatically; pair with Cloud Spanner multi-region (RPO = 0) or cross-region async replicas.</li>
            </ul>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Elasticity &amp; Low-Latency Engineering</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Predictive Elasticity:</strong> Enable <strong>MIG Predictive Autoscaling</strong> for recurring traffic ramps; set Cloud Run <code>min-instances</code> to avoid cold starts and <code>max-instances</code> to protect downstream DBs.</li>
              <li><strong class="text-[var(--foreground)]">Network Tier &amp; Anycast:</strong> Use <strong>Premium Tier</strong> + Global External App LB so traffic enters Google's backbone at the nearest edge PoP rather than traversing the public internet.</li>
              <li><strong class="text-[var(--foreground)]">Caching Near Users:</strong> Place static/API responses in <strong>Cloud CDN</strong> and hot session/read lookups in <strong>Memorystore</strong>.</li>
            </ul>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Backup &amp; Recovery</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Backup and DR Service:</strong> Centralized managed backup for Compute Engine, Persistent Disk, Filestore, Cloud SQL and AlloyDB; backup vaults hold immutable, indelible backups.</li>
              <li><strong class="text-[var(--foreground)]">Disk Snapshots:</strong> Incremental and stored separately from the source disk; use a snapshot schedule. Globally scoped snapshots (the default) can restore to a new disk in any region or project.</li>
              <li><strong class="text-[var(--foreground)]">Cloud SQL:</strong> Automated backups support point-in-time recovery (PITR). A PITR always creates a new instance; it never overwrites the existing one.</li>
              <li><strong class="text-[var(--foreground)]">Cloud Storage:</strong> Object Versioning keeps overwritten or deleted objects as noncurrent versions but does not protect against bucket deletion. Google recommends soft delete, which can also recover objects from a deleted bucket.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 5. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Test RTO/RPO selection, regional HA vs. multi-region DR, and Cloud Run elasticity.</p>
          </div>
          <span id="dr-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="dr-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#resilience-cheat-sheet").appendChild(renderCheatSheet("resilience"));
  target.querySelector("#dr-patterns-table-mount").appendChild(renderResponsiveTable(DR_PATTERNS_TABLE));

  const patSel = target.querySelector("#dr-pattern");
  const failSel = target.querySelector("#dr-failure");
  const timelineSvg = target.querySelector("#dr-timeline-svg");
  const diagnosis = target.querySelector("#dr-diagnosis");

  const patternMeta = {
    cold: {
      name: "Cold Standby (Backup & Restore)",
      rpoLabel: "Hours (Last Snapshot)",
      rtoLabel: "Hours (Rebuild Infra)",
      rpoW: 150,
      rtoW: 210,
      cost: "Lowest (GCS + Terraform only)",
      color: "var(--chart-1)",
      regionPath: "Restore multi-region GCS snapshots and run Terraform to provision VMs/DBs in backup region."
    },
    warm: {
      name: "Warm Standby (Pilot Light)",
      rpoLabel: "Seconds–Minutes (Async)",
      rtoLabel: "~15–60 min (Scale Up)",
      rpoW: 85,
      rtoW: 135,
      cost: "Low–Moderate (Scaled-down core)",
      color: "var(--chart-2)",
      regionPath: "Promote cross-region DB read replica and scale MIG / Cloud Run from minimal pilot footprint."
    },
    hot: {
      name: "Hot Standby (Active-Passive)",
      rpoLabel: "Seconds (Near-Zero)",
      rtoLabel: "Seconds–5 min (LB/DNS Flip)",
      rpoW: 45,
      rtoW: 70,
      cost: "High (100% standby capacity)",
      color: "var(--chart-3)",
      regionPath: "Global LB health check fails over immediately to full-capacity standby region + promoted DB."
    },
    active: {
      name: "Active-Active (Multi-Region)",
      rpoLabel: "0 (Synchronous ACID)",
      rtoLabel: "~0 sec (Auto-Reroute)",
      rpoW: 16,
      rtoW: 24,
      cost: "Highest (2x+ serving regions)",
      color: "var(--chart-6)",
      regionPath: "Anycast Global External App LB drains unhealthy region automatically while Cloud Spanner keeps serving writes."
    }
  };

  function renderTimeline() {
    const p = patternMeta[patSel.value];
    const failure = failSel.value;

    // Cold Standby has no in-region HA: any VM or zone fault is recovered from the last
    // snapshot, so its effective RPO/RTO must match the "snapshot restore" note below.
    const isCold = patSel.value === "cold";
    const isLocalHandled = failure !== "region" && !isCold;
    let effRpoLabel = p.rpoLabel;
    let effRtoLabel = p.rtoLabel;
    let effRpoW = p.rpoW;
    let effRtoW = p.rtoW;
    if (failure !== "region") {
      if (isCold) {
        effRtoLabel = failure === "vm" ? "Minutes–Hours (Scripted Restore)" : p.rtoLabel;
        effRtoW = failure === "vm" ? 120 : p.rtoW;
      } else if (failure === "vm") {
        effRpoLabel = "~0 (Local Replica)";
        effRtoLabel = "Seconds (MIG/K8s Restart)";
        effRpoW = 16;
        effRtoW = 28;
      } else {
        effRpoLabel = "~0 (Regional HA)";
        effRtoLabel = "< 1 min (Zonal HA)";
        effRpoW = 16;
        effRtoW = 36;
      }
    }

    const svgNS = "http://www.w3.org/2000/svg";
    timelineSvg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      timelineSvg.appendChild(el);
      return el;
    };

    const failX = 330;
    const syncX = failX - effRpoW;
    const recX = failX + effRtoW;

    // Baseline timeline
    add("line", { x1: 40, y1: 118, x2: 660, y2: 118, stroke: "var(--border)", "stroke-width": 3 });

    // RPO Window Bar (before failure)
    add("rect", { x: syncX, y: 92, width: effRpoW, height: 22, rx: 4, fill: "var(--warning)", opacity: 0.85 });
    add("text", { x: Math.max(85, syncX + effRpoW / 2), y: 78, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--warning)" }, `RPO: ${effRpoLabel}`);

    // RTO Window Bar (after failure)
    add("rect", { x: failX, y: 92, width: effRtoW, height: 22, rx: 4, fill: "var(--error)", opacity: 0.85 });
    add("text", { x: Math.min(590, failX + effRtoW / 2), y: 146, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--error)" }, `RTO: ${effRtoLabel}`);

    // Failure Strike Marker
    add("line", { x1: failX, y1: 38, x2: failX, y2: 164, stroke: "var(--error)", "stroke-width": 2.5, "stroke-dasharray": "5 3" });
    add("text", { x: failX, y: 28, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--error)" }, "Failure Strikes");

    // Last Sync & Recovered dots
    add("circle", { cx: syncX, cy: 118, r: 6, fill: "var(--chart-1)" });
    add("text", { x: syncX, y: 142, "text-anchor": "end", "font-size": 12, fill: "var(--muted-foreground)" }, "Last Sync");

    add("circle", { cx: recX, cy: 118, r: 6, fill: "var(--success)" });
    add("text", { x: Math.min(650, recX + 6), y: 102, "text-anchor": "start", "font-size": 12, "font-weight": "700", fill: "var(--success)" }, "Recovered");

    // Bottom status note
    add("rect", { x: 24, y: 168, width: 652, height: 36, rx: 7, fill: "var(--sidebar)", stroke: "var(--card-border)" });
    const modeNote = failure === "region"
      ? `Full Region Loss → ${p.name} handles cross-region DR`
      : isLocalHandled
        ? `Local/Zonal Fault → Handled inside primary region by Regional HA (MIG + Cloud SQL HA)`
        : `Zonal/VM Fault on Cold Standby → No HA redundancy; relies on snapshot restore`;
    add("text", { x: 38, y: 191, "font-size": 12, fill: "var(--foreground)" }, modeNote);

    const pathDesc = failure === "region"
      ? p.regionPath
      : failure === "zone"
        ? (isCold ? "Without Regional HA, even a zone outage forces manual restore from snapshots." : "Regional MIG / Regional GKE / Cloud SQL HA automatically promotes a healthy zone in the same region.")
        : (isCold ? "Without Regional HA, a crashed VM is rebuilt from its last snapshot by a manual or scripted restore." : "MIG health check or Kubernetes ReplicaSet restarts/replaces the crashed instance in seconds.");

    diagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block text-[var(--muted-foreground)] mb-0.5">Effective RTO / RPO</strong>
        <span class="font-bold text-[var(--foreground)]">${effRtoLabel} / ${effRpoLabel}</span>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block text-[var(--muted-foreground)] mb-0.5">Standby Cost Profile</strong>
        <span class="font-bold text-[var(--foreground)]">${p.cost}</span>
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-0.5" style="color: ${p.color};">GCP Failover Path</strong>
        <span class="text-[var(--foreground)]">${pathDesc}</span>
      </div>
    `;
  }

  patSel.addEventListener("change", renderTimeline);
  failSel.addEventListener("change", renderTimeline);
  renderTimeline();

  // Render DR Trade-off Scatter SVG
  const trSvg = target.querySelector("#dr-tradeoff-svg");
  const tNS = "http://www.w3.org/2000/svg";
  const tAdd = (tag, attrs, text) => {
    const el = document.createElementNS(tNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    trSvg.appendChild(el);
    return el;
  };
  tAdd("rect", { x: 74, y: 20, width: 576, height: 196, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.2 });
  tAdd("line", { x1: 74, y1: 118, x2: 650, y2: 118, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  tAdd("line", { x1: 362, y1: 20, x2: 362, y2: 216, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  tAdd("text", { x: 362, y: 244, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "Standby Infrastructure Cost →");
  tAdd("text", { x: 24, y: 118, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)", transform: "rotate(-90 24 118)" }, "Recovery Speed (Lower RTO/RPO) →");

  const drPts = [
    { x: 155, y: 185, label: "Cold Standby (Hrs RTO)", color: "var(--chart-1)" },
    { x: 295, y: 132, label: "Warm / Pilot Light (Mins)", color: "var(--chart-2)" },
    { x: 445, y: 84, label: "Hot Standby (Secs–Mins)", color: "var(--chart-3)" },
    { x: 575, y: 46, label: "Active-Active (~0 RTO/RPO)", color: "var(--chart-6)" }
  ];
  for (const pt of drPts) {
    tAdd("circle", { cx: pt.x, cy: pt.y, r: 9, fill: pt.color });
    tAdd("text", { x: pt.x, y: pt.y - 14, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, pt.label);
  }

  const drAnswers = new Array(RESILIENCE_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#dr-quiz-container"),
    scoreEl: target.querySelector("#dr-quiz-score"),
    questions: RESILIENCE_QUESTIONS,
    answersState: drAnswers
  });
}
