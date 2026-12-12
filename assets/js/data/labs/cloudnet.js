// Sources (checked against docs.cloud.google.com):
//   load-balancing/docs/choosing-load-balancer, load-balancing/docs/load-balancing-overview,
//   vpc/docs/vpc, vpc/docs/routes, firewall/docs/firewalls, firewall/docs/firewall-policies-overview,
//   firewall/docs/firewall-policies-rule-eval-order, kubernetes-engine/docs/concepts/alias-ips,
//   kubernetes-engine/docs/concepts/{ingress,gateway-api,service-load-balancer},
//   run/docs/configuring/connecting-vpc
// Plain text only: these strings are inserted as text or HTML, so avoid angle brackets and ampersands.

export const CLOUDNET_GOALS = [
  "Choose a load balancer by traffic type, exposure, scope and proxy mode.",
  "Design custom-mode VPCs with layered firewall policies targeted by service account.",
  "Map GKE and Cloud Run networking options to the right VPC integration."
];

export const CLOUDNET_QUESTIONS = [
  {
    domain: "Section 1 • Load Balancer Selection",
    prompt: "A public HTTPS storefront runs on managed instance groups in us-central1 and europe-west1. The team wants one load balancer that sends /api requests and /static requests to different backends in both regions. Which load balancer fits?",
    options: [
      "Regional external Application Load Balancer in us-central1",
      "Global external proxy Network Load Balancer",
      "Global external Application Load Balancer",
      "One regional external passthrough Network Load Balancer per region"
    ],
    answer: 2,
    rationale: "URL path routing is a Layer 7 decision, so it needs an Application Load Balancer, and backends in two regions need the global external one. The global external proxy Network Load Balancer is also global, but it is Layer 4 (TCP), so it cannot route on the URL path."
  },
  {
    domain: "Section 1 • Load Balancer Selection",
    prompt: "An internal syslog collector receives UDP traffic from VMs in the same region and VPC network. The collectors must see each sender's original source IP address. Which load balancer should you use?",
    options: [
      "Internal passthrough Network Load Balancer",
      "Regional internal proxy Network Load Balancer",
      "Cross-region internal Application Load Balancer",
      "Regional internal Application Load Balancer"
    ],
    answer: 0,
    rationale: "Passthrough Network Load Balancers preserve client source IP addresses and the internal one supports UDP. The regional internal proxy Network Load Balancer is internal and regional too, but it only handles TCP and, as a proxy, does not preserve the client IP by default."
  },
  {
    domain: "Section 1 • Serverless Networking",
    prompt: "A Cloud Run service must reach a Memorystore instance on a private IP in your VPC network. You want the lowest latency, no extra VM charges, and firewall rules that apply to this service alone through its own network tags. What should you configure?",
    options: [
      "A Serverless VPC Access connector shared by the team's services",
      "A Cloud NAT gateway on the VPC network",
      "Private Google Access on the Memorystore subnet",
      "Direct VPC egress on the Cloud Run service"
    ],
    answer: 3,
    rationale: "Direct VPC egress is Google's recommended option: lower latency, higher throughput, no additional VM charges, and each service can carry its own network tags. A Serverless VPC Access connector also reaches private IPs, but it runs billed connector VMs and its tags are shared by every service using it."
  }
];

export const CLOUDNET_CHEAT_SHEET = {
  title: "Cloud-Native Networking & Load Balancing",
  leftHeader: "Concept",
  rightHeader: "Exam rule",
  rows: [
    ["VPC scope", "The VPC network, its routes and firewall rules are global; subnets are regional. Use custom mode in production."],
    ["Firewall order (default)", "Hierarchical policies (organization, then folders), then Google-managed regional system policies, then VPC firewall rules, then global and regional network firewall policies; implied allow egress and deny ingress last. First match decides."],
    ["Firewall targets", "For strict control target service accounts, not network tags: anyone who can edit a VM can change its tags."],
    ["HTTP(S) traffic", "Application Load Balancer: global external for internet apps with multi-region backends, cross-region internal for private multi-region apps."],
    ["Client IP must survive, or UDP, ESP, ICMP", "Passthrough Network Load Balancer. The internal passthrough one is always regional."],
    ["Cloud Run to private IPs", "Direct VPC egress (recommended): no connector VMs, lower latency. A connector uses fewer IP addresses but costs VM charges."]
  ],
  traps: [
    "Proxy load balancers (Application and proxy Network Load Balancers) do not preserve the client IP address by default.",
    "GKE Ingress for external traffic deploys the classic Application Load Balancer; the gke-l7-global-external-managed Gateway class gives the global external one.",
    "The default network is pre-populated with allow-ingress rules (default-allow-internal, -ssh, -rdp, -icmp), so it is not locked down."
  ]
};

// Split in two so each table fits the site's scroll-capped .table-wrapper without hiding rows.
export const CLOUDNET_ALB_TABLE = {
  id: "cloudnet-alb-table",
  title: "Application Load Balancers (Layer 7, proxy)",
  caption: "Generally available, non-classic Application Load Balancers by exposure, scope and traffic type",
  headers: ["Load balancer", "Exposure", "Scope", "Traffic"],
  rows: [
    ["Global external Application Load Balancer", "External", "Global (multi-region backends)", "HTTP or HTTPS"],
    ["Regional external Application Load Balancer", "External", "Regional", "HTTP or HTTPS"],
    ["Cross-region internal Application Load Balancer", "Internal", "Cross-region", "HTTP or HTTPS"],
    ["Regional internal Application Load Balancer", "Internal", "Regional", "HTTP or HTTPS"]
  ]
};

export const CLOUDNET_NLB_TABLE = {
  id: "cloudnet-nlb-table",
  title: "Network Load Balancers (Layer 4, proxy or passthrough)",
  caption: "Generally available, non-classic Network Load Balancers by mode, exposure, scope and traffic type",
  headers: ["Load balancer", "Mode", "Exposure", "Scope", "Traffic"],
  rows: [
    ["Global external proxy Network Load Balancer", "Proxy", "External", "Global (multi-region backends)", "TCP with optional SSL offload"],
    ["Regional external proxy Network Load Balancer", "Proxy", "External", "Regional", "TCP"],
    ["Cross-region internal proxy Network Load Balancer", "Proxy", "Internal", "Cross-region", "TCP without SSL offload"],
    ["Regional internal proxy Network Load Balancer", "Proxy", "Internal", "Regional", "TCP without SSL offload"],
    ["Regional external passthrough Network Load Balancer", "Passthrough", "External", "Regional", "TCP, UDP, ESP, GRE, ICMP, ICMPv6"],
    ["Internal passthrough Network Load Balancer", "Passthrough", "Internal", "Always regional", "TCP, UDP, ICMP, ICMPv6, SCTP, ESP, AH, GRE"]
  ]
};
