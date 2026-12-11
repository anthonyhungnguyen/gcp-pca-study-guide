import { KMS_ENCRYPTION_TABLE } from "../../data/matrices.js";
import { SECURITY_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderSecurityDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <!-- 1. Page Header & Key Facts Strip -->
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Security Perimeters, KMS &amp; AI Safety (Section 3.1)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Defense-in-depth separates network packet filtering (VPC Firewalls), API data perimeters (VPC-SC), identity context (IAP/WIF), key custody (Cloud KMS), and GenAI safety (Model Armor + DLP).
          </p>
        </div>

        <dl class="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-[var(--card-border)]">
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-1);">IAM &amp; WIF</dt>
            <dd class="text-base font-bold mt-0.5">Keyless Auth</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Use WIF instead of JSON SA keys.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-2);">VPC Service Controls</dt>
            <dd class="text-base font-bold mt-0.5">API Perimeter</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Blocks cross-project data exfiltration.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-3);">Cloud KMS</dt>
            <dd class="text-base font-bold mt-0.5">CMEK / EKM / CSEK</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Custody from GCP HSM to external.</dd>
          </div>
          <div>
            <dt class="text-xs font-semibold" style="color: var(--chart-4);">GenAI &amp; Supply Chain</dt>
            <dd class="text-base font-bold mt-0.5">Model Armor + DLP</dd>
            <dd class="text-xs text-[var(--muted-foreground)]">Prompt safety, PII, Binary Auth.</dd>
          </div>
        </dl>
      </header>

      <div id="security-cheat-sheet"></div>

      <!-- 2. Interactive Defense-in-Depth Simulator -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">Interactive Defense-in-Depth Attack Simulator</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Pick an attack vector and toggle GCP security controls to verify which layer actually stops the threat.</p>
        </div>

        <div class="space-y-3 pb-3 border-b border-[var(--card-border)]">
          <label class="block space-y-1">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Threat Scenario</span>
            <select id="sec-threat-select" class="w-full sm:w-auto px-3 py-1.5 rounded-lg text-xs sm:text-sm bg-[var(--card)] text-[var(--foreground)] border border-[var(--input-border)]">
              <option value="exfil">1. Leaked SA key tries gsutil/bq copy to attacker project</option>
              <option value="sqli">2. Public HTTP SQL injection &amp; L7 DDoS flood</option>
              <option value="ssh">3. Automated SSH brute-force against VM port 22</option>
              <option value="supply">4. Unverified vulnerable container deployed to prod GKE</option>
              <option value="genai">5. Prompt injection &amp; PII leakage via Vertex AI RAG app</option>
            </select>
          </label>

          <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span class="font-semibold text-[var(--muted-foreground)]">Enabled Controls:</span>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="sec-ctrl accent-[var(--primary)]" value="armor" checked /><span>Cloud Armor</span></label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="sec-ctrl accent-[var(--primary)]" value="iap" checked /><span>IAP (Zero-Trust)</span></label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="sec-ctrl accent-[var(--primary)]" value="vpcsc" checked /><span>VPC-SC</span></label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="sec-ctrl accent-[var(--primary)]" value="binauth" checked /><span>Binary Auth</span></label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" class="sec-ctrl accent-[var(--primary)]" value="modelarmor" checked /><span>Model Armor + DLP</span></label>
          </div>
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="sec-defense-svg" viewBox="0 0 720 200" class="w-full min-w-[560px] h-auto" role="img" aria-label="Defense-in-depth security evaluation diagram"></svg>
        </div>

        <div id="sec-verdict" aria-live="polite" aria-atomic="true" class="p-3.5 rounded-lg bg-[var(--card)] border text-sm"></div>
      </section>

      <!-- 2B. End-to-End Defense-in-Depth Architecture Diagram -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">End-to-End Security Layers Map</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Remember the 5-ring order from edge to encrypted disk so you never confuse L7 WAF, Zero-Trust IAM, and API data perimeters.</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="sec-layers-svg" viewBox="0 0 720 190" class="w-full min-w-[560px] h-auto" role="img" aria-label="Five layers of Google Cloud defense-in-depth security"></svg>
        </div>
      </section>

      <!-- 3. KMS Matrix & Governance Rules -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div id="sec-kms-table-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Cloud Audit Logs &amp; Governance Traps</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Admin Activity Logs:</strong> Always on, free, retained 400 days—records configuration and IAM changes.</li>
            <li><strong class="text-[var(--foreground)]">Data Access Audit Logs:</strong> Disabled by default (except BigQuery) due to cost—enable explicitly for HIPAA/PCI buckets and databases.</li>
            <li><strong class="text-[var(--foreground)]">Access Transparency &amp; Assured Workloads:</strong> Near-real-time logs of Google support access plus regional/compliance guardrails (HIPAA, EU sovereignty).</li>
            <li><strong class="text-[var(--foreground)]">Organization Policies:</strong> Guardrails enforced downward (e.g. <code>constraints/compute.vmExternalIpAccess</code>, <code>iam.disableServiceAccountKeyCreation</code>) that Project Owners cannot override.</li>
          </ul>
        </div>
      </section>

      <!-- 4. Quick Recall Check -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice distinguishing VPC-SC, Cloud EKM, and Binary Authorization.</p>
          </div>
          <span id="sec-quiz-score" class="text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="sec-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#security-cheat-sheet").appendChild(renderCheatSheet("security"));
  target.querySelector("#sec-kms-table-mount").appendChild(renderResponsiveTable(KMS_ENCRYPTION_TABLE));

  const threatSel = target.querySelector("#sec-threat-select");
  const ctrlBoxes = Array.from(target.querySelectorAll(".sec-ctrl"));
  const svg = target.querySelector("#sec-defense-svg");
  const verdict = target.querySelector("#sec-verdict");

  const scenarios = {
    exfil: {
      required: "vpcsc",
      attacker: "Leaked IAM Key",
      targetLabel: "GCS / BigQuery Data",
      blockerLabel: "VPC-SC Perimeter",
      passMsg: "BLOCKED by VPC Service Controls! Even valid IAM credentials cannot copy managed API data outside the perimeter.",
      failMsg: "BYPASSED! Without VPC-SC, IAM permissions allow copying data to an attacker's external project—VPC Firewalls don't inspect API calls."
    },
    sqli: {
      required: "armor",
      attacker: "SQLi / L7 Flood",
      targetLabel: "External Load Balancer",
      blockerLabel: "Cloud Armor WAF",
      passMsg: "BLOCKED at the edge by Cloud Armor! OWASP WAF rules and rate-limiting drop malicious HTTP requests before reaching backends.",
      failMsg: "BYPASSED! L3/L4 VPC Firewalls allow port 443 traffic through, letting SQL injection reach your application."
    },
    ssh: {
      required: "iap",
      attacker: "SSH Brute-Force",
      targetLabel: "Private VM (No Public IP)",
      blockerLabel: "Identity-Aware Proxy",
      passMsg: "BLOCKED by IAP! VMs have zero public IPs and only allow authenticated, context-verified admin tunnels through IAP.",
      failMsg: "EXPOSED! Public bastion or 0.0.0.0/0 SSH firewall rules leave port 22 reachable from the internet."
    },
    supply: {
      required: "binauth",
      attacker: "Untested Image",
      targetLabel: "Production GKE",
      blockerLabel: "Binary Authorization",
      passMsg: "BLOCKED at admission by Binary Authorization! Only cryptographically attested images passing Artifact Analysis scans can deploy.",
      failMsg: "BYPASSED! Kubernetes admits unverified or vulnerable container images without deploy-time attestation checks."
    },
    genai: {
      required: "modelarmor",
      attacker: "Prompt Injection + PII",
      targetLabel: "Vertex AI Gemini RAG",
      blockerLabel: "Model Armor + Cloud DLP",
      passMsg: "BLOCKED by Model Armor + Sensitive Data Protection! Prompt injections are filtered and PII is redacted before indexing/output.",
      failMsg: "BYPASSED! Network firewalls cannot detect adversarial LLM prompts or unredacted PII inside RAG responses."
    }
  };

  function renderSecDiagram() {
    const sc = scenarios[threatSel.value];
    const activeSet = new Set(ctrlBoxes.filter((c) => c.checked).map((c) => c.value));
    const blocked = activeSet.has(sc.required);

    const svgNS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.appendChild(el);
      return el;
    };

    add("rect", { x: 20, y: 60, width: 170, height: 74, rx: 10, fill: "var(--sidebar)", stroke: "var(--error)", "stroke-width": 2 });
    add("text", { x: 105, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--error)" }, "Threat Vector");
    add("text", { x: 105, y: 112, "text-anchor": "middle", "font-size": 12, fill: "var(--foreground)" }, sc.attacker);

    add("line", { x1: 190, y1: 97, x2: 268, y2: 97, stroke: blocked ? "var(--success)" : "var(--error)", "stroke-width": 3 });

    add("rect", {
      x: 268, y: 52, width: 190, height: 90, rx: 10,
      fill: "var(--card)", stroke: blocked ? "var(--success)" : "var(--error)",
      "stroke-width": 2.5, "stroke-dasharray": blocked ? "" : "6 4"
    });
    add("text", { x: 363, y: 84, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: blocked ? "var(--success)" : "var(--error)" }, blocked ? "CONTROL ACTIVE" : "MISSING CONTROL");
    add("text", { x: 363, y: 104, "text-anchor": "middle", "font-size": 12, "font-weight": "600", fill: "var(--foreground)" }, sc.blockerLabel);
    add("text", { x: 363, y: 124, "text-anchor": "middle", "font-size": 12, fill: blocked ? "var(--success)" : "var(--error)" }, blocked ? "BLOCKED" : "BYPASSED");

    add("line", {
      x1: 458, y1: 97, x2: 530, y2: 97,
      stroke: blocked ? "var(--border)" : "var(--error)", "stroke-width": 3,
      "stroke-dasharray": blocked ? "4 4" : ""
    });

    add("rect", { x: 530, y: 60, width: 170, height: 74, rx: 10, fill: "var(--sidebar)", stroke: blocked ? "var(--success)" : "var(--error)", "stroke-width": 2 });
    add("text", { x: 615, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "Target Asset");
    add("text", { x: 615, y: 112, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, sc.targetLabel);

    verdict.style.borderColor = blocked ? "var(--success)" : "var(--error)";
    verdict.innerHTML = `<strong style="color: ${blocked ? "var(--success)" : "var(--error)"};">${blocked ? "Protected:" : "Exposed:"}</strong> ${blocked ? sc.passMsg : sc.failMsg}`;
  }

  threatSel.addEventListener("change", renderSecDiagram);
  for (const cb of ctrlBoxes) cb.addEventListener("change", renderSecDiagram);
  renderSecDiagram();

  // Render 5-Layer Defense-in-Depth Map
  const layersSvg = target.querySelector("#sec-layers-svg");
  const lNS = "http://www.w3.org/2000/svg";
  const lAdd = (tag, attrs, text) => {
    const el = document.createElementNS(lNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    layersSvg.appendChild(el);
    return el;
  };
  const layers = [
    { title: "1. Edge WAF", sub: "Cloud Armor", foot: "DDoS / SQLi", color: "var(--chart-1)" },
    { title: "2. Identity", sub: "IAP + IAM + WIF", foot: "Zero-Trust Auth", color: "var(--chart-2)" },
    { title: "3. Compute", sub: "Binary Auth + HFW", foot: "Signed Pods / L4", color: "var(--chart-3)" },
    { title: "4. API & AI", sub: "VPC-SC + Model Armor", foot: "No Exfil + DLP", color: "var(--chart-4)" },
    { title: "5. Keys", sub: "Cloud KMS", foot: "CMEK / EKM / CSEK", color: "var(--chart-6)" }
  ];
  layers.forEach((ly, i) => {
    const x = 12 + i * 141;
    lAdd("rect", { x, y: 34, width: 126, height: 112, rx: 10, fill: "var(--sidebar)", stroke: ly.color, "stroke-width": 2 });
    lAdd("text", { x: x + 63, y: 62, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: ly.color }, ly.title);
    lAdd("text", { x: x + 63, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "600", fill: "var(--foreground)" }, ly.sub);
    lAdd("text", { x: x + 63, y: 122, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, ly.foot);
    if (i < layers.length - 1) {
      lAdd("text", { x: x + 133, y: 94, "text-anchor": "middle", "font-size": 14, fill: "var(--muted-foreground)" }, "→");
    }
  });

  const secAnswers = new Array(SECURITY_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#sec-quiz-container"),
    scoreEl: target.querySelector("#sec-quiz-score"),
    questions: SECURITY_QUESTIONS,
    answersState: secAnswers
  });
}
