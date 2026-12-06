export const PRACTICE_QUESTIONS = [
  {
    domain: "Section 1 • Databases (Cymbal Retail)",
    prompt: "Cymbal Retail needs a globally distributed transactional database for real-time omnichannel inventory across North America, Europe, and Asia with strict external consistency, SQL semantics, and 99.999% availability. Which database should you recommend?",
    options: [
      "Cloud SQL for PostgreSQL with cross-region read replicas",
      "Cloud Spanner with a multi-region configuration",
      "Cloud Bigtable with multi-cluster replication",
      "Firestore in Datastore mode"
    ],
    answer: 1,
    rationale: "Cloud Spanner provides global ACID transactions with external consistency, standard SQL, horizontal scalability, and a 99.999% multi-region SLA. Cloud SQL is single-region for writes, Bigtable lacks multi-row SQL ACID, and Firestore is document NoSQL."
  },
  {
    domain: "Section 2 • Hybrid Networking (EHR Healthcare)",
    prompt: "EHR Healthcare is migrating latency-sensitive workloads from an on-premises colocation facility to Google Cloud. They require a dedicated 10 Gbps private connection with a 99.99% SLA and cannot send PHI traffic over the public internet. What should you provision?",
    options: [
      "Single Cloud VPN tunnel with Cloud Router",
      "HA Cloud VPN over the public internet with IPSec",
      "Dedicated Interconnect with 4 connections across 2 edge availability domains in 2 metro areas",
      "Private Google Access with Cloud NAT"
    ],
    answer: 2,
    rationale: "Dedicated Interconnect provides 10/100 Gbps private connectivity at Google colocation facilities. Achieving the 99.99% SLA requires 4 connections across 2 edge availability domains in 2 distinct metro areas."
  },
  {
    domain: "Section 3 • Perimeter & AI Security",
    prompt: "A financial services team stores sensitive PII in Cloud Storage and BigQuery and exposes a Vertex AI Gemini RAG application. You need to prevent compromised credentials from exfiltrating data to external GCP projects AND protect the LLM endpoint against prompt injection. Which combination should you deploy?",
    options: [
      "VPC Service Controls + Model Armor + Sensitive Data Protection (Cloud DLP)",
      "Cloud Armor + Cloud NAT + Identity-Aware Proxy",
      "VPC Flow Logs + Organization Policy restricting external IPs",
      "Firewall rules blocking egress 0.0.0.0/0 + Secret Manager"
    ],
    answer: 0,
    rationale: "VPC Service Controls builds a service-level perimeter preventing data exfiltration from Cloud Storage/BigQuery to unauthorized projects, Cloud DLP redacts/tokenizes PII, and Model Armor protects Gemini endpoints from prompt injection and unsafe responses."
  },
  {
    domain: "Section 1 • Telemetry Pipeline (KnightMotives Automotive)",
    prompt: "KnightMotives ingests millions of vehicle sensor events per second globally, requiring sub-10ms time-series lookups for live fleet diagnostics alongside petabyte-scale SQL analytics for R&D. Which pipeline fits best?",
    options: [
      "Pub/Sub → Cloud Run → Cloud SQL",
      "Pub/Sub → Dataflow → Cloud Bigtable (live telemetry) and BigQuery (R&D analytics)",
      "Transfer Appliance → Cloud Storage → Memorystore",
      "Cloud Endpoints → Firestore → Cloud Spanner"
    ],
    answer: 1,
    rationale: "Pub/Sub buffers massive streaming ingestion, Dataflow performs streaming transformations/fan-out, Bigtable handles high-throughput sub-10ms time-series lookups, and BigQuery serves petabyte-scale SQL analytics."
  },
  {
    domain: "Section 3 • Identity & Keyless Auth",
    prompt: "Your CI/CD pipelines run in GitHub Actions and must deploy Terraform infrastructure to Google Cloud without storing long-lived JSON service account keys. What is the recommended approach?",
    options: [
      "Store a service account JSON key inside Secret Manager and fetch it publicly",
      "Create a single Owner service account and share its key via environment variables",
      "Configure Workload Identity Federation (OIDC) to impersonate a least-privilege service account",
      "Use Customer-Supplied Encryption Keys (CSEK) on the Cloud Build bucket"
    ],
    answer: 2,
    rationale: "Workload Identity Federation exchanges external OIDC tokens (e.g., from GitHub Actions) for short-lived Google Cloud credentials via service account impersonation, eliminating static JSON keys."
  },
  {
    domain: "Section 1 • Compute & Media (Altostrat Media)",
    prompt: "Altostrat Media processes unpredictable bursts of non-urgent 4K video transcoding jobs that can safely be checkpointed and restarted, and wants to minimize compute spend and cluster management overhead. Which architecture is most cost-effective?",
    options: [
      "Cloud Batch using Spot VMs with checkpointing to Cloud Storage",
      "Always-on Compute Engine n2-standard-32 instances without preemptible pricing",
      "GKE Standard with static dedicated GPU node pools running 24/7",
      "Cloud Run Functions with a 15-minute execution limit"
    ],
    answer: 0,
    rationale: "Cloud Batch natively provisions and tears down compute per job and supports Spot VMs (up to ~60–91% savings) for fault-tolerant batch workloads like media transcoding."
  },
  {
    domain: "Section 4 & 5 • Deployment & Implementation",
    prompt: "During a major API rollout on GKE, you want automated progressive delivery (10% → 50% → 100% canary traffic shift) with built-in approval gates and minimal custom scripting. Which Google Cloud service should you use?",
    options: [
      "Compute Engine Startup Scripts",
      "Cloud Deploy with Skaffold canary delivery pipeline",
      "Storage Transfer Service",
      "Migrate to Virtual Machines"
    ],
    answer: 1,
    rationale: "Cloud Deploy provides managed continuous delivery to GKE and Cloud Run with built-in promotion, approval gates, and canary/progressive rollout strategies."
  },
  {
    domain: "Section 6 • Operations Excellence & SRE",
    prompt: "An e-commerce service has an availability SLO of 99.9% over a rolling 28-day window. After a bad release consumes 100% of the monthly error budget in the first week, what should the SRE and product teams do according to SRE best practices?",
    options: [
      "Lower the SLO immediately to 95% so the alert clears",
      "Delete Cloud Monitoring alert policies until next month",
      "Freeze non-critical feature releases and prioritize reliability fixes until the error budget recovers",
      "Move the workload from GKE Autopilot to bare-metal VMs"
    ],
    answer: 2,
    rationale: "Error budgets align velocity and reliability: when the error budget is exhausted, feature launches pause (except urgent reliability/security fixes) while engineering invests in stability."
  }
];

