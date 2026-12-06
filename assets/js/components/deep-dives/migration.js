import { MIGRATION_STRATEGY_TABLE } from "../../data/matrices.js";
import { MIGRATION_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderMigrationDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Migration Strategy &amp; Cutover Planning (Section 1.1)</h1>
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
            <select id="mig-driver" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="urgent">Urgent DC lease expiry (&lt; 6 mo)</option>
              <option value="toil">Cut licensing &amp; OS patching toil</option>
              <option value="scale">Global cloud-native scale</option>
              <option value="zero">Zero-downtime regulated monolith</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Cutover Pattern</span>
            <select id="mig-cutover" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="waves">Phased Waves (Strangler Fig)</option>
              <option value="bigbang">Big Bang (Single Window)</option>
              <option value="parallel">Parallel Run (Shadow / Dual)</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Data Volume &amp; WAN</span>
            <select id="mig-transfer" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="online1g">10 TB @ 1 Gbps (~22 hrs)</option>
              <option value="online10g">50 TB @ 10 Gbps Interconnect (~11 hrs)</option>
              <option value="offline500t">500 TB @ 100 Mbps (&gt; 1 yr over wire)</option>
            </select>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="mig-roadmap-svg" viewBox="0 0 700 205" class="w-full min-w-[560px] h-auto" role="img" aria-label="4-phase cloud migration roadmap and cutover plan"></svg>
        </div>

        <div id="mig-diagnosis" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- 3. Comparison Matrix & Lifecycle Breakdown -->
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
      const h = 84;
      const isHighlight = idx === 2;
      add("rect", {
        x, y, width: w, height: h, rx: 10,
        fill: isHighlight ? "var(--sidebar)" : "var(--card)",
        stroke: isHighlight ? driverMeta.color : "var(--border)",
        "stroke-width": isHighlight ? 2.2 : 1.5
      });
      add("text", { x: x + w / 2, y: y + 26, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: isHighlight ? driverMeta.color : "var(--foreground)" }, ph.title);
      add("text", { x: x + w / 2, y: y + 48, "text-anchor": "middle", "font-size": 12, fill: "var(--foreground)" }, ph.sub.length > 20 ? ph.sub.slice(0, 19) + "…" : ph.sub);
      add("text", { x: x + w / 2, y: y + 68, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, ph.foot);

      if (idx < phases.length - 1) {
        add("text", { x: x + w + 10, y: y + 48, "text-anchor": "middle", "font-size": 14, fill: "var(--muted-foreground)" }, "→");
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

  const migAnswers = new Array(MIGRATION_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#mig-quiz-container"),
    scoreEl: target.querySelector("#mig-quiz-score"),
    questions: MIGRATION_QUESTIONS,
    answersState: migAnswers
  });
}
