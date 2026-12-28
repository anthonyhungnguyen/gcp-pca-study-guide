import { REQUIREMENTS_CHEAT_SHEET } from "./labs/requirements.js";
import { STORAGE_CHEAT_SHEET } from "./labs/storage.js";
import { CLOUDNET_CHEAT_SHEET } from "./labs/cloudnet.js";
import { AI_CHEAT_SHEET } from "./labs/ai.js";
import { PROVISIONING_CHEAT_SHEET } from "./labs/provisioning.js";
import { MLOPS_CHEAT_SHEET } from "./labs/mlops.js";
import { GOVERNANCE_CHEAT_SHEET } from "./labs/governance.js";
import { OPERATIONS_CHEAT_SHEET } from "./labs/operations.js";

export const CHEAT_SHEETS = {
  requirements: REQUIREMENTS_CHEAT_SHEET,
  storage: STORAGE_CHEAT_SHEET,
  cloudnet: CLOUDNET_CHEAT_SHEET,
  ai: AI_CHEAT_SHEET,
  provisioning: PROVISIONING_CHEAT_SHEET,
  mlops: MLOPS_CHEAT_SHEET,
  governance: GOVERNANCE_CHEAT_SHEET,
  operations: OPERATIONS_CHEAT_SHEET,
  syllabus: {
    title: "Exam Blueprint & High-Yield Focus",
    leftHeader: "Exam Section",
    rightHeader: "Weight & Core Focus",
    rows: [
      ["Section 1: Designing & Planning Architecture", "~25% — Business & technical requirements, Well-Architected Framework, HA/DR & backup, network/storage/compute & AI design, migration planning (Migration Center), future improvements."],
      ["Section 2: Managing & Provisioning Infra", "~17.5% — Hybrid/multicloud networking, storage & compute configuration (Spot, serverless, VMware Engine), Agent Platform / Vertex AI ML workflows, prebuilt AI APIs & Model Garden."],
      ["Section 3: Designing for Security & Compliance", "~17.5% — IAM & hierarchy, separation of duties, VPC-SC, CMEK, IAP / Chrome Enterprise Premium / WIF, supply chain, Model Armor & Sensitive Data Protection, compliance & audit logs."],
      ["Section 4: Optimizing Technical & Business Processes", "~15% — SDLC, CI/CD, testing & validation, RCA, service catalog, DR; stakeholder & change management, skills readiness, CapEx/OpEx cost optimization."],
      ["Section 5: Managing Implementation", "~12.5% — Advising teams (deployment, Apigee, testing, migration tooling, Gemini Cloud Assist); programmatic access (Cloud Shell, Cloud Code, gcloud/bq, emulators, Terraform, client libraries)."],
      ["Section 6: Operations Excellence", "~12.5% — Well-Architected operational excellence, observability (monitoring, logging, profiling, alerting), release management, support, quality control, chaos/load/penetration testing."]
    ],
    traps: [
      "Case studies (Altostrat, Cymbal, EHR, KnightMotives) account for ~20–30% of questions—match every answer to their stated constraints.",
      "Always prefer managed/serverless services (Cloud Run, GKE Autopilot, Spanner, BigQuery) when the prompt asks to minimize operational overhead.",
      "Never pick a single-region or unencrypted workaround when compliance (HIPAA, PCI-DSS) or multi-region RTO/RPO is specified."
    ]
  },
  finops: {
    title: "Business Goals & FinOps",
    leftHeader: "Pricing / FinOps Mechanism",
    rightHeader: "When to Pick & Key Rule",
    rows: [
      ["Sustained Use Discounts (SUDs)", "Automatic, no commitment: up to 30% for N1/M1/M2 and up to 20% for N2/N2D/C2 running most of the month. Excludes E2 & Spot."],
      ["Compute Flexible CUDs (Spend-based)", "$/hr commitment (~28% 1-yr / ~46% 3-yr for most families; G2 21%/43%, request-based Cloud Run 17%). Automatically pools across billing account, regions, VM families, GKE & Cloud Run."],
      ["Resource-based CUDs", "Up to 55% off (70% for memory-optimized) locked to 1 region & family. Enable Discount Sharing to pool across projects."],
      ["G2 GPU VMs (NVIDIA L4)", "Eligible for both! Resource-based CUDs require mandatory attached reservations; Flexible CUDs cover G2 without reservations."],
      ["Spot VMs", "60%–91% off excess capacity with 30-sec preemption notice and no SLA. Best for Cloud Batch, transcoding, HPC, CI runners."],
      ["Build vs. Buy vs. Modify", "Buy = non-differentiating (Managed/SaaS); Modify = replatform/RAG/BYOL Sole-Tenant Nodes; Build = core competitive IP."]
    ],
    traps: [
      "Always rightsize with Active Assist / Recommender BEFORE buying any 1- or 3-year CUD.",
      "E2 VMs have lower baseline pricing and do NOT earn SUDs—but E2 IS eligible for Flexible & Resource-based CUDs.",
      "Cloud Billing Budgets only trigger email/Pub/Sub alerts; they never auto-stop spend unless wired to Cloud Run Functions."
    ]
  },
  migration: {
    title: "Migration Strategy & Cutover Planning",
    leftHeader: "Migration Phase / Choice",
    rightHeader: "Best Practice & Exam Rule",
    rows: [
      ["4-Phase Framework", "Assess (Migration Center TCO/deps) → Plan (Landing Zone, Org Policies, Shared VPC) → Deploy (Waves) → Optimize (FinOps & refactor)."],
      ["Lift-and-Shift (Rehost)", "Fastest DC exit via Migrate to Virtual Machines + DMS. Use when deadline < 6 months, then optimize post-migration."],
      ["Improve-and-Move (Replatform)", "Containerize to GKE Autopilot / Cloud Run or move DBs to Cloud SQL / AlloyDB with minimal code edits."],
      ["Refactor & Strangler Fig", "Rewrite only high-value differentiators; peel endpoints off monoliths incrementally behind Cloud Load Balancing or Apigee."],
      ["Cutover Patterns", "Phased Waves (lowest risk) • Parallel Run (shadow traffic, high dual-run cost) • Big Bang (only for small/offline batch windows)."],
      ["Data Transfer Threshold", "Online (Storage Transfer Service / Interconnect) if < 1 week; offline Transfer Appliance if online transfer takes > 1 week."]
    ],
    traps: [
      "Lower DNS TTLs (e.g., to 60s) at least 48 hours BEFORE cutover so traffic drains cleanly and rollback works quickly.",
      "Never recommend refactoring a legacy monolith during an urgent data-center lease expiration—Lift-and-Shift first, modernize second.",
      "Always define a tested rollback plan (e.g., keep legacy DB synced via reverse replication/DMS or retain warm standby until validation passes)."
    ]
  },
  resilience: {
    title: "HA, DR & Latency Engineering",
    leftHeader: "Concept / Pattern",
    rightHeader: "Definition, Specs & Exam Trigger",
    rows: [
      ["RTO vs. RPO", "RTO = max tolerable downtime after outage; RPO = max tolerable data loss (time since last sync/backup)."],
      ["Cold vs. Warm vs. Hot vs. Active-Active", "Cold (hours RTO, lowest cost) → Warm/Pilot Light (mins RTO) → Hot Active-Passive (secs–mins) → Active-Active (~0 RTO/RPO, highest cost)."],
      ["Zonal vs. Regional vs. Multi-Region", "Zonal = single zone; Regional HA (MIG + Cloud SQL HA) survives a zone loss; Multi-Region survives a full region loss."],
      ["Global Latency Stack", "Global External App LB (Anycast VIP) + Premium Network Tier (Google backbone) + Cloud CDN + Memorystore cache."],
      ["Elasticity Controls", "MIG Predictive Autoscaling (learns daily/weekly ramps) + Cloud Run min-instances (kills cold starts) & max-instances (protects downstream DBs)."]
    ],
    traps: [
      "Regional HA (e.g., Cloud SQL HA across 2 zones in 1 region) does NOT protect against a full region outage—multi-region DR requires cross-region replicas or Cloud Spanner multi-region.",
      "Synchronous cross-region writes ensure RPO = 0 but add cross-region round-trip latency; async replicas keep writes fast at the cost of non-zero RPO.",
      "On Cloud Run, scale-to-zero causes cold-start spikes—set min-instances >= 1 for latency-sensitive APIs and max-instances to protect connection-limited databases."
    ]
  },
  compute: {
    title: "Compute Selection (Section 1.3)",
    leftHeader: "Workload Cue / Constraint",
    rightHeader: "Winning GCP Compute & Why",
    rows: [
      ["Legacy OS / kernel / COTS VM license", "Compute Engine (MIGs): only VM tier gives full guest OS, kernel tuning, and Sole-Tenant node licensing."],
      ["Kubernetes APIs without node ops", "GKE Autopilot: Google manages node pools, OS patches, and bin-packing; billed strictly per requested Pod vCPU/RAM."],
      ["K8s + privileged DaemonSets / GPU tuning", "GKE Standard: full node-pool control supports host root access, custom sysctls, custom CNI, and GPU sharing."],
      ["Stateless HTTP / gRPC containers", "Cloud Run Services: scales 0 to N in seconds with request concurrency, TLS, and optional min-instances >= 1."],
      ["Lightweight event hooks (no Dockerfile)", "Cloud Run Functions (2nd gen): Eventarc/Pub/Sub/GCS trigger glue backed by Cloud Run (HTTP <= 60m, Event <= 9m)."],
      ["HPC / GPU arrays / >24h offline jobs", "Cloud Batch: queues parallel task arrays on GCE/Spot VMs with preemption retries and $0 idle cost between runs."]
    ],
    traps: [
      "Choosing GKE Standard just to run stateless REST containers—Cloud Run delivers sub-second elasticity with zero cluster upgrades.",
      "Picking Cloud Run Jobs for multi-day MPI/HPC or massive Spot VM array jobs—Cloud Batch handles job queuing, Spot retries, and multi-VM scheduling natively.",
      "Using GKE Autopilot when the prompt requires privileged node-level security agents, custom sysctls, or host-root DaemonSets—that forces GKE Standard."
    ]
  },
  networking: {
    title: "Hybrid Networking & Connectivity",
    leftHeader: "Connectivity / Pattern",
    rightHeader: "Specs, Scope & Exam Trigger",
    rows: [
      ["Dedicated Interconnect", "10 or 100 Gbps physical fiber at Google colo. Use 4 links across 2 edge availability domains in 2 metros for 99.99% SLA."],
      ["Partner Interconnect", "50 Mbps – 50 Gbps private L2/L3 via carrier partner when on-premises cannot reach a Google colocation facility."],
      ["HA Cloud VPN", "IPsec encrypted over internet; 99.99% SLA with 2 interfaces + Cloud Router BGP (~3 Gbps/tunnel). Fast setup or Interconnect backup."],
      ["Shared VPC", "Single GCP Organization: Security owns Host VPC subnets/firewalls; app teams deploy into Service Projects."],
      ["VPC Peering vs. NCC", "VPC Peering is strictly non-transitive (~25 peer limit). Use Network Connectivity Center (NCC) for transitive enterprise hubs."],
      ["PSC / PGA / Cloud NAT", "Private Google Access & PSC let private VMs hit Google/SaaS APIs privately; Cloud NAT provides outbound-only internet SNAT."]
    ],
    traps: [
      "VPC Network Peering is non-transitive (A↔B and B↔C does NOT connect A↔C).",
      "Interconnect is private L2/L3, not encrypted by default—add MACsec or HA VPN over Interconnect if encryption in transit is mandated.",
      "Switch VPC Dynamic Routing Mode from Regional (default) to Global so one Interconnect reaches subnets in all GCP regions."
    ]
  },
  security: {
    title: "Security Perimeters, KMS & Compliance",
    leftHeader: "Threat / Requirement",
    rightHeader: "Exact GCP Security Control",
    rows: [
      ["Block API data exfiltration", "VPC Service Controls (VPC-SC) perimeter around GCS, BigQuery & Vertex AI stops leaked IAM keys from copying data externally."],
      ["Web DDoS, SQLi/XSS, Geo-blocking", "Cloud Armor attached to Global/Regional External Application Load Balancer (L7 OWASP WAF + rate limiting)."],
      ["Zero-trust Admin SSH/RDP", "Identity-Aware Proxy (IAP) authenticates identity & device context without public VM IPs or bastion VPNs."],
      ["Keyless CI/CD & Workload Auth", "Workload Identity Federation (OIDC) for GitHub/AWS/Azure + GKE Workload Identity—never export static JSON SA keys."],
      ["Key Custody (KMS)", "Default (Google), CMEK (Cloud KMS/HSM), Cloud EKM (external HSM outside GCP), CSEK (key per API call, zero persistence)."],
      ["Supply Chain & GenAI Safety", "Binary Authorization + Artifact Analysis attestations; Cloud DLP (PII redaction) + Model Armor (prompt injection guardrails)."]
    ],
    traps: [
      "L3/L4 VPC Firewalls only inspect VM network packets—they cannot stop gsutil/bq API exfiltration (VPC-SC) or SQLi payloads (Cloud Armor).",
      "Data Access Audit Logs are OFF by default (except BigQuery)—enable them explicitly for HIPAA/PCI buckets and databases.",
      "Organization Policies (e.g., disable SA key creation or external VM IPs) cannot be overridden by Project Owners."
    ]
  },
  delivery: {
    title: "CI/CD, Migrations & Implementation",
    leftHeader: "Scenario / Source",
    rightHeader: "Recommended GCP Tool & Pattern",
    rows: [
      ["CI/CD & Progressive Rollout", "Cloud Build (serverless CI) + Cloud Deploy (managed Canary/Rolling promotions to GKE & Cloud Run with approval gates)."],
      ["VM Lift-and-Shift", "Migrate to Virtual Machines — background continuous disk replication with minimal cutover downtime to Compute Engine."],
      ["Database Migration", "Database Migration Service (DMS) for near-zero downtime migrations into Cloud SQL or AlloyDB (including Oracle → PG)."],
      ["Live CDC to Analytics", "Datastream — serverless change-data-capture streaming Oracle/MySQL/PG/SQL Server changes live into BigQuery or GCS."],
      ["Object / NAS Bulk Transfer", "Storage Transfer Service (online S3/Azure/NAS sync); Transfer Appliance (offline physical hardware when online takes >1 week)."],
      ["API Management & AI Ops", "Apigee (monetization, dev portal, multi-cloud) vs. API Gateway (lightweight serverless JWT); Gemini Cloud Assist for ops/IaC."]
    ],
    traps: [
      "Use the '>1 week over the wire' rule: slow WAN + huge datasets → Transfer Appliance instead of online transfer.",
      "During Canary or Rolling updates, v1 and v2 run concurrently—always make database schema changes backward-compatible.",
      "For Black Friday or major cutovers, request quota increases early and engage Technical Account Managers / Event Management."
    ]
  },
  sre: {
    title: "SRE, SLOs & Cloud Operations",
    leftHeader: "SLO / Observability Concept",
    rightHeader: "Exact Numbers & GCP Mapping",
    rows: [
      ["SLI / SLO / SLA / Error Budget", "SLI = measured ratio; SLO = internal target; SLA = external contract (looser than SLO); Error Budget = 100% − SLO."],
      ["30-Day Error Budget Math", "99% = 432 min • 99.5% = 216 min • 99.9% = 43.2 min • 99.95% = 21.6 min • 99.99% = 4.32 min • 99.999% = 26 sec."],
      ["Cloud Monitoring", "Dashboards, uptime checks, MQL/PromQL, and multi-window SLO error-budget burn-rate alerts."],
      ["Cloud Logging", "Log Router Sinks (archive to GCS/BigQuery/PubSub) + exclusion filters on the _Default sink to drop noisy debug logs."],
      ["Cloud Trace vs. Cloud Profiler", "Cloud Trace isolates slow microservice hops (p99 latency); Cloud Profiler finds hot CPU/heap code inside a process (<0.5% overhead)."],
      ["Error Reporting", "Automatically groups unhandled exceptions and stack traces across GKE, Cloud Run, and App Engine."]
    ],
    traps: [
      "When 100% of the error budget is burned, freeze non-critical feature launches and prioritize reliability fixes—never lower the SLO to silence alerts.",
      "Page on-call engineers on symptom/burn-rate alerts (user impact), not transient single-instance CPU spikes.",
      "Keep external SLAs strictly looser than internal SLOs so teams catch degradation before paying customer SLA credits."
    ]
  },
  wizards: {
    title: "Rapid Service Selection Triggers",
    leftHeader: "Exam Prompt Trigger",
    rightHeader: "Winning GCP Service",
    rows: [
      ["Global ACID SQL + multi-region writes + 99.999% SLA", "Cloud Spanner (never Cloud SQL—replicas are async read-only)"],
      ["Enterprise PostgreSQL modernization / HTAP / Oracle migration", "AlloyDB for PostgreSQL (4x OLTP, 100x analytics)"],
      ["IoT / vehicle telemetry (>10k QPS, sub-10ms time-series)", "Cloud Bigtable (pair with Pub/Sub → Dataflow → BigQuery)"],
      ["Mobile/web JSON docs, live listeners, offline sync", "Firestore (Native mode); Memorystore (Redis/Valkey) for sub-ms cache"],
      ["Petabyte SQL analytics, BI, serverless data warehouse", "BigQuery; Cloud Storage (Autoclass/Nearline/Coldline/Archive) for objects"],
      ["Stateless HTTP containers, scale-to-zero, minimal ops", "Cloud Run; Cloud Run Functions for lightweight Pub/Sub/GCS event triggers"],
      ["Production Kubernetes with minimal node ops vs. custom GPUs", "GKE Autopilot (Google manages nodes) vs. GKE Standard (custom pools/DaemonSets)"],
      ["Fault-tolerant batch transcoding / HPC / legacy BYOL", "Cloud Batch (+ Spot VMs) vs. Compute Engine (+ Sole-Tenant Nodes for BYOL)"]
    ],
    traps: [
      "Never pick Cloud SQL for global multi-region writes or millions of IoT time-series writes/sec.",
      "Never pick GKE Standard when Cloud Run or GKE Autopilot satisfies the container requirements with far less operational toil.",
      "Always distinguish Partner Interconnect (no Google colo presence) from Dedicated Interconnect (physical cross-connect at Google colo)."
    ]
  },
  cases: {
    title: "All 4 Official Case Studies at a Glance",
    leftHeader: "Case Study & Core Focus",
    rightHeader: "Requirements, Study Stack & #1 Trap",
    rows: [
      ["Altostrat Media (Media · Gen AI)", "Needs: gen-AI summaries, metadata, chat & harmful-content detection; hybrid Kubernetes; storage cost; explainable AI. Study stack: Gemini/Vertex AI + Model Armor + GKE fleets + Cloud Storage Autoclass. Trap: extend the existing GKE/GCS/BigQuery estate."],
      ["Cymbal Retail (Online Retail · Gen AI)", "Needs: gen-AI catalog attributes & images, conversational product discovery, human review, lower call-center & data-center costs. Study stack: Gemini (text and image models) + AI Commerce Search (formerly Vertex AI Search for commerce) + Contact Center AI + DMS. Trap: online-only (no stores); never auto-publish AI content."],
      ["EHR Healthcare (Healthcare SaaS · Hybrid)", "Needs: 99.9% availability, fast insurer onboarding, multiple container environments, secure hybrid link, consistent logging/alerting, Active Directory users. Study stack: Interconnect + GKE fleets + DMS/Cloud SQL + Apigee + Cloud Logging/Monitoring. Trap: legacy insurer integrations stay on-premises."],
      ["KnightMotives Automotive (Automotive · AI & Hybrid)", "Needs: AI experience across all models, reliable build-to-order & dealer tools, data monetization, EU data protection, security after breaches, hybrid modernization. Study stack: Interconnect/NCC + BigQuery + Vertex AI / AI Hypercomputer + Security Command Center + EU residency controls. Trap: not just telemetry; de-identify data before monetizing."]
    ],
    traps: [
      "Use the exam split-screen to double-check explicit numbers (RTO/RPO, latency, budget, compliance frameworks) before eliminating options.",
      "EHR Healthcare & KnightMotives both stress hybrid links to on-premises sites; KnightMotives adds EU data protection and breach-driven security.",
      "Altostrat Media & Cymbal Retail are generative-AI cases: expect Gemini/Vertex AI, Model Armor, human review and responsible-AI (explainability, harmful content) answers."
    ]
  },
  practice: {
    title: "Exam-Day Elimination Red Flags",
    leftHeader: "Wrong-Answer Red Flag",
    rightHeader: "Why You Can Cross It Out",
    rows: [
      ["\"Cloud SQL for global multi-region active-active writes\"", "Cloud SQL writes only in one primary region; global ACID writes = Cloud Spanner."],
      ["\"VPC Firewall rule stops gsutil/bq copy to external project\"", "VPC Firewalls only filter VM L3/L4 packets; API exfiltration requires VPC Service Controls."],
      ["\"Cloud Billing Budget automatically shuts down resources\"", "Budgets only send alerts/Pub/Sub messages; you must wire Pub/Sub → Cloud Run Functions to stop spend."],
      ["\"Run E2 instances to maximize Sustained Use Discounts\"", "E2 instances do NOT receive SUDs (only N1/N2/N2D/C2/M1/M2 do); E2 uses Flexible/Resource CUDs."],
      ["\"Peer Hub-VPC to App-VPC & DB-VPC for App→DB routing\"", "VPC Peering is non-transitive; use direct peering, Shared VPC, or Network Connectivity Center."],
      ["\"Buy 3-yr Resource CUDs before inspecting utilization\"", "Always rightsize with Active Assist first, and never buy CUDs for Spot/fault-tolerant batch or variable dev."]
    ],
    traps: [
      "Watch for 'minimize operational overhead'—it almost always points to managed/serverless (Cloud Run, GKE Autopilot, DMS, BigQuery) over VMs.",
      "Check whether the prompt asks for encryption in transit over Interconnect (MACsec / HA VPN over Interconnect) vs. private routing alone.",
      "Read the last sentence of every question twice: 'MOST cost-effective', 'FASTEST', and 'LEAST operational effort' pick different answers."
    ]
  },
  flashcards: {
    title: "Top 6 Contrast Anchors",
    leftHeader: "Contrast Pair",
    rightHeader: "1-Line Differentiator",
    rows: [
      ["Spanner vs. AlloyDB vs. Cloud SQL", "Spanner = global writes (99.999%); AlloyDB = high-speed regional PG + analytics; Cloud SQL = standard regional OLTP."],
      ["Bigtable vs. BigQuery", "Bigtable = sub-10ms NoSQL telemetry writes; BigQuery = petabyte columnar SQL analytics."],
      ["Flexible CUD vs. Resource CUD", "Flexible = $/hr across families/regions (and G2 without reservations); Resource = 1 region/family max discount (+ Discount Sharing)."],
      ["VPC-SC vs. Cloud Armor vs. IAP", "VPC-SC = API data perimeter; Cloud Armor = edge WAF/DDoS; IAP = zero-trust SSH/apps without VPN."],
      ["DMS vs. Datastream", "DMS = migrate OLTP DBs to Cloud SQL/AlloyDB; Datastream = live CDC streaming into BigQuery/GCS."],
      ["Dedicated vs. Partner Interconnect", "Dedicated = fiber directly at Google colo (>=10G); Partner = via carrier when no Google colo presence exists."]
    ],
    traps: [
      "Never memorize a service in isolation—always anchor it against the closest distractor it beats.",
      "Use Recall Mode (Blur) on this sheet or drill the Needs Review queue until every pair takes under 3 seconds."
    ]
  }
};
