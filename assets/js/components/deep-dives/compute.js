import { COMPUTE_DEEP_TABLE } from "../../data/matrices.js";
import { COMPUTE_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderComputeDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Compute Selection (Section 1.3)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Always pick the highest-abstraction GCP compute service that satisfies your OS control, Kubernetes API, timeout, and GPU/licensing constraints—paying only for control you genuinely need.
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">VM Control</dt>
            <dd class="text-base font-bold mt-0.5">Compute Engine</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Custom OS, kernel, sole-tenant licenses.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">Managed K8s</dt>
            <dd class="text-base font-bold mt-0.5">Autopilot vs. Standard</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Pod billing vs. node-pool/host control.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">Serverless HTTP &amp; Events</dt>
            <dd class="text-base font-bold mt-0.5">Cloud Run &amp; Functions</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Scale-to-zero containers and event hooks.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">Offline Arrays</dt>
            <dd class="text-base font-bold mt-0.5">Cloud Batch</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">HPC/GPU job queues with Spot retries.</dd>
          </div>
        </dl>
      </header>

      <div id="compute-cheat-sheet"></div>

      <!-- 2. Interactive Compute Abstraction Ladder & Workload Matcher -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive Compute Abstraction Ladder &amp; Workload Matcher</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Tune the workload shape, operational control requirement, and traffic profile to highlight the best-fit compute platform on GCP's abstraction spectrum.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Workload Shape</span>
            <select id="cmp-workload" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="http-api" selected>Stateless HTTP / gRPC Container API</option>
              <option value="event-glue">Lightweight Pub/Sub or Storage Event Hook</option>
              <option value="microservices">Multi-Service Kubernetes Platform</option>
              <option value="batch-hpc">Parallel Offline Batch / GPU / HPC Array</option>
              <option value="legacy-os">Custom OS, Kernel Module, or Legacy VM</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Control vs. Ops Priority</span>
            <select id="cmp-ops" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="minimal" selected>Minimal Ops (No Node or Cluster Patching)</option>
              <option value="k8s-managed">Kubernetes API Without Node Management</option>
              <option value="full-control">Privileged DaemonSets, Kernel, or Full OS</option>
            </select>
          </label>
          <label class="space-y-1 block">
            <span class="font-semibold text-[var(--muted-foreground)]">Runtime &amp; Traffic Profile</span>
            <select id="cmp-traffic" class="w-full px-3 py-1.5 rounded-lg text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="bursty" selected>Spiky / Idle Overnight (Scale-to-Zero)</option>
              <option value="steady">Steady 24/7 Production Service Traffic</option>
              <option value="long-batch">Hours–Days Job Queue / Spot Fault-Tolerant</option>
            </select>
          </label>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <svg id="compute-matcher-svg" viewBox="0 0 700 220" class="w-full min-w-[560px] h-auto" role="img" aria-label="GCP compute abstraction ladder highlighting recommended platform"></svg>
        </div>

        <dl id="compute-diagnosis" aria-live="polite" aria-atomic="true" class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[var(--card-border)]"></dl>
      </section>

      <!-- 3. Visual Memory Map: Control vs Operational Simplicity -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Visual Memory Map: Operational Control vs. Serverless Simplicity</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Move up and left toward serverless when operational simplicity dominates; move right only when explicit OS, kernel, or cluster-node requirements demand it.</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <svg id="compute-map-svg" viewBox="0 0 680 260" class="w-full min-w-[520px] h-auto" role="img" aria-label="Scatter chart mapping Compute Engine, GKE Standard, GKE Autopilot, Cloud Batch, Cloud Run, and Cloud Run Functions by control and simplicity"></svg>
        </div>
      </section>

      <!-- 4. At-a-Glance Compute Decision Flowchart -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">At-a-Glance Exam Decision Tree</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Walk left-to-right on PCA scenarios to rule out over-engineered platforms before choosing a final workload target.</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-4">
          <svg id="compute-flowchart-svg" viewBox="0 0 740 270" class="w-full min-w-[600px] h-auto" role="img" aria-label="Decision flowchart routing workloads to Compute Engine, Cloud Batch, GKE Standard, GKE Autopilot, Cloud Run, or Cloud Run Functions"></svg>
        </div>
      </section>

      <!-- 5. Comparison Matrix & Core Engineering Breakdown -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-8">
        <div id="compute-deep-table-mount"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-bold">GKE Autopilot vs. GKE Standard</h3>
            <p class="prose-measure text-[var(--muted-foreground)]">
              Both run standard Kubernetes workloads (Deployments, StatefulSets, Ingress, NetworkPolicies), but differ sharply on who owns the underlying nodes:
            </p>
            <ul class="space-y-2 text-[var(--muted-foreground)] list-disc list-inside">
              <li><strong class="text-[var(--foreground)]">GKE Autopilot:</strong> Google provisions, patches, secures, and right-sizes nodes automatically; you pay only for requested Pod vCPU/RAM/ephemeral storage.</li>
              <li><strong class="text-[var(--foreground)]">GKE Standard:</strong> You manage node pools, machine families, OS upgrades, and Cluster Autoscaler / Node Auto-Provisioning (NAP) limits; required for privileged DaemonSets or custom host sysctls.</li>
              <li><strong class="text-[var(--foreground)]">Cloud Run vs. GKE:</strong> If the scenario only runs stateless containers without Kubernetes ecosystem dependencies (Operators, sidecar service meshes, custom CRDs), Cloud Run beats GKE on ops simplicity.</li>
            </ul>
          </div>

          <div class="space-y-2.5">
            <h3 class="text-base font-bold">Cloud Run vs. Cloud Run Functions vs. Cloud Batch</h3>
            <p class="prose-measure text-[var(--muted-foreground)]">
              Serverless execution splits by interface, request concurrency, and job duration:
            </p>
            <ul class="space-y-2 text-[var(--muted-foreground)] list-disc list-inside">
              <li><strong class="text-[var(--foreground)]">Cloud Run (Services &amp; Jobs):</strong> Bring any OCI container; HTTP requests handle concurrent requests up to 60 min (set <code class="px-1 py-0.5 rounded bg-[var(--secondary)]">min-instances &gt;= 1</code> to avoid cold starts); Cloud Run Jobs run containerized tasks up to 24 hours.</li>
              <li><strong class="text-[var(--foreground)]">Cloud Run Functions (2nd gen):</strong> Built on Cloud Run infrastructure for single-purpose event glue (Pub/Sub, Cloud Storage, Eventarc) without managing a Dockerfile (HTTP up to 60 min; event triggers up to 9 min).</li>
              <li><strong class="text-[var(--foreground)]">Cloud Batch:</strong> Managed batch scheduler for HPC/MPI, multi-GPU nodes, massive Spot VM task arrays, and multi-day jobs—auto-provisions VMs per job and deletes them when the queue empties.</li>
            </ul>
          </div>
        </div>

        <div class="space-y-2.5 text-sm">
          <h3 class="text-base font-bold">Choosing compute resources: custom machine types and specialized hardware</h3>
          <ul class="prose-measure space-y-2 text-[var(--muted-foreground)] list-disc list-inside">
            <li><strong class="text-[var(--foreground)]">Machine families:</strong> general-purpose (best price-performance), compute-optimized (HPC, high per-core performance), memory-optimized (most memory per core), accelerator-optimized (GPUs or TPUs for ML and HPC).</li>
            <li><strong class="text-[var(--foreground)]">Custom machine types:</strong> set your own vCPU and memory when no predefined type fits. Only N and E series (plus G2); on-demand price carries a 5% premium over predefined types.</li>
            <li><strong class="text-[var(--foreground)]">GPUs:</strong> accelerator-optimized types come with GPUs attached; N1 VMs let you attach a chosen number of GPUs.</li>
            <li><strong class="text-[var(--foreground)]">TPUs:</strong> Google's custom ASICs for ML; best for matrix-heavy models that train for weeks or months.</li>
            <li><strong class="text-[var(--foreground)]">Sole-tenant nodes:</strong> a physical server dedicated to your project's VMs, for hardware isolation, compliance, or per-core / per-processor BYOL licensing.</li>
          </ul>
        </div>
      </section>

      <!-- 6. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 class="text-lg font-bold">Quick Recall Check: Compute Selection</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Test yourself on PCA compute trade-offs without looking back.</p>
          </div>
          <span id="compute-quiz-score" class="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)]">Score: 0 / ${COMPUTE_QUESTIONS.length}</span>
        </div>
        <div id="compute-quiz-container" class="space-y-4"></div>
      </section>
    </article>
  `;

  target.querySelector("#compute-cheat-sheet").appendChild(renderCheatSheet("compute"));
  target.querySelector("#compute-deep-table-mount").appendChild(renderResponsiveTable(COMPUTE_DEEP_TABLE));

  // --- Interactive Compute Abstraction Ladder ---
  const wkSel = target.querySelector("#cmp-workload");
  const opsSel = target.querySelector("#cmp-ops");
  const trSel = target.querySelector("#cmp-traffic");
  const ladderSvg = target.querySelector("#compute-matcher-svg");
  const diagEl = target.querySelector("#compute-diagnosis");
  const svgNS = "http://www.w3.org/2000/svg";

  const RUNGS = [
    { id: "gce", line1: "Compute", line2: "Engine", tag: "IaaS VM", color: "var(--chart-1)" },
    { id: "gke-std", line1: "GKE", line2: "Standard", tag: "Node Pools", color: "var(--chart-2)" },
    { id: "gke-auto", line1: "GKE", line2: "Autopilot", tag: "Pod Billing", color: "var(--chart-3)" },
    { id: "cloud-run", line1: "Cloud", line2: "Run", tag: "Containers", color: "var(--chart-4)" },
    { id: "functions", line1: "Cloud Run", line2: "Functions", tag: "Event Glue", color: "var(--chart-5)" },
    { id: "batch", line1: "Cloud", line2: "Batch", tag: "Job Queue", color: "var(--chart-6)" }
  ];

  function resolveRecommendation(wk, ops, tr) {
    if (wk === "legacy-os") {
      return {
        winner: "gce",
        title: "Compute Engine (Managed Instance Groups)",
        why: "Custom guest OS, kernel modules, COTS binaries, or sole-tenant licensing require full VM-level control.",
        scaling: tr === "bursty"
          ? "Use Regional MIG autoscaling + CUD/Spot mix, though VM boot cannot scale to true zero."
          : "Use Regional MIGs across 3 zones with 1-yr or 3-yr Committed Use Discounts (CUDs).",
        guardrail: "Avoid forcing legacy OS daemons into containers just to chase serverless billing."
      };
    }
    if (wk === "batch-hpc" || tr === "long-batch") {
      if (ops === "full-control" && wk === "microservices") {
        return {
          winner: "gke-std",
          title: "GKE Standard (Spot Node Pools)",
          why: "You combined Kubernetes microservices with full node/host control and batch/long-running compute.",
          scaling: "Separate latency-critical pools from Spot batch node pools using taints and tolerations.",
          guardrail: "Only keep GKE Standard if you genuinely need Kubernetes CRDs or privileged DaemonSets."
        };
      }
      return {
        winner: "batch",
        title: "Cloud Batch (Spot VM Task Arrays)",
        why: "Purpose-built scheduler for parallel container/script task arrays, GPUs, MPI, and Spot preemption retries.",
        scaling: "Provisions right-sized GCE/Spot VMs per queued job and tears everything down to $0 idle cost at finish.",
        guardrail: "Unlike Cloud Run Jobs (24h cap), Cloud Batch handles multi-day runs and multi-VM HPC topologies."
      };
    }
    if (wk === "microservices") {
      if (ops === "full-control") {
        return {
          winner: "gke-std",
          title: "GKE Standard",
          why: "Custom node pools, privileged security DaemonSets, or custom GPU/kernel tuning require host-level access.",
          scaling: "Enable Node Auto-Provisioning (NAP) and HPA; combine Regional cluster control plane for HA.",
          guardrail: "Avoid GKE Standard unless host root, custom CNI, or specialized GPU sharing is required."
        };
      }
      return {
        winner: "gke-auto",
        title: "GKE Autopilot",
        why: "Gives full Kubernetes APIs (Deployments, HPA, NetworkPolicies) with zero node-pool patching or capacity ops.",
        scaling: "Autoscales pods rapidly and bills strictly per requested Pod vCPU, memory, and ephemeral disk.",
        guardrail: "Privileged host-root pods and custom kernel sysctls are blocked by Autopilot hardening."
      };
    }
    if (wk === "event-glue") {
      if (ops === "full-control") {
        return {
          winner: "gke-std",
          title: "GKE Standard (Event Consumer Pods)",
          why: "Even lightweight event handlers move to GKE Standard if they strictly require host-level agents or kernel tuning.",
          scaling: "Pull from Pub/Sub using KEDA/HPA instead of running idle polling loops.",
          guardrail: "Verify whether the host-agent requirement actually prevents using Cloud Run Functions first."
        };
      }
      return {
        winner: "functions",
        title: "Cloud Run Functions (2nd gen)",
        why: "Built for single-purpose Pub/Sub, Cloud Storage, and Eventarc triggers with minimal boilerplate and no Dockerfile.",
        scaling: tr === "steady"
          ? "Use concurrency tuning + min-instances to keep latency predictable under continuous event flow."
          : "Scales 0 to N on demand; 9-min event trigger limit (60-min for HTTP endpoints).",
        guardrail: "Switch from Functions to full Cloud Run if you need custom binaries, multi-route APIs, or custom Dockerfiles."
      };
    }
    // Default: http-api
    if (ops === "full-control") {
      return {
        winner: "gke-std",
        title: "GKE Standard",
        why: "Privileged host agents, custom sysctls, or Kubernetes-specific operators override serverless HTTP defaults.",
        scaling: "Run HPA on request/CPU metrics inside a Regional GKE cluster.",
        guardrail: "If host control isn't strictly required, Cloud Run cuts cluster maintenance to zero."
      };
    }
    if (ops === "k8s-managed") {
      return {
        winner: "gke-auto",
        title: "GKE Autopilot",
        why: "Delivers standard Kubernetes portability for container APIs without managing worker node VMs.",
        scaling: "Use HPA + Regional Autopilot cluster; add Pod Disruption Budgets for safe upgrades.",
        guardrail: "Single-container stateless APIs without K8s tooling are still simpler on Cloud Run."
      };
    }
    return {
      winner: "cloud-run",
      title: "Cloud Run Services",
      why: "Highest-abstraction platform for any stateless HTTP/gRPC container with built-in TLS, concurrency, and revisions.",
      scaling: tr === "steady"
        ? "Set min-instances >= 1 (or CPU-always-allocated if cheaper 24/7) and cap max-instances for DB safety."
        : "Scales 0 to N within seconds; set min-instances = 1 only on cold-start-sensitive routes.",
      guardrail: "Requests cap at 60 minutes; move long offline queues to Cloud Run Jobs or Cloud Batch."
    };
  }

  function renderLadder() {
    while (ladderSvg.firstChild) ladderSvg.removeChild(ladderSvg.firstChild);
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      ladderSvg.appendChild(el);
      return el;
    };

    const rec = resolveRecommendation(wkSel.value, opsSel.value, trSel.value);
    const winnerObj = RUNGS.find((r) => r.id === rec.winner) || RUNGS[3];

    // Spectrum labels
    add("text", { x: 20, y: 24, "font-size": 12, "font-weight": "700", fill: "var(--muted-foreground)" }, "← Full OS & Host Control");
    add("text", { x: 564, y: 24, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: "var(--muted-foreground)" }, "Higher Serverless Abstraction →");
    add("text", { x: 680, y: 24, "text-anchor": "end", "font-size": 12, "font-weight": "700", fill: "var(--chart-6)" }, "Batch Track");

    add("line", { x1: 20, y1: 34, x2: 564, y2: 34, stroke: "var(--border)", "stroke-width": 1.5 });
    add("line", { x1: 582, y1: 34, x2: 680, y2: 34, stroke: "var(--chart-6)", "stroke-width": 1.5, "stroke-dasharray": "4 3" });

    RUNGS.forEach((rung, idx) => {
      const x = 19 + idx * 112;
      const y = 46;
      const w = 102;
      const h = 84;
      const isWinner = rung.id === rec.winner;
      add("rect", {
        x, y, width: w, height: h, rx: 8,
        fill: isWinner ? "var(--sidebar)" : "var(--card)",
        stroke: isWinner ? rung.color : "var(--border)",
        "stroke-width": isWinner ? 2.5 : 1.2,
        opacity: isWinner ? 1 : 0.72
      });
      add("circle", { cx: x + w / 2, cy: y + 16, r: 5, fill: rung.color, opacity: isWinner ? 1 : 0.65 });
      add("text", { x: x + w / 2, y: y + 38, "text-anchor": "middle", "font-size": 12, "font-weight": isWinner ? "700" : "600", fill: "var(--foreground)" }, rung.line1);
      add("text", { x: x + w / 2, y: y + 54, "text-anchor": "middle", "font-size": 12, "font-weight": isWinner ? "700" : "600", fill: "var(--foreground)" }, rung.line2);
      add("text", { x: x + w / 2, y: y + 73, "text-anchor": "middle", "font-size": 12, fill: isWinner ? rung.color : "var(--muted-foreground)" }, rung.tag);
    });

    // Bottom recommendation strip inside SVG
    add("rect", { x: 19, y: 148, width: 662, height: 56, rx: 8, fill: "var(--sidebar)", stroke: winnerObj.color, "stroke-width": 1.6 });
    add("text", { x: 34, y: 170, "font-size": 12, "font-weight": "700", fill: winnerObj.color }, `Recommended: ${rec.title}`);
    add("text", { x: 34, y: 190, "font-size": 12, fill: "var(--foreground)" }, rec.why.length > 94 ? `${rec.why.slice(0, 91)}...` : rec.why);

    diagEl.innerHTML = `
      <div class="text-xs">
        <dt class="font-semibold mb-0.5" style="color: ${winnerObj.color};">Why This Wins</dt>
        <dd class="text-[var(--foreground)]">${rec.why}</dd>
      </div>
      <div class="text-xs">
        <dt class="font-semibold text-[var(--muted-foreground)] mb-0.5">Scaling &amp; Cost Tuning</dt>
        <dd class="text-[var(--foreground)]">${rec.scaling}</dd>
      </div>
      <div class="text-xs">
        <dt class="font-semibold text-[var(--warning)] mb-0.5">Exam Guardrail</dt>
        <dd class="text-[var(--foreground)]">${rec.guardrail}</dd>
      </div>
    `;
  }

  wkSel.addEventListener("change", renderLadder);
  opsSel.addEventListener("change", renderLadder);
  trSel.addEventListener("change", renderLadder);
  renderLadder();

  // --- Visual Memory Map Scatter SVG ---
  const mapSvg = target.querySelector("#compute-map-svg");
  const mAdd = (tag, attrs, text) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    mapSvg.appendChild(el);
    return el;
  };
  mAdd("rect", { x: 74, y: 20, width: 576, height: 196, rx: 8, fill: "var(--sidebar)", stroke: "var(--border)", "stroke-width": 1.2 });
  mAdd("line", { x1: 74, y1: 118, x2: 650, y2: 118, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  mAdd("line", { x1: 362, y1: 20, x2: 362, y2: 216, stroke: "var(--border)", "stroke-dasharray": "4 4" });
  mAdd("text", { x: 362, y: 244, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "OS, Host & Infrastructure Control →");
  mAdd("text", { x: 24, y: 118, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)", transform: "rotate(-90 24 118)" }, "Operational Simplicity & Elasticity →");

  const scatterPts = [
    { x: 145, y: 48, label: "Cloud Run Functions", color: "var(--chart-5)" },
    { x: 225, y: 82, label: "Cloud Run", color: "var(--chart-4)" },
    { x: 275, y: 132, label: "Cloud Batch (Jobs)", color: "var(--chart-6)" },
    { x: 355, y: 102, label: "GKE Autopilot", color: "var(--chart-3)" },
    { x: 475, y: 150, label: "GKE Standard", color: "var(--chart-2)" },
    { x: 582, y: 188, label: "Compute Engine", color: "var(--chart-1)" }
  ];
  for (const pt of scatterPts) {
    mAdd("circle", { cx: pt.x, cy: pt.y, r: 9, fill: pt.color });
    mAdd("text", { x: pt.x, y: pt.y - 14, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, pt.label);
  }

  // --- At-a-Glance Compute Decision Flowchart SVG ---
  const flowSvg = target.querySelector("#compute-flowchart-svg");
  const fAdd = (tag, attrs, text) => {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    flowSvg.appendChild(el);
    return el;
  };

  function drawNode(x, y, w, h, line1, line2, strokeColor, fill = "var(--sidebar)") {
    fAdd("rect", { x, y, width: w, height: h, rx: 8, fill, stroke: strokeColor, "stroke-width": 1.6 });
    if (line2) {
      fAdd("text", { x: x + w / 2, y: y + h / 2 - 4, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, line1);
      fAdd("text", { x: x + w / 2, y: y + h / 2 + 13, "text-anchor": "middle", "font-size": 12, fill: strokeColor === "var(--border)" ? "var(--muted-foreground)" : strokeColor }, line2);
    } else {
      fAdd("text", { x: x + w / 2, y: y + h / 2 + 4, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, line1);
    }
  }

  // Root node
  drawNode(14, 110, 126, 50, "New GCP", "Workload", "var(--primary)");

  // Connectors from root to 4 decision gates
  const gateYs = [14, 78, 148, 212];
  for (const gy of gateYs) {
    const midY = gy + 22;
    fAdd("path", {
      d: `M 140 135 C 165 135, 165 ${midY}, 190 ${midY}`,
      fill: "none", stroke: "var(--border)", "stroke-width": 1.5
    });
  }

  // Gate 1: Custom OS / Kernel -> Compute Engine
  drawNode(190, 14, 198, 44, "Custom OS / Kernel", "or Legacy VM License?", "var(--border)", "var(--card)");
  fAdd("line", { x1: 388, y1: 36, x2: 530, y2: 36, stroke: "var(--chart-1)", "stroke-width": 1.6 });
  fAdd("text", { x: 459, y: 28, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--chart-1)" }, "Yes");
  drawNode(530, 14, 196, 44, "Compute Engine", "MIGs / Spot / Sole-Tenant", "var(--chart-1)");

  // Gate 2: Offline Batch / HPC / >24h -> Cloud Batch
  drawNode(190, 78, 198, 44, "Offline Parallel Array,", "HPC, or >24h Runtime?", "var(--border)", "var(--card)");
  fAdd("line", { x1: 388, y1: 100, x2: 530, y2: 100, stroke: "var(--chart-6)", "stroke-width": 1.6 });
  fAdd("text", { x: 459, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--chart-6)" }, "Yes");
  drawNode(530, 78, 196, 44, "Cloud Batch", "Managed Spot Job Queue", "var(--chart-6)");

  // Gate 3: Kubernetes APIs? -> GKE Standard vs Autopilot
  drawNode(190, 144, 198, 48, "Need Kubernetes APIs", "(K8s / CRDs / Service Mesh)?", "var(--border)", "var(--card)");
  fAdd("path", { d: "M 388 168 C 430 168, 430 148, 530 148", fill: "none", stroke: "var(--chart-2)", "stroke-width": 1.5 });
  fAdd("text", { x: 459, y: 144, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--chart-2)" }, "Host / DaemonSets");
  drawNode(530, 128, 196, 40, "GKE Standard", "User Node Pools", "var(--chart-2)");

  fAdd("path", { d: "M 388 168 C 430 168, 430 190, 530 190", fill: "none", stroke: "var(--chart-3)", "stroke-width": 1.5 });
  fAdd("text", { x: 459, y: 194, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--chart-3)" }, "Managed Nodes");
  drawNode(530, 174, 196, 40, "GKE Autopilot", "Pod-Based Billing", "var(--chart-3)");

  // Gate 4: Serverless Containers vs Events -> Cloud Run vs Functions
  drawNode(190, 212, 198, 46, "Stateless Containers or", "Event-Driven Hooks?", "var(--border)", "var(--card)");
  fAdd("line", { x1: 388, y1: 235, x2: 530, y2: 238, stroke: "var(--chart-4)", "stroke-width": 1.6 });
  fAdd("text", { x: 459, y: 229, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--chart-4)" }, "Containers / Events");
  drawNode(530, 218, 196, 42, "Cloud Run / Functions", "Services, Jobs, or Eventarc", "var(--chart-4)");

  // --- Quick Recall Quiz ---
  const computeAnswers = new Array(COMPUTE_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#compute-quiz-container"),
    scoreEl: target.querySelector("#compute-quiz-score"),
    questions: COMPUTE_QUESTIONS,
    answersState: computeAnswers
  });
}
