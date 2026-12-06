import { KMS_ENCRYPTION_TABLE } from "../../data/matrices.js";
import { SECURITY_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderSecurityDeepDive(target) {
  target.innerHTML = `
    <div class="space-y-6">
      <div id="security-cheat-sheet"></div>
      <!-- Quick Reference -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-bold">Security Perimeters, IAM, KMS &amp; AI Security (Section 3.1)</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Defense-in-depth on Google Cloud separates network L3/L4 filtering, API perimeters (VPC-SC), identity context (IAP/WIF), and supply chain / GenAI guardrails.
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--sidebar)] border border-[var(--border)] shrink-0" style="color: var(--chart-3);">
            ~17.5% Domain
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-1);">IAM &amp; WIF</div>
            <div class="text-base font-bold">Keyless Auth</div>
            <p class="text-xs text-[var(--muted-foreground)]">Org → Folders → Projects inheritance; use Workload Identity Federation over static JSON keys.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-2);">VPC Service Controls</div>
            <div class="text-base font-bold">API Perimeter</div>
            <p class="text-xs text-[var(--muted-foreground)]">Stops compromised IAM credentials from copying GCS/BigQuery data to external projects.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-3);">Cloud KMS</div>
            <div class="text-base font-bold">CMEK / EKM / CSEK</div>
            <p class="text-xs text-[var(--muted-foreground)]">Choose key custody by regulatory control, rotation, and external HSM needs.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-4);">GenAI &amp; Supply Chain</div>
            <div class="text-base font-bold">Model Armor + DLP</div>
            <p class="text-xs text-[var(--muted-foreground)]">Prompt injection guardrails, PII redaction, and Binary Authorization for GKE.</p>
          </div>
        </div>
      </section>

      <!-- Interactive Defense-in-Depth Attack Simulator -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="space-y-1">
          <h3 class="text-base font-semibold">Interactive Defense-in-Depth Attack Simulator</h3>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">Pick an attack vector and toggle GCP security controls to verify which layer actually stops the threat.</p>
        </div>

        <div class="space-y-3 pb-3 border-b border-[var(--card-border)]">
          <label class="block space-y-1">
            <span class="text-xs font-semibold text-[var(--muted-foreground)]">Threat Scenario</span>
            <select id="sec-threat-select" class="w-full sm:w-auto px-3 py-1.5 rounded-lg text-xs sm:text-sm bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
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

        <div class="w-full overflow-x-auto">
          <svg id="sec-defense-svg" viewBox="0 0 720 200" class="w-full min-w-[560px] h-auto" role="img" aria-label="Defense-in-depth security evaluation diagram"></svg>
        </div>

        <div id="sec-verdict" class="p-3.5 rounded-lg bg-[var(--sidebar)] border border-[var(--border)] text-xs sm:text-sm"></div>
      </section>

      <!-- KMS Matrix -->
      <div id="sec-kms-table-mount" class="space-y-3"></div>

      <!-- Audit Logs & Org Policies -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 text-xs sm:text-sm space-y-2">
        <h3 class="text-base font-semibold">Cloud Audit Logs &amp; Governance Traps</h3>
        <ul class="list-disc pl-5 space-y-1 text-[var(--muted-foreground)]">
          <li><strong>Admin Activity Logs:</strong> Always on, free, retained 400 days—records configuration/IAM writes.</li>
          <li><strong>Data Access Audit Logs:</strong> Disabled by default (except BigQuery) due to volume/cost—enable explicitly for HIPAA/PCI buckets &amp; databases.</li>
          <li><strong>Access Transparency &amp; Assured Workloads:</strong> Near-real-time logs of Google support access plus regional/compliance guardrails (e.g., HIPAA, EU data sovereignty).</li>
          <li><strong>Organization Policies:</strong> Guardrails enforced downward (e.g. <code>constraints/compute.vmExternalIpAccess</code>, <code>iam.disableServiceAccountKeyCreation</code>) that even Project Owners cannot override.</li>
        </ul>
      </section>

      <!-- Security Quick-Check -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-semibold">Security Quick-Check Scenarios (3)</h3>
            <p class="text-xs text-[var(--muted-foreground)]">Practice distinguishing VPC-SC, Cloud EKM, and Binary Authorization.</p>
          </div>
          <span id="sec-quiz-score" class="text-xs sm:text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="sec-quiz-container" class="space-y-3"></div>
      </section>
    </div>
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

    // Node 1: Threat
    add("rect", { x: 20, y: 60, width: 170, height: 74, rx: 10, fill: "var(--sidebar)", stroke: "var(--error)", "stroke-width": 2 });
    add("text", { x: 105, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--error)" }, "Threat Vector");
    add("text", { x: 105, y: 112, "text-anchor": "middle", "font-size": 12, fill: "var(--foreground)" }, sc.attacker);

    // Line 1->2
    add("line", { x1: 190, y1: 97, x2: 268, y2: 97, stroke: blocked ? "var(--success)" : "var(--error)", "stroke-width": 3 });

    // Node 2: Control Gate
    add("rect", {
      x: 268, y: 52, width: 190, height: 90, rx: 10,
      fill: "var(--card)", stroke: blocked ? "var(--success)" : "var(--error)",
      "stroke-width": 2.5, "stroke-dasharray": blocked ? "" : "6 4"
    });
    add("text", { x: 363, y: 84, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: blocked ? "var(--success)" : "var(--error)" }, blocked ? "CONTROL ACTIVE" : "MISSING CONTROL");
    add("text", { x: 363, y: 104, "text-anchor": "middle", "font-size": 12, "font-weight": "600", fill: "var(--foreground)" }, sc.blockerLabel);
    add("text", { x: 363, y: 124, "text-anchor": "middle", "font-size": 12, fill: blocked ? "var(--success)" : "var(--error)" }, blocked ? "BLOCKED" : "BYPASSED");

    // Line 2->3
    add("line", {
      x1: 458, y1: 97, x2: 530, y2: 97,
      stroke: blocked ? "var(--border)" : "var(--error)", "stroke-width": 3,
      "stroke-dasharray": blocked ? "4 4" : ""
    });

    // Node 3: Protected Asset
    add("rect", { x: 530, y: 60, width: 170, height: 74, rx: 10, fill: "var(--sidebar)", stroke: blocked ? "var(--success)" : "var(--error)", "stroke-width": 2 });
    add("text", { x: 615, y: 92, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, "Target Asset");
    add("text", { x: 615, y: 112, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, sc.targetLabel);

    verdict.style.borderColor = blocked ? "var(--success)" : "var(--error)";
    verdict.innerHTML = `<strong style="color: ${blocked ? "var(--success)" : "var(--error)"};">${blocked ? "Protected:" : "Exposed:"}</strong> ${blocked ? sc.passMsg : sc.failMsg}`;
  }

  threatSel.addEventListener("change", renderSecDiagram);
  for (const cb of ctrlBoxes) cb.addEventListener("change", renderSecDiagram);
  renderSecDiagram();

  const secAnswers = new Array(SECURITY_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#sec-quiz-container"),
    scoreEl: target.querySelector("#sec-quiz-score"),
    questions: SECURITY_QUESTIONS,
    answersState: secAnswers
  });
}
