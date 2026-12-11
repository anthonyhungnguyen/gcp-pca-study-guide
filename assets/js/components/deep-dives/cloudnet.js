import { NETWORK_PATTERNS_TABLE } from "../../data/matrices.js";
import { CLOUDNET_QUESTIONS, CLOUDNET_ALB_TABLE, CLOUDNET_NLB_TABLE } from "../../data/labs/cloudnet.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

// Facts on this page are checked against docs.cloud.google.com; see the source list in data/labs/cloudnet.js.
export function renderCloudNetDeepDive(target) {
  const strong = (text) => `<strong class="text-[var(--foreground)]">${text}</strong>`;

  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Cloud-Native Networking &amp; Load Balancing (Section 1.3)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Build one global custom-mode VPC, layer firewall policy from the organization down, and pick load balancers by traffic type, exposure, region count and whether the client IP must survive.
          </p>
        </div>
      </header>

      <div id="cloudnet-cheat-sheet"></div>

      <section class="space-y-5">
        <h2 class="text-xl font-bold">Choosing a Load Balancer</h2>
        <div id="cloudnet-alb-table-mount"></div>
        <div id="cloudnet-nlb-table-mount"></div>
        <p class="text-xs text-[var(--muted-foreground)]">Not shown: classic Application and classic proxy Network Load Balancers (global in Premium Tier, regional in Standard Tier) and the global external passthrough Network Load Balancer (Preview).</p>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Which load balancer?</h3>
          <ol class="list-decimal pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li>${strong("HTTP or HTTPS:")} Application Load Balancer (Layer 7, routes on headers and URL).</li>
            <li>${strong("Plain TCP through a reverse proxy:")} proxy Network Load Balancer. Only the global external (and classic) one offers SSL offload.</li>
            <li>${strong("Client source IP must be preserved, or UDP, ESP, ICMP:")} passthrough Network Load Balancer. Proxies do not preserve the client IP by default.</li>
            <li>${strong("Backends in several regions:")} global (external) or cross-region (internal). The internal passthrough Network Load Balancer is always regional.</li>
          </ol>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <h2 class="text-xl font-bold">VPC and Firewall Essentials</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div class="space-y-2">
            <h3 class="text-base font-semibold">VPC and routing</h3>
            <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>${strong("Global network, regional subnets:")} the VPC network, its routes and firewall rules are global resources.</li>
              <li>${strong("Auto mode")} creates one subnet per region inside 10.128.0.0/9; ${strong("custom mode")} creates none. Use custom mode in production. Auto to custom is one-way.</li>
              <li>${strong("Routes:")} a system default route (0.0.0.0/0), subnet routes, custom static routes, and dynamic routes that Cloud Router learns over BGP.</li>
              <li>${strong("Dynamic routing mode")} decides whether dynamic routes apply in one region or in all regions.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h3 class="text-base font-semibold">Firewalls</h3>
            <ol class="list-decimal pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>${strong("Hierarchical firewall policies")} on the organization, then folders (top-down).</li>
              <li>Regional system firewall policies (Google-managed step).</li>
              <li>${strong("VPC firewall rules")} by priority; on a tie, deny wins.</li>
              <li>${strong("Global, then regional, network firewall policies.")}</li>
              <li>${strong("Implied action:")} egress allowed; ingress to VMs denied.</li>
            </ol>
            <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>Default order shown; a network can put network firewall policies before VPC firewall rules.</li>
              <li>Rules are ${strong("stateful")}: return traffic for an allowed connection is allowed.</li>
              <li>${strong("Target service accounts")} for strict control; anyone who can edit a VM can change its network tags. Network firewall policies can also target secure tags.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <h2 class="text-xl font-bold">Container and Serverless Networking</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div class="space-y-2">
            <h3 class="text-base font-semibold">GKE</h3>
            <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>${strong("VPC-native")} (default for new clusters): Pods get alias IPs from a subnet secondary range, Services from another (or a GKE-managed range).</li>
              <li>Pod IPs route natively in the VPC and peered VPCs. NEGs (container-native load balancing to Pod IPs) need VPC-native.</li>
              <li>Shared VPC: host-project admins create the secondary ranges.</li>
              <li>${strong("Service type LoadBalancer:")} regional external passthrough Network Load Balancer; internal Services get an internal passthrough Network Load Balancer.</li>
              <li>${strong("Ingress:")} external deploys the classic Application Load Balancer; internal deploys the internal Application Load Balancer.</li>
              <li>${strong("Gateway")} (evolves Ingress): the GatewayClass picks the load balancer, e.g. gke-l7-global-external-managed or gke-l7-rilb (internal); -mc classes span clusters.</li>
            </ul>
          </div>
          <div class="space-y-2">
            <h3 class="text-base font-semibold">Cloud Run reaching the VPC</h3>
            <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>${strong("Direct VPC egress (recommended):")} no connector VMs or VM charges, lower latency, higher throughput, per-service network tags. Uses more IP addresses; scaling from zero is slower.</li>
              <li>${strong("Serverless VPC Access connector:")} fewer IP addresses, but billed connector VMs and tags shared by every service on the connector.</li>
              <li>Both are outbound only; inbound from the VPC goes through a load balancer.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <h2 class="text-xl font-bold">Peering, Shared VPC and Private Service Connect</h2>
        <p class="prose-measure text-sm text-[var(--muted-foreground)]">Recap only. Topology trade-offs and hybrid links are taught in the <a href="#deep-dives/networking" class="font-medium text-[var(--link)] hover:underline">Hybrid Networking lab</a>.</p>
        <div id="cloudnet-patterns-table-mount"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Pick load balancers and VPC integrations from scenario clues.</p>
          </div>
          <span id="cloudnet-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${CLOUDNET_QUESTIONS.length}</span>
        </div>
        <div id="cloudnet-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#cloudnet-cheat-sheet").appendChild(renderCheatSheet("cloudnet"));
  target.querySelector("#cloudnet-alb-table-mount").appendChild(renderResponsiveTable(CLOUDNET_ALB_TABLE));
  target.querySelector("#cloudnet-nlb-table-mount").appendChild(renderResponsiveTable(CLOUDNET_NLB_TABLE));
  target.querySelector("#cloudnet-patterns-table-mount").appendChild(renderResponsiveTable(NETWORK_PATTERNS_TABLE));

  renderQuizList({
    container: target.querySelector("#cloudnet-quiz-container"),
    scoreEl: target.querySelector("#cloudnet-quiz-score"),
    questions: CLOUDNET_QUESTIONS,
    answersState: new Array(CLOUDNET_QUESTIONS.length).fill(null)
  });
}
