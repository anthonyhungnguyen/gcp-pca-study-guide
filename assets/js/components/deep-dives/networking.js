import { NETWORK_PATTERNS_TABLE } from "../../data/matrices.js";
import { NETWORKING_QUESTIONS } from "../../data/quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderNetworkingDeepDive(target) {
  target.innerHTML = `
    <div class="space-y-6">
      <div id="networking-cheat-sheet"></div>
      <!-- Quick Reference -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 class="text-base sm:text-lg font-bold">Hybrid Networking &amp; Connectivity (Section 2.1)</h2>
            <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">
              Pick hybrid links by bandwidth, colocation presence, and internet-avoidance rules; pick multi-VPC patterns by Organization boundaries and transitivity.
            </p>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--sidebar)] border border-[var(--border)] shrink-0" style="color: var(--chart-2);">
            ~15–17.5% Domain
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-1);">Dedicated Interconnect</div>
            <div class="text-base font-bold tabular-nums">10 / 100 Gbps</div>
            <p class="text-xs text-[var(--muted-foreground)]">Private fiber at Google colo. 4 links across 2 metros = <strong>99.99% SLA</strong>.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-2);">Partner Interconnect</div>
            <div class="text-base font-bold tabular-nums">50 Mbps – 50 Gbps</div>
            <p class="text-xs text-[var(--muted-foreground)]">Private link via carrier partner when you lack a Google colo presence.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-3);">HA Cloud VPN</div>
            <div class="text-base font-bold tabular-nums">99.99% SLA</div>
            <p class="text-xs text-[var(--muted-foreground)]">Encrypted IPsec over public internet (~3 Gbps/tunnel) + Cloud Router BGP.</p>
          </div>
          <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] space-y-1">
            <div class="text-xs font-semibold" style="color: var(--chart-4);">Private Service Connect</div>
            <div class="text-base font-bold tabular-nums">Zero Overlap</div>
            <p class="text-xs text-[var(--muted-foreground)]">Consumer-initiated private VIP endpoints to Google APIs or SaaS producers.</p>
          </div>
        </div>
      </section>

      <!-- Interactive Hybrid Topology Explorer -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="space-y-1">
          <h3 class="text-base font-semibold">Interactive Hybrid &amp; Multi-VPC Topology Explorer</h3>
          <p class="text-xs sm:text-sm text-[var(--muted-foreground)]">Switch hybrid link, private API routing, and multi-VPC architecture to inspect packet paths and PCA routing rules.</p>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 pb-3 border-b border-[var(--card-border)] text-xs">
          <label class="flex items-center gap-2 min-w-0">
            <span class="font-semibold text-[var(--muted-foreground)]">Hybrid Link:</span>
            <select id="net-link-select" class="px-2.5 py-1 rounded-md text-xs bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="dedicated">Dedicated Interconnect (10/100 Gbps)</option>
              <option value="partner">Partner Interconnect (Carrier L2/L3)</option>
              <option value="vpn">HA Cloud VPN (IPsec Internet)</option>
            </select>
          </label>
          <label class="flex items-center gap-2 min-w-0">
            <span class="font-semibold text-[var(--muted-foreground)]">Multi-VPC Pattern:</span>
            <select id="net-vpc-select" class="px-2.5 py-1 rounded-md text-xs bg-[var(--background)] text-[var(--foreground)] border border-[var(--border)]">
              <option value="shared">Shared VPC (Single Org)</option>
              <option value="peering">VPC Network Peering</option>
              <option value="ncc">Network Connectivity Center (NCC)</option>
            </select>
          </label>
          <label class="flex items-center gap-2 cursor-pointer">
            <input id="net-pga-toggle" type="checkbox" checked class="accent-[var(--primary)]" />
            <span class="font-semibold text-[var(--foreground)]">Private Google Access / PSC</span>
          </label>
        </div>

        <div class="w-full overflow-x-auto">
          <svg id="net-topology-svg" viewBox="0 0 720 230" class="w-full min-w-[560px] h-auto" role="img" aria-label="Hybrid networking and multi-VPC topology diagram"></svg>
        </div>

        <div id="net-diagnosis" class="grid grid-cols-1 sm:grid-cols-3 gap-3"></div>
      </section>

      <!-- Multi-VPC & Connectivity Table -->
      <div id="net-patterns-table-mount" class="space-y-3"></div>

      <!-- Cloud Router & DNS Nuances -->
      <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 sm:p-5 text-xs sm:text-sm space-y-2">
        <h3 class="text-base font-semibold">High-Yield Networking Exam Rules</h3>
        <ul class="list-disc pl-5 space-y-1 text-[var(--muted-foreground)]">
          <li><strong>Global vs. Regional Dynamic Routing:</strong> Cloud Router defaults to Regional routing; switch VPC Dynamic Routing Mode to <strong>Global</strong> when on-prem needs to reach subnets in any GCP region via one Interconnect/VPN.</li>
          <li><strong>Cloud DNS Hybrid Resolution:</strong> Use <strong>DNS Forwarding Zones</strong> (outbound to on-prem) and <strong>Inbound Server Policies</strong> (on-prem resolving GCP private zones).</li>
          <li><strong>Interconnect Encryption:</strong> Dedicated &amp; Partner Interconnect are private L2/L3 circuits, not encrypted by default—layer <strong>MACsec for Interconnect</strong> or <strong>HA VPN over Interconnect</strong> when compliance mandates encryption in transit.</li>
        </ul>
      </section>

      <!-- Networking Quick-Check -->
      <section class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-semibold">Networking Quick-Check Scenarios (3)</h3>
            <p class="text-xs text-[var(--muted-foreground)]">Verify hybrid connectivity, VPC peering transitivity, and private API access.</p>
          </div>
          <span id="net-quiz-score" class="text-xs sm:text-sm font-semibold tabular-nums">Score: 0 / 3</span>
        </div>
        <div id="net-quiz-container" class="space-y-3"></div>
      </section>
    </div>
  `;

  target.querySelector("#networking-cheat-sheet").appendChild(renderCheatSheet("networking"));
  target.querySelector("#net-patterns-table-mount").appendChild(renderResponsiveTable(NETWORK_PATTERNS_TABLE));

  const linkSel = target.querySelector("#net-link-select");
  const vpcSel = target.querySelector("#net-vpc-select");
  const pgaToggle = target.querySelector("#net-pga-toggle");
  const svg = target.querySelector("#net-topology-svg");
  const diagnosis = target.querySelector("#net-diagnosis");

  function renderNetSvg() {
    const linkType = linkSel.value;
    const vpcType = vpcSel.value;
    const pgaOn = pgaToggle.checked;

    const svgNS = "http://www.w3.org/2000/svg";
    svg.innerHTML = "";
    const add = (tag, attrs, text) => {
      const el = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      if (text !== undefined) el.textContent = text;
      svg.appendChild(el);
      return el;
    };

    const box = (x, y, w, h, title, sub, strokeColor = "var(--border)", fill = "var(--card)") => {
      add("rect", { x, y, width: w, height: h, rx: 10, fill, stroke: strokeColor, "stroke-width": 1.75 });
      add("text", { x: x + w / 2, y: y + 26, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--foreground)" }, title);
      if (sub) {
        add("text", { x: x + w / 2, y: y + 45, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, sub);
      }
    };

    // On-Prem Box
    box(16, 75, 140, 72, "On-Premises", "RFC 1918 + BGP", "var(--border)", "var(--sidebar)");

    // Link Line & Label
    const linkMeta = {
      dedicated: { label: "Dedicated Fiber", sub: "10/100 Gbps • Colo", color: "var(--chart-1)", dash: "" },
      partner: { label: "Carrier Partner", sub: "50M–50G • No Colo", color: "var(--chart-2)", dash: "" },
      vpn: { label: "IPsec HA VPN", sub: "Internet • ~3 Gbps", color: "var(--chart-3)", dash: "6 4" }
    }[linkType];

    add("line", {
      x1: 156, y1: 111, x2: 266, y2: 111,
      stroke: linkMeta.color, "stroke-width": 3, "stroke-dasharray": linkMeta.dash
    });
    add("text", { x: 211, y: 97, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: linkMeta.color }, linkMeta.label);
    add("text", { x: 211, y: 132, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, linkMeta.sub);

    // Cloud Router + Hub
    const hubTitle = vpcType === "ncc" ? "NCC Hub" : vpcType === "shared" ? "Shared Host VPC" : "Hub VPC";
    const hubSub = vpcType === "ncc" ? "Transitive Spokes" : vpcType === "shared" ? "Cloud Router + Subnets" : "Non-Transitive";
    box(266, 75, 165, 72, hubTitle, hubSub, "var(--primary)", "var(--card)");

    // Spoke / Service Projects
    box(490, 20, 210, 58, vpcType === "shared" ? "Service Project A" : "App VPC (Spoke A)", "GKE / Compute VMs", "var(--border)", "var(--card)");
    box(490, 148, 210, 58, pgaOn ? "Google APIs (Private)" : "Public APIs / NAT", pgaOn ? "GCS / BQ via PSC / PGA" : "Egress via Cloud NAT", pgaOn ? "var(--success)" : "var(--warning)", "var(--sidebar)");

    // Connection Hub -> App
    add("line", { x1: 431, y1: 95, x2: 490, y2: 49, stroke: "var(--primary)", "stroke-width": 2 });
    add("text", { x: 454, y: 63, "text-anchor": "middle", "font-size": 12, fill: "var(--foreground)" }, vpcType === "peering" ? "Peer" : "Route");

    // Connection App/Hub -> Google APIs
    add("line", {
      x1: 431, y1: 128, x2: 490, y2: 175,
      stroke: pgaOn ? "var(--success)" : "var(--warning)", "stroke-width": 2,
      "stroke-dasharray": pgaOn ? "" : "5 3"
    });
    add("text", {
      x: 455, y: 168, "text-anchor": "middle", "font-size": 12,
      fill: pgaOn ? "var(--success)" : "var(--warning)"
    }, pgaOn ? "Private" : "NAT");

    // Spoke-to-Spoke warning for Peering
    if (vpcType === "peering") {
      add("text", { x: 348, y: 176, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--error)" }, "Spoke A ✕ Spoke B (No Transitivity)");
    } else if (vpcType === "ncc") {
      add("text", { x: 348, y: 176, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--success)" }, "Full Transitive Mesh Enabled");
    } else {
      add("text", { x: 348, y: 176, "text-anchor": "middle", "font-size": 12, "font-weight": "700", fill: "var(--primary)" }, "Centralized Subnets & Firewalls");
    }

    const linkDiag = {
      dedicated: "Use 4 connections across 2 edge availability domains in 2 metro areas for 99.99% SLA.",
      partner: "Ideal when on-prem is remote from Google colocation facilities; carrier handles last mile.",
      vpn: "Fastest encrypted rollout (99.99% SLA with 2 interfaces + BGP); pair as backup for Interconnect."
    }[linkType];

    const vpcDiag = {
      shared: "Best default within one Organization: SecOps owns Host VPC, devs deploy into Service Projects.",
      peering: "Watch out! VPC Peering is non-transitive and caps around ~25 peers—don't use for hub-and-spoke.",
      ncc: "Enterprise hub-and-spoke across VPCs, Interconnect VLANs, HA VPNs, and SD-WAN appliances."
    }[vpcType];

    const pgaDiag = pgaOn
      ? "VMs with zero external IPs reach GCS/BigQuery/Vertex AI privately via Private Google Access or PSC."
      : "Private VMs require Cloud NAT for outbound internet access (and never accept unsolicited inbound traffic).";

    diagnosis.innerHTML = `
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1" style="color: ${linkMeta.color};">Hybrid Link Rule</strong>
        ${linkDiag}
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1 text-[var(--primary)]">VPC Topology Rule</strong>
        ${vpcDiag}
      </div>
      <div class="p-3 rounded-lg bg-[var(--sidebar)] border border-[var(--card-border)] text-xs">
        <strong class="block mb-1" style="color: ${pgaOn ? "var(--success)" : "var(--warning)"};">API &amp; Egress Path</strong>
        ${pgaDiag}
      </div>
    `;
  }

  linkSel.addEventListener("change", renderNetSvg);
  vpcSel.addEventListener("change", renderNetSvg);
  pgaToggle.addEventListener("change", renderNetSvg);
  renderNetSvg();

  const netAnswers = new Array(NETWORKING_QUESTIONS.length).fill(null);
  renderQuizList({
    container: target.querySelector("#net-quiz-container"),
    scoreEl: target.querySelector("#net-quiz-score"),
    questions: NETWORKING_QUESTIONS,
    answersState: netAnswers
  });
}