export const FINOPS_QUESTIONS = [
  {
    domain: "FinOps Check 1",
    prompt: "Multiple teams run steady 24/7 N2 workloads across 12 GCP projects under one Cloud Billing account. Finance wants maximum Compute Engine savings, but engineers report several VMs are running at <15% CPU utilization. What should you do first?",
    options: [
      "Purchase 3-year Resource-based CUDs immediately for current vCPU counts in each project",
      "Apply Active Assist rightsizing recommendations first, then buy Resource-based CUDs with Discount Sharing enabled on the billing account",
      "Migrate all VMs to E2 instances so they earn higher Sustained Use Discounts",
      "Convert all production stateful databases to Spot VMs"
    ],
    answer: 1,
    rationale: "Always rightsize before committing so you don't pay for idle capacity for 1–3 years. Enabling Discount Sharing lets Resource-based CUDs pool across all 12 projects. (Note: E2 is ineligible for SUDs, and Spot VMs have no SLA.)"
  },
  {
    domain: "FinOps Check 2",
    prompt: "A director asks for automated department chargeback reports AND wants non-production sandboxes to automatically stop spending if monthly costs exceed $5,000. Which GCP setup satisfies both requirements?",
    options: [
      "Create a Cloud Billing Budget at $5,000, which automatically shuts down projects when reached, and check the FinOps Hub",
      "Enforce department labels + Cloud Billing export to BigQuery for chargeback, and wire a Budget alert's Pub/Sub topic to a Cloud Run Function that disables billing or stops sandboxes",
      "Purchase a 1-year Flexible CUD capped at $5,000/month",
      "Move sandboxes to Dedicated Interconnect to eliminate compute fees"
    ],
    answer: 1,
    rationale: "Cloud Billing Budgets only send alerts/Pub/Sub messages—they do not automatically cap spend. Wiring the Pub/Sub notification to Cloud Run / Functions enforces the cap, while BigQuery billing export + labels powers chargeback."
  },
  {
    domain: "FinOps Check 3",
    prompt: "Your organization has a steady $40,000/month Compute Engine footprint, but over the next 3 years teams plan to modernize from N2 VMs to C3/N4 and shift workloads from us-central1 to europe-west1. Which commitment option maximizes savings without blocking modernization?",
    options: [
      "3-year Compute Flexible CUDs (~46% off across VM families and regions)",
      "3-year Resource-based CUDs locked to N2 in us-central1",
      "Rely solely on Sustained Use Discounts (SUDs)",
      "Pre-pay for Cloud Storage Archive class"
    ],
    answer: 0,
    rationale: "Compute Flexible CUDs are spend-based ($/hr) commitments (~46% off for 3 years) that automatically apply across supported VM families (N2, C3, N4, E2, etc.), projects, and regions—ideal when architecture/regions will evolve."
  }
];
