import { NETWORK_PATTERNS_TABLE } from "../../data/matrices.js";
import { CLOUDNET_QUESTIONS, CLOUDNET_ALB_TABLE, CLOUDNET_NLB_TABLE } from "../../data/labs/cloudnet.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";
import { mapFigure, choices, miniGrid, pipeline, scopeBox, mapping, versus, foldAway } from "../concept-maps.js";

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
        <div id="cloudnet-lb-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <h2 class="text-xl font-bold">VPC and Firewall Essentials</h2>
        <div id="cloudnet-vpc-map"></div>
        <div id="cloudnet-firewall-map"></div>
        <div id="cloudnet-targets-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-5">
        <h2 class="text-xl font-bold">Container and Serverless Networking</h2>
        <div id="cloudnet-gke-map"></div>
        <ul class="prose-measure list-disc pl-5 space-y-1.5 text-sm text-[var(--muted-foreground)]">
          <li>${strong("VPC-native")} clusters (the default) give Pods alias IPs from a subnet secondary range and Services from another, so Pod IPs route natively in the VPC and peered VPCs. Container-native load balancing (NEGs) needs VPC-native.</li>
          <li>In Shared VPC, host-project admins create the secondary ranges.</li>
        </ul>
        <div id="cloudnet-run-map"></div>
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
  mountCloudNetMaps(target);
  target.querySelector("#cloudnet-patterns-table-mount").appendChild(renderResponsiveTable(NETWORK_PATTERNS_TABLE));

  renderQuizList({
    container: target.querySelector("#cloudnet-quiz-container"),
    scoreEl: target.querySelector("#cloudnet-quiz-score"),
    questions: CLOUDNET_QUESTIONS,
    answersState: new Array(CLOUDNET_QUESTIONS.length).fill(null)
  });
}

function mountCloudNetMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  const grid = (cells, tone) =>
    miniGrid({ rowLabels: ["External", "Internal"], colLabels: ["One region", "Several regions"], cells, tone });

  put(
    "#cloudnet-lb-map",
    mapFigure({
      title: "Which load balancer? Traffic type first, then exposure and scope",
      caption: "Pick the column from the traffic, then the cell from who connects (internet or VPC) and how many regions hold backends.",
      body: choices({
        question: "What does the traffic need?",
        columns: 3,
        options: [
          {
            when: "HTTP or HTTPS; route on host, path or headers",
            title: "Application Load Balancer",
            detail: "Layer 7 proxy",
            tone: "blue",
            body: grid([["Regional external", "Global external"], ["Regional internal", "Cross-region internal"]], "blue")
          },
          {
            when: "Plain TCP through a reverse proxy",
            title: "Proxy Network Load Balancer",
            detail: "Layer 4 proxy; SSL offload only on the global external one",
            tone: "violet",
            body: grid([["Regional external", "Global external"], ["Regional internal", "Cross-region internal"]], "violet")
          },
          {
            when: "Client source IP must survive, or UDP, ESP, ICMP",
            title: "Passthrough Network Load Balancer",
            detail: "Layer 4, no proxy; always regional",
            tone: "teal",
            body: grid([["Regional external", null], ["Internal (regional)", null]], "teal")
          }
        ]
      }),
      footnote: "Proxies (both left columns) do not preserve the client IP by default. Not shown: classic load balancers and the global external passthrough Network Load Balancer (Preview)."
    })
  );
  put(
    "#cloudnet-lb-map",
    foldAway("Full load balancer tables (traffic types and SSL offload)", [
      renderResponsiveTable(CLOUDNET_ALB_TABLE),
      renderResponsiveTable(CLOUDNET_NLB_TABLE)
    ])
  );

  put(
    "#cloudnet-vpc-map",
    mapFigure({
      title: "What is global and what is regional in a VPC",
      caption: "One VPC network spans every region. Its routes and firewall rules are global; each subnet lives in one region.",
      body: scopeBox({
        title: "VPC network (custom mode)",
        tag: "Global",
        tone: "blue",
        detail: "Routes and VPC firewall rules belong to the network, not to a region.",
        chips: ["System default route 0.0.0.0/0", "Subnet routes", "Custom static routes", "Dynamic routes from Cloud Router (BGP)", "VPC firewall rules"],
        children: [
          {
            title: "Region us-central1",
            tag: "Regional",
            tone: "teal",
            chips: ["Subnet: primary range for VMs", "Secondary range: GKE Pods", "Secondary range: GKE Services"]
          },
          {
            title: "Region europe-west1",
            tag: "Regional",
            tone: "teal",
            chips: ["Subnet: primary range for VMs"]
          }
        ]
      }),
      footnote: "Auto mode creates one subnet per region inside 10.128.0.0/9; custom mode creates none, so you choose every range. Use custom mode in production; converting auto to custom is one-way. The dynamic routing mode decides whether routes learned by Cloud Router apply in one region or in all regions."
    })
  );

  put(
    "#cloudnet-firewall-map",
    mapFigure({
      title: "Firewall evaluation order (default)",
      caption: "Traffic falls through the steps from top to bottom. The first rule that matches allows or denies it and evaluation stops; with no match (or goto_next) it drops to the next step.",
      body: pipeline([
        { badge: "H", title: "Hierarchical firewall policies", detail: "Organization first, then folders from the top down.", tone: "blue" },
        { badge: "S", title: "Regional system firewall policies", detail: "Created only in regions where a Google service needs rules. You can only toggle their logging.", muted: true, tag: "Google-managed" },
        { badge: "V", title: "VPC firewall rules", detail: "By priority; on a tie between allow and deny, deny wins. Allow or deny only, no goto_next.", tone: "violet" },
        { badge: "G", title: "Global network firewall policy", tone: "teal" },
        { badge: "R", title: "Regional network firewall policies", tone: "teal" },
        { badge: "I", title: "Implied action", detail: "Egress allowed; ingress to VMs denied.", tone: "amber" }
      ]),
      footnote: "Hook: Happy Seals Visit Greenland's Rocky Islands. A network can be set to evaluate network firewall policies before VPC firewall rules. Rules are stateful: return traffic for an allowed connection is allowed."
    })
  );

  put(
    "#cloudnet-targets-map",
    mapFigure({
      title: "Who a rule applies to: service accounts or network tags",
      body: versus(
        {
          title: "Target service accounts",
          badge: "Strict control",
          tone: "green",
          pros: ["Attaching a service account to a VM needs permission to use that account", "Network firewall policies can also target secure tags, which are IAM-controlled"]
        },
        {
          title: "Target network tags",
          badge: "Convenient",
          tone: "amber",
          pros: ["Quick to add and remove"],
          cons: ["Anyone who can edit a VM can change its tags, and so its firewall rules"]
        },
        { verdict: "Exam rule: for strict control, target service accounts." }
      )
    })
  );

  put(
    "#cloudnet-gke-map",
    mapFigure({
      title: "Which load balancer a GKE object creates",
      caption: "Services give Layer 4 passthrough load balancers; Ingress and Gateway give Layer 7 Application Load Balancers.",
      body: mapping(
        [
          { from: "Service type LoadBalancer", fromDetail: "External", to: "Regional external passthrough Network Load Balancer", tone: "teal" },
          { from: "Service type LoadBalancer", fromDetail: "Internal", to: "Internal passthrough Network Load Balancer", tone: "teal" },
          { from: "Ingress", fromDetail: "External", to: "Classic Application Load Balancer", note: "Not the global external one: a common trap", tone: "amber" },
          { from: "Ingress", fromDetail: "Internal", to: "Internal Application Load Balancer", tone: "blue" },
          { from: "Gateway", fromDetail: "gke-l7-global-external-managed", to: "Global external Application Load Balancer", tone: "blue" },
          { from: "Gateway", fromDetail: "gke-l7-rilb", to: "Regional internal Application Load Balancer", note: "Classes ending in -mc span clusters", tone: "blue" }
        ],
        { leftHeader: "GKE object", rightHeader: "Load balancer it deploys" }
      )
    })
  );

  put(
    "#cloudnet-run-map",
    mapFigure({
      title: "Cloud Run reaching private IPs in a VPC",
      body: versus(
        {
          title: "Direct VPC egress",
          badge: "Recommended",
          tone: "green",
          pros: ["No connector VMs or VM charges", "Lower latency, higher throughput", "Network tags per service"],
          cons: ["Uses more IP addresses", "Slower scaling from zero"]
        },
        {
          title: "Serverless VPC Access connector",
          tone: "amber",
          pros: ["Uses fewer IP addresses"],
          cons: ["Billed connector VMs", "Tags shared by every service on the connector"]
        },
        { verdict: "Both are outbound only: inbound traffic from the VPC reaches Cloud Run through a load balancer." }
      )
    })
  );
}
