import { MIGRATION_STRATEGY_TABLE } from "../../data/matrices.js";
import { MIGRATION_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

// Greedy word wrap into at most two lines of roughly maxChars characters.
function wrapWords(text, maxChars) {
  if (text.length <= maxChars) return [text];
  const words = text.split(" ");
  let first = "";
  let i = 0;
  while (i < words.length) {
    const candidate = first ? `${first} ${words[i]}` : words[i];
    if (candidate.length > maxChars && first) break;
    first = candidate;
    i++;
  }
  const rest = words.slice(i).join(" ");
  return rest ? [first, rest] : [first];
}

export function renderMigrationDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Migration Strategy &amp; Cutover Planning (Section 1.4)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Google Cloud migrations follow four structured phases—<strong>Assess → Plan → Deploy → Optimize</strong>. Choose Lift-and-Shift, Replatform, Refactor, or Strangler Fig based on deadline pressure, licensing constraints, and outage tolerance.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">4-Phase Path</dt>
            <dd class="text-base font-bold mt-0.5">Assess → Optimize</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Discover deps before moving waves.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">Lift-and-Shift</dt>
            <dd class="text-base font-bold mt-0.5">Fastest DC Exit</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Zero code changes; optimize later.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">Strangler Fig</dt>
            <dd class="text-base font-bold mt-0.5">Incremental Cutover</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Route endpoint-by-endpoint via LB/Apigee.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">Offline Rule</dt>
            <dd class="text-base font-bold mt-0.5">&gt;1 Week = Appliance</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Ship Transfer Appliance over slow WAN.</dd>
          </div>
        </dl>
      </header>

      <div id="migration-cheat-sheet"></div>

      <!-- 2. Interactive Migration Strategy & Cutover Visualizer -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive Migration Strategy &amp; Cutover Planner</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Adjust your business driver, cutover style, and data transfer constraint to see how the 4-phase plan and transfer tooling adapt.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Business Driver</span>
            <select id="mig-driver" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="urgent">Urgent DC lease expiry (&lt; 6 mo)</option>
              <option value="toil">Cut licensing &amp; OS patching toil</option>
              <option value="scale">Global cloud-native scale</option>
              <option value="zero">Zero-downtime regulated monolith</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Cutover Pattern</span>
            <select id="mig-cutover" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="waves">Phased Waves (Strangler Fig)</option>
              <option value="bigbang">Big Bang (Single Window)</option>
              <option value="parallel">Parallel Run (Shadow / Dual)</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Data Volume &amp; WAN</span>
            <select id="mig-transfer" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="online1g">10 TB @ 1 Gbps (~22 hrs)</option>
              <option value="online10g">50 TB @ 10 Gbps Interconnect (~11 hrs)</option>
              <option value="offline500t">500 TB @ 100 Mbps (&gt; 1 yr over wire)</option>
            </select>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="mig-roadmap-svg" viewBox="0 0 700 205" class="w-full min-w-[560px] h-auto" role="img" aria-label="4-phase cloud migration roadmap and cutover plan"></svg>
        </div>

        <div id="mig-diagnosis" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 3. Visual Mental Maps: 2x2 Quadrant & 1-Week Crossover -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Visual Memory Maps</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Picture these two spatial charts on exam day: where each strategy sits by effort vs. cloud value, and where WAN transfers cross the 7-day offline threshold.</p>
        </div>

        <div class="grid grid-cols-1 gap-6">
          <div class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-5 space-y-3">
            <h3 class="text-base font-semibold">Migration Strategy 2×2: Effort vs. Cloud-Native Value</h3>
            <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
              <svg id="mig-quadrant-svg" viewBox="0 0 680 280" class="w-full min-w-[520px] h-auto" role="img" aria-label="2x2 matrix plotting Lift-and-Shift, Replatform, Strangler Fig, and Refactor"></svg>
            </div>
          </div>

          <div class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-5 space-y-3">
            <h3 class="text-base font-semibold">Data Transfer Rule: The 7-Day Crossover Chart</h3>
            <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
              <svg id="mig-transfer-svg" viewBox="0 0 680 230" class="w-full min-w-[520px] h-auto" role="img" aria-label="Transfer time by WAN bandwidth and dataset size with 7-day Transfer Appliance threshold"></svg>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Comparison Matrix & Lifecycle Breakdown -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-8">
        <div id="mig-strategy-table-mount"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">The 4-Phase Migration Lifecycle</h3>
            <ol class="prose-measure list-decimal pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Assess:</strong> Run Migration Center to inventory VMs, map app-to-DB dependencies, size targets, and model cloud TCO.</li>
              <li><strong class="text-[var(--foreground)]">Plan:</strong> Build the GCP Landing Zone first—Org/Folder hierarchy, IAM + WIF, Shared VPC, Interconnect/VPN, and Org Policies.</li>
              <li><strong class="text-[var(--foreground)]">Deploy:</strong> Migrate Wave 1 (low-risk stateless apps) first to validate runbooks before moving stateful Tier-1 databases.</li>
              <li><strong class="text-[var(--foreground)]">Optimize:</strong> Apply Active Assist rightsizing, switch to managed DBs/Autopilot, and buy CUDs after baseline stabilizes.</li>
            </ol>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Cutover &amp; Rollback Checklist</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong class="text-[var(--foreground)]">Lower DNS TTLs Early:</strong> Drop TTL to ~60s at least 48 hours prior so clients shift quickly and rollback works in minutes.</li>
              <li><strong class="text-[var(--foreground)]">Continuous Pre-Sync:</strong> Replicate VM disks (Migrate to VMs) and DBs (DMS) continuously up to the maintenance window.</li>
              <li><strong class="text-[var(--foreground)]">Tested Rollback Path:</strong> Keep legacy DB synced via reverse replication or warm standby until smoke tests and SLOs pass.</li>
              <li><strong class="text-[var(--foreground)]">Game-Day Validation:</strong> Verify IAM permissions, firewall rules, quotas, and monitoring alerts before cutover day.</li>
            </ul>
          </div>
        </div>

        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Planning Dependencies, Network, Testing &amp; Integration</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Dependency planning:</strong> group apps that call each other or share a database into one migration wave, so no wave breaks a live dependency.</li>
            <li><strong class="text-[var(--foreground)]">Network planning:</strong> agree non-overlapping IP ranges, hybrid connectivity and DNS before the first wave (see the <a href="#deep-dives/networking" class="font-medium text-[var(--link)] hover:underline">Hybrid Networking</a> lab).</li>
            <li><strong class="text-[var(--foreground)]">Integrating with existing systems:</strong> during the hybrid period, cloud and on-premises systems must keep talking. Put a stable API or messaging layer between them so either side can move without breaking the other.</li>
            <li><strong class="text-[var(--foreground)]">Workload testing:</strong> run functional and load tests in the target environment, compare against the baseline you measured on premises, and rehearse rollback before cutover.</li>
          </ul>
        </div>

        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Software License &amp; Financial Impact</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">License-included (on-demand):</strong> prebuilt Windows Server and SQL Server images; Google handles licensing and you pay an hourly fee covering compute and license. Images based on premium images are not eligible for BYOL.</li>
            <li><strong class="text-[var(--foreground)]">Bring your own license (BYOL):</strong> you must bring your own media. Physical-core or physical-processor licenses with dedicated-hardware requirements must run on license-compliant dedicated hardware such as sole-tenant nodes (for example Windows Server under Outsourcing Software Management Rights).</li>
            <li><strong class="text-[var(--foreground)]">No sole-tenancy needed:</strong> Linux BYOS (RHEL or SLES) and Microsoft applications. SQL Server is typically eligible for BYOL with License Mobility, which requires active Software Assurance.</li>
            <li><strong class="text-[var(--foreground)]">Financial impact:</strong> BYOL might save money over on-demand licensing for long-term, stable workloads, but factor in any sole-tenant node cost. Use Migration Center cost estimates and TCO reports to compare target options before deciding.</li>
          </ul>
        </div>
      </section>

      <!-- 4. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice choosing Lift-and-Shift vs. Strangler Fig and safe cutover steps.</p>
          </div>
          <span id="mig-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="mig-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#migration-cheat-sheet").appendChild(renderCheatSheet("migration"));
  target.querySelector("#mig-strategy-table-mount").appendChild(renderResponsiveTable(MIGRATION_STRATEGY_TABLE));

  const driverSel = target.querySelector("#mig-driver");
  const cutoverSel = target.querySelector("#mig-cutover");
  const transferSel = target.querySelector("#mig-transfer");
  const svg = target.querySelector("#mig-roadmap-svg");
  const diagnosis = target.querySelector("#mig-diagnosis");

  function renderMigSvg() {
    const driver = driverSel.value;
    const cutover = cutoverSel.value;
    const transfer = transferSel.value;

    const driverMeta = {
      urgent: {
        strategy: "Lift-and-Shift (Rehost)",
        phase3: "Migrate to VMs + DMS",
        phase4: "Rightsize & CUDs later",
        color: "var(--chart-1)",
        why: "Fastest colocation exit (< 6 mo): move VMs as-is first, modernize after deadline pressure is gone."
      },
      toil: {
        strategy: "Improve-and-Move (Replatform)",
        phase3: "GKE Autopilot + AlloyDB",
        phase4: "Autoscale & Spot",
        color: "var(--chart-2)",
        why: "Eliminates OS patching and DB HA toil while preserving existing business logic."
      },
      scale: {
        strategy: "Rip-and-Replace (Refactor)",
        phase3: "Cloud Run + Spanner",
        phase4: "Global SLO Tuning",
        color: "var(--chart-4)",
        why: "Re-architects core differentiators for serverless scale and global multi-region writes."
      },
      zero: {
        strategy: "Strangler Fig (Incremental)",
        phase3: "LB / Apigee Endpoint Split",
        phase4: "Retire Monolith",
        color: "var(--chart-3)",
        why: "Extracts endpoints one by one behind a proxy so zero-downtime systems never face Big Bang risk."
      }
    }[driver];

    const cutoverMeta = {
      waves: { label: "Phased Waves", risk: "Lowest Risk", tip: "Move pilot Wave 1 first; validate monitoring & runbooks before Tier-1 apps." },
      bigbang: { label: "Big Bang Cutover", risk: "High Blast Radius", tip: driver === "zero" ? "Warning: Big Bang conflicts with zero-downtime requirement—prefer Phased Waves!" : "Requires strict maintenance window, 48h pre-lowered DNS TTL, and full rollback plan." },
      parallel: { label: "Parallel / Shadow Run", risk: "2x Run Cost", tip: "Compare legacy vs. GCP outputs live before switching write authority; higher temporary TCO." }
    }[cutover];

    const transferMeta = {
      online1g: { label: "Storage Transfer / DMS", mode: "Online (< 1 day)", offline: false, tip: "10 TB @ 1 Gbps finishes in ~22 hrs—use online transfer (Storage Transfer Service / DMS)." },
      online10g: { label: "Dedicated Interconnect", mode: "Online (~11 hrs)", offline: false, tip: "50 TB @ 10 Gbps finishes in ~11 hrs privately over Interconnect without saturating public WAN." },
      offline500t: { label: "Transfer Appliance", mode: "Offline (> 1 week)", offline: true, tip: "500 TB @ 100 Mbps takes > 1 year over the wire—ship encrypted Transfer Appliances offline." }
    }[transfer];

    const svgNS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.appendChild(el);
      return el;
    };

    const phases = [
      { title: "1. Assess", sub: "Migration Center", foot: "TCO + Deps" },
      { title: "2. Plan", sub: "Landing Zone", foot: "IAM + Shared VPC" },
      { title: "3. Deploy", sub: driverMeta.phase3, foot: cutoverMeta.label },
      { title: "4. Optimize", sub: driverMeta.phase4, foot: "Active Assist" }
    ];

    phases.forEach((ph, idx) => {
      const x = 14 + idx * 172;
      const y = 24;
      const w = 152;
      const h = 98;
      const isHighlight = idx === 2;
      add("rect", {
        x, y, width: w, height: h, rx: 10,
        fill: isHighlight ? "var(--sidebar)" : "var(--card)",
        stroke: isHighlight ? driverMeta.color : "var(--border)",
        "stroke-width": isHighlight ? 2.2 : 1.5
      });
      add("text", { x: x + w / 2, y: y + 24, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: isHighlight ? driverMeta.color : "var(--foreground)" }, ph.title);
      // Wrap long labels onto two lines at word boundaries instead of truncating them.
      const subLines = wrapWords(ph.sub, 20);
      const subText = add("text", { x: x + w / 2, y: subLines.length > 1 ? y + 44 : y + 51, "text-anchor": "middle", "font-size": 12, fill: "var(--foreground)" });
      subLines.forEach((line, lineIdx) => {
        const tspan = document.createElementNS(svgNS, "tspan");
        tspan.setAttribute("x", String(x + w / 2));
        if (lineIdx > 0) tspan.setAttribute("dy", "15");
        tspan.textContent = line;
        subText.appendChild(tspan);
      });
      add("text", { x: x + w / 2, y: y + 82, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, ph.foot);

      if (idx < phases.length - 1) {
        add("text", { x: x + w + 10, y: y + 55, "text-anchor": "middle", "font-size": 14, fill: "var(--muted-foreground)" }, "→");
      }
    });

    // Bottom status bar inside SVG (>=12px)
    add("rect", {
      x: 14, y: 132, width: 668, height: 52, rx: 8,
      fill: "var(--sidebar)", stroke: "var(--card-border)", "stroke-width": 1.2
    });
    add("text", { x: 28, y: 155, "font-size": 12, "font-weight": "700", fill: driverMeta.color }, `Strategy: ${driverMeta.strategy}`);
    add("text", { x: 350, y: 155, "font-size": 12, "font-weight": "600", fill: transferMeta.offline ? "var(--warning)" : "var(--success)" }, `Data Path: ${transferMeta.label} (${transferMeta.mode})`);
    add("text", { x: 28, y: 174, "font-size": 12, fill: "var(--muted-foreground)" }, `Cutover: ${cutoverMeta.label} (${cutoverMeta.risk})  •  Prep: Lower DNS TTLs 48h prior & test rollback`);

    diagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1" style="color: ${driverMeta.color};">${driverMeta.strategy}</strong>
        ${driverMeta.why}
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1" style="color: ${transferMeta.offline ? "var(--warning)" : "var(--success)"};">${transferMeta.label}</strong>
        ${transferMeta.tip}
      </div>
      <div class="p-3 rounded-lg bg-[var(--card)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1 text-[var(--primary)]">${cutoverMeta.label}</strong>
        ${cutoverMeta.tip}
      </div>
    `;
  }

  driverSel.addEventListener("change", renderMigSvg);
  cutoverSel.addEventListener("change", renderMigSvg);
  transferSel.addEventListener("change", renderMigSvg);
  renderMigSvg();

  // Render static visual memory maps (2x2 Quadrant + 7-Day Transfer Crossover)
  const svgNS = "http://www.w3.org/2000/svg";
  const quadSvg = target.querySelector("#mig-quadrant-svg");
  const qAdd = (parent, tag, attrs, text) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    parent.appendChild(el);
    return el;
  };

  // Axes
  qAdd(quadSvg, "rect", { x: 70, y: 24, width: 570, height: 210, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.2 });
  qAdd(quadSvg, "line", { x1: 355, y1: 24, x2: 355, y2: 234, stroke: "var(--border)", "stroke-width": 1.2, "stroke-dasharray": "4 4" });
  qAdd(quadSvg, "line", { x1: 70, y1: 129, x2: 640, y2: 129, stroke: "var(--border)", "stroke-width": 1.2, "stroke-dasharray": "4 4" });
  qAdd(quadSvg, "text", { x: 355, y: 262, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "Engineering Effort & Timeline →");
  qAdd(quadSvg, "text", { x: 24, y: 129, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)", transform: "rotate(-90 24 129)" }, "Cloud-Native Value →");

  const quadPoints = [
    { x: 165, y: 185, label: "Lift-and-Shift", sub: "Fastest DC exit", color: "var(--chart-1)" },
    { x: 300, y: 112, label: "Replatform", sub: "Managed DB / GKE", color: "var(--chart-2)" },
    { x: 430, y: 74, label: "Strangler Fig", sub: "Phased zero-downtime", color: "var(--chart-3)" },
    { x: 565, y: 50, label: "Refactor", sub: "Cloud Run + Spanner", color: "var(--chart-4)" }
  ];
  for (const pt of quadPoints) {
    qAdd(quadSvg, "circle", { cx: pt.x, cy: pt.y, r: 9, fill: pt.color });
    qAdd(quadSvg, "text", { x: pt.x, y: pt.y - 14, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, pt.label);
    qAdd(quadSvg, "text", { x: pt.x, y: pt.y + 22, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, pt.sub);
  }

  // 7-Day Transfer Crossover Chart
  const txSvg = target.querySelector("#mig-transfer-svg");
  const padL = 70;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const pW = 680 - padL - padR;
  const pH = 230 - padT - padB;
  const thresholdY = padT + pH * 0.45; // Visual 7-day threshold

  qAdd(txSvg, "rect", { x: padL, y: padT, width: pW, height: thresholdY - padT, fill: "var(--warning)", opacity: 0.12 });
  qAdd(txSvg, "rect", { x: padL, y: thresholdY, width: pW, height: padT + pH - thresholdY, fill: "var(--success)", opacity: 0.1 });
  qAdd(txSvg, "line", { x1: padL, y1: thresholdY, x2: 680 - padR, y2: thresholdY, stroke: "var(--warning)", "stroke-width": 2, "stroke-dasharray": "6 4" });
  qAdd(txSvg, "text", { x: 680 - padR - 6, y: thresholdY - 6, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: "var(--warning)" }, "7-Day Threshold → Ship Transfer Appliance Above Line");
  qAdd(txSvg, "text", { x: 680 - padR - 6, y: thresholdY + 16, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: "var(--success)" }, "Online Transfer (< 1 Week): Storage Transfer / DMS");

  const bars = [
    { label: "10 TB @ 1G", days: "~1 day", pct: 0.18, color: "var(--success)" },
    { label: "50 TB @ 10G", days: "~0.5 day", pct: 0.12, color: "var(--success)" },
    { label: "100 TB @ 1G", days: "~10 days", pct: 0.65, color: "var(--warning)" },
    { label: "500 TB @ 100M", days: ">1 year", pct: 0.94, color: "var(--error)" }
  ];
  const slotW = pW / bars.length;
  bars.forEach((b, i) => {
    const bx = padL + i * slotW + 24;
    const bw = slotW - 48;
    const bh = Math.round(b.pct * pH);
    const by = padT + pH - bh;
    qAdd(txSvg, "rect", { x: bx, y: by, width: bw, height: bh, rx: 6, fill: b.color, opacity: 0.85 });
    qAdd(txSvg, "text", { x: bx + bw / 2, y: by - 6, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, b.days);
    qAdd(txSvg, "text", { x: bx + bw / 2, y: 230 - 12, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, b.label);
  });

  const migAnswers = new Array(MIGRATION_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#mig-quiz-container"),
    scoreEl: target.querySelector("#mig-quiz-score"),
    questions: MIGRATION_QUESTIONS,
    answersState: migAnswers
  });
}
