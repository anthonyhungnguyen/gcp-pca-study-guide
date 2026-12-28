// Sections 4.2 & 6.4–6.6: Business processes, Customer Care support, quality gates, load/chaos/pen testing.
// Plain text only: avoid < or > characters in data strings.

export const OPERATIONS_GOALS = [
  "Guide business processes: stakeholder KPIs, change management, skills readiness and CapEx-to-OpEx",
  "Plan capacity, quotas and Customer Care support tiers (TAM, Event Management) before major launches",
  "Pick the right production validation: CI/CD quality gates, load tests, chaos engineering and pen tests"
];

export const OPERATIONS_QUESTIONS = [
  {
    section: "section-4",
    domain: "Section 4.2 • Business Processes",
    prompt: "A legacy manufacturer is shifting from on-premises CapEx hardware cycles to Google Cloud OpEx, but engineering teams lack Kubernetes expertise and finance fears runaway cloud bills. What business-process plan best drives adoption without stalling delivery?",
    options: [
      "Standardize on self-managed Kubernetes, and hire contractors to run the platform for each team",
      "Set up a Cloud Center of Excellence, favor managed services, and add FinOps budgets",
      "Move every workload at once, and train the teams after the data center has closed",
      "Let each team choose its own tools, and review the total cloud bill once a year"
    ],
    answer: 1,
    rationale: "Effective cloud change management pairs a Cloud Center of Excellence (shared guardrails and reusable templates) with skills-gap training, managed services that reduce operational toil, and FinOps visibility (labels + billing budgets) to manage the CapEx-to-OpEx transition."
  },
  {
    section: "section-6",
    domain: "Section 6.4 • Launch & Customer Care",
    prompt: "A retailer expects 20x normal checkout traffic during a 48-hour flash sale. You need 15-minute P1 incident response, a dedicated Technical Account Manager (TAM) reviewing architecture readiness, and coordinated Google engineering coverage during the event. Which steps are required?",
    options: [
      "Enhanced Support, and quota requests filed as soon as errors start to appear",
      "Premium Support with event management, plus early quota requests and load tests",
      "Standard Support, plus a larger committed use discount to reserve the capacity",
      "Premium Support, plus autoscaling with no maximum so quotas are not needed"
    ],
    answer: 1,
    rationale: "Only Premium Support provides a 15-minute P1 SLA, a dedicated Technical Account Manager, and Event Management Service for peak events like flash sales or Black Friday. Always load-test and request quota increases weeks ahead—never during an active traffic spike."
  },
  {
    section: "section-6",
    domain: "Section 6.5 & 6.6 • Quality & Production Testing",
    prompt: "Before launching a banking API on GKE, your security team wants to run an automated penetration test against your own Cloud Load Balancer and backend services, while SRE wants to verify the system survives a simulated zone outage. What is Google Cloud's rule on penetration testing, and how should SRE validate resilience?",
    options: [
      "File a request with Google 30 days ahead; SRE should wait for a real zone outage and then write a postmortem",
      "No approval is needed within the Acceptable Use Policy; SRE should run a controlled zone-failure test",
      "Penetration tests are not allowed on managed services; SRE should review the architecture diagram instead",
      "No approval is needed within the Acceptable Use Policy; SRE should rely on the GKE regional SLA"
    ],
    answer: 1,
    rationale: "Google Cloud does not require advance notification to penetration-test your own resources, as long as you test only your own projects and obey the Acceptable Use Policy (no DoS against shared Google infra). SRE validates resilience proactively using Chaos Engineering (controlled fault injection with a defined steady-state hypothesis and blast-radius abort limit)."
  }
];

export const OPERATIONS_CHEAT_SHEET = {
  title: "Business Processes, Quality Gates & Production Readiness",
  leftHeader: "Area / Activity",
  rightHeader: "Best Practice & Exam Trigger",
  rows: [
    ["Change & Skills Management", "Build a Cloud Center of Excellence (CCoE), assess team skills, run time-boxed PoCs, and adopt managed services to shrink skill gaps."],
    ["CapEx → OpEx & Stakeholders", "Translate tech choices into business KPIs/ROI; pair cloud shift with labels, budgets and FinOps showback/chargeback."],
    ["Customer Care Tiers", "Basic (billing only) → Standard (4h P2) → Enhanced (1h P1, 24/7) → Premium (15m P1, dedicated TAM, Event Management Service)."],
    ["Launch Capacity Planning", "Request API/vCPU/IP quota increases early, run production-scale load tests, tune autoscaling and configure load shedding."],
    ["CI/CD Quality Gates", "Enforce unit/integration/contract tests, SAST/DAST/container vulnerability scans, Terraform policy checks and SLO compliance gates."],
    ["Load, Chaos & Pen Testing", "Load test (baseline/stress/soak); Chaos engineering (fault injection with abort thresholds); Pen test your own projects freely under AUP."]
  ],
  traps: [
    "You do NOT need prior permission from Google Cloud to penetration-test your own GCP projects—just obey the Acceptable Use Policy and avoid impacting shared infrastructure.",
    "Enhanced Support gives 1-hour P1 response, but only Premium Support includes a Technical Account Manager (TAM) and Event Management Service for peak events.",
    "Never wait until launch day to request GCP quota increases or run load tests; quota approvals and autoscaling warm-ups require lead time."
  ]
};

export const OPERATIONS_SUPPORT_TIERS_TABLE = {
  id: "operations-support-tiers-table",
  title: "Google Cloud Customer Care Tiers (Section 6.4)",
  caption: "Comparing response times and architectural support across Google Cloud support tiers",
  headers: ["Tier", "Initial Response SLA", "Key Capabilities", "When Exam Selects It"],
  rows: [
    ["Basic", "Billing & account cases only", "Documentation, community, Cloud Support API billing", "Non-production or self-supported sandboxes"],
    ["Standard", "P2 within 4 hours (business hours)", "Unlimited technical cases during local business hours", "Dev/test or low-criticality business apps"],
    ["Enhanced", "P1 within 1 hour (24/7)", "24/7 P1/P2 coverage, third-party tech support, Active Assist guidance", "Production workloads needing 24/7 rapid P1 response"],
    ["Premium", "P1 within 15 minutes (24/7)", "Dedicated TAM, Event Management Service, Operational Health Reviews", "Mission-critical enterprise launches (e.g., Black Friday, global migrations)"]
  ]
};

export const OPERATIONS_TESTING_TABLE = {
  id: "operations-testing-table",
  title: "Quality Gates & Production Reliability Testing (Sections 6.5 & 6.6)",
  caption: "Matching testing methods to quality, scale, resilience and security goals",
  headers: ["Test Type", "What it validates", "Key Exam Rule"],
  rows: [
    ["CI/CD Quality Gates", "Code correctness, vulnerabilities, Terraform compliance", "Block merges/deploys on failed tests, high CVEs or policy violations"],
    ["Load / Stress / Soak Testing", "Throughput, tail latency, autoscaling lag, connection pools", "Simulate realistic peak traffic before launch; verify downstream DB limits"],
    ["Chaos Engineering / GameDays", "Failover automation, alerting accuracy, human runbooks", "State steady-state hypothesis, limit blast radius, keep instant abort switch"],
    ["Penetration Testing", "Exploitable app, IAM, or network misconfigurations", "Allowed on your own GCP resources without prior notice under Google AUP"]
  ]
};
