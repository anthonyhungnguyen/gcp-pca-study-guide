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

export const NETWORKING_QUESTIONS = [
  {
    domain: "Networking Check 1",
    prompt: "Three teams have independent VPCs: Hub-VPC, App-VPC, and DB-VPC. You peer Hub-VPC to App-VPC and Hub-VPC to DB-VPC. Why can't VMs in App-VPC reach DB-VPC, and how should you fix it cleanly?",
    options: [
      "Enable BGP dynamic routing on Cloud Router between the peered VPCs",
      "VPC Network Peering is non-transitive; either peer App-VPC directly to DB-VPC, consolidate into Shared VPC, or use Network Connectivity Center (NCC)",
      "Attach Cloud NAT to Hub-VPC to forward internal RFC 1918 packets",
      "Add a 0.0.0.0/0 firewall rule on Hub-VPC"
    ],
    answer: 1,
    rationale: "VPC Network Peering is strictly non-transitive. For multi-spoke enterprise topologies, use Shared VPC (single Org), direct mesh peering (for small counts), or NCC hub-and-spoke."
  },
  {
    domain: "Networking Check 2",
    prompt: "Your on-premises data center has no presence in a Google colocation facility, yet compliance requires private 2 Gbps connectivity to Google Cloud without traversing the public internet. Which option fits?",
    options: [
      "Dedicated Interconnect",
      "HA Cloud VPN over the internet",
      "Partner Interconnect via a supported service provider",
      "Identity-Aware Proxy (IAP)"
    ],
    answer: 2,
    rationale: "Partner Interconnect provides private L2/L3 links (50 Mbps–50 Gbps) through carrier partners when your facility cannot cross-connect directly at a Google colo."
  },
  {
    domain: "Networking Check 3",
    prompt: "Private GKE worker nodes have no external IP addresses, yet they need to pull images from Artifact Registry and write to Cloud Storage without traversing the public internet. What should you enable?",
    options: [
      "Private Google Access on the subnet (plus Private Service Connect if routing to a custom VIP)",
      "Assign ephemeral public IPs to every GKE node",
      "Cloud Armor security policy",
      "Cloud Load Balancing"
    ],
    answer: 0,
    rationale: "Private Google Access allows VMs and GKE nodes with only internal RFC 1918 IPs to reach Google APIs and services privately over Google's internal network."
  }
];

export const SECURITY_QUESTIONS = [
  {
    domain: "Security Check 1",
    prompt: "A data scientist's IAM credentials are leaked. Even though they have Storage Object Admin on a sensitive project, you must block them from copying data to an attacker's external GCP project via gsutil/bq. What prevents this?",
    options: [
      "VPC Firewall egress rule blocking 0.0.0.0/0",
      "VPC Service Controls (VPC-SC) perimeter around the sensitive project and APIs",
      "Cloud Armor WAF policy",
      "Enabling Cloud Logging Data Access logs"
    ],
    answer: 1,
    rationale: "VPC Firewall rules only inspect VM-to-VM packet traffic, not Google Cloud API calls. VPC Service Controls enforces an API-layer perimeter preventing unauthorized cross-project exfiltration."
  },
  {
    domain: "Security Check 2",
    prompt: "Regulators require that encryption keys for Cloud Storage and BigQuery are stored in your existing external HSM outside Google Cloud and can be revoked instantly from on-premises. Which KMS option do you pick?",
    options: [
      "Google-managed encryption keys",
      "Standard software CMEK in Cloud KMS",
      "Cloud External Key Manager (Cloud EKM)",
      "IAM Conditions with time-based expiry"
    ],
    answer: 2,
    rationale: "Cloud EKM integrates with supported external key management partners so keys remain outside Google Cloud under your direct custody and revocation control."
  },
  {
    domain: "Security Check 3",
    prompt: "How do you prevent unverified or vulnerable container images from ever being deployed to your production GKE cluster?",
    options: [
      "Use Binary Authorization requiring cryptographic attestations from Cloud Build + Artifact Analysis vulnerability gates",
      "Rely on Cloud NAT for outbound traffic",
      "Store images in a public Cloud Storage bucket",
      "Use Sustained Use Discounts on GKE node pools"
    ],
    answer: 0,
    rationale: "Binary Authorization enforces deploy-time policy checks on GKE/Cloud Run, ensuring only signed, attested images passing vulnerability scans can run."
  }
];

export const DELIVERY_QUESTIONS = [
  {
    domain: "Delivery Check 1",
    prompt: "You are moving 600 TB of genomic archives from an on-premises NAS to Cloud Storage. Your office WAN link is 100 Mbps and cannot be saturated for months. What is the fastest, safest approach?",
    options: [
      "Run gsutil -m cp over the 100 Mbps link",
      "Order a Transfer Appliance, load & encrypt offline, and ship it to Google for ingestion",
      "Use Datastream CDC",
      "Use Migrate to Virtual Machines"
    ],
    answer: 1,
    rationale: "At 100 Mbps, 600 TB would take over a year over the wire. Google's rule of thumb: when online transfer takes >1 week, use Transfer Appliance."
  },
  {
    domain: "Delivery Check 2",
    prompt: "You need to continuously stream live Oracle OLTP inserts and updates into BigQuery for near-real-time analytics with minimal operational overhead. Which service fits?",
    options: [
      "Transfer Appliance",
      "Datastream (serverless CDC)",
      "Compute Engine startup scripts",
      "Cloud Scheduler"
    ],
    answer: 1,
    rationale: "Datastream provides serverless change-data-capture (CDC) streaming directly from Oracle, MySQL, PostgreSQL, or SQL Server into BigQuery or Cloud Storage."
  },
  {
    domain: "Delivery Check 3",
    prompt: "Your team wants a managed CI/CD deployment pipeline to GKE that promotes releases Dev → Staging → Prod with manual approval gates and 10% → 50% → 100% canary traffic shifts. Which tool should you choose?",
    options: [
      "Cloud Deploy",
      "Cloud Armor",
      "VPC Peering",
      "Cloud Trace"
    ],
    answer: 0,
    rationale: "Cloud Deploy orchestrates progressive delivery (canary, rolling) and stage promotions with approval gates for GKE and Cloud Run."
  }
];

export const SRE_QUESTIONS = [
  {
    domain: "SRE Check 1",
    prompt: "A service has a 99.9% availability SLO over a 30-day window (43,200 minutes). Roughly how much total downtime is allowed in its error budget for the month?",
    options: [
      "4.32 minutes",
      "43.2 minutes",
      "432 minutes",
      "Zero minutes"
    ],
    answer: 1,
    rationale: "0.1% of 43,200 minutes = 43.2 minutes of allowed downtime. (99.99% is 4.32 minutes; 99% is 432 minutes.)"
  },
  {
    domain: "SRE Check 2",
    prompt: "Your Cloud Logging bill spiked because chatty debug logs from GKE microservices are being ingested alongside critical audit logs. How do you cut costs while keeping 7-year compliance retention for audit logs?",
    options: [
      "Disable Admin Activity Audit Logs",
      "Add a Cloud Logging Exclusion Filter on the _Default bucket for debug logs, and route audit logs via a Log Sink to a Cloud Storage Archive bucket with Object Retention",
      "Delete Cloud Monitoring dashboards",
      "Switch from GKE Autopilot to Compute Engine"
    ],
    answer: 1,
    rationale: "Exclusion Filters drop noisy debug logs before ingestion charges apply, while Log Sinks export required audit logs to low-cost Cloud Storage buckets with Retention Policies."
  },
  {
    domain: "SRE Check 3",
    prompt: "Users report that p99 latency on an API jumped from 120ms to 2.4s across five microservices on Cloud Run and GKE. Which tool isolates the slow service hop fastest?",
    options: [
      "Cloud Trace",
      "Cloud Profiler",
      "Cloud Billing Export",
      "Cloud KMS"
    ],
    answer: 0,
    rationale: "Cloud Trace records distributed request waterfalls across microservices to pinpoint which hop/RPC is causing tail latency. (Cloud Profiler inspects CPU/heap inside a single service.)"
  }
];

export const MIGRATION_QUESTIONS = [
  {
    domain: "Migration Check 1",
    prompt: "Your company's colocation lease expires in 90 days. You must vacate 80 stateful Linux/Windows VMs and a PostgreSQL database with minimal code changes, then modernize later. What should you do first?",
    options: [
      "Rewrite all 80 VM workloads into Go microservices on Cloud Run before moving",
      "Run Migration Center for discovery/dependency mapping, then Lift-and-Shift VMs via Migrate to Virtual Machines and PostgreSQL via DMS—and optimize after cutover",
      "Order a Transfer Appliance to ship the live PostgreSQL transactions",
      "Build a multi-region Cloud Spanner schema from scratch prior to exiting the colo"
    ],
    answer: 1,
    rationale: "With an urgent 90-day lease expiry, refactoring risks missing the deadline. Assess dependencies with Migration Center, Lift-and-Shift VMs/DBs for a fast safe exit, and modernize in Phase 4 (Optimize)."
  },
  {
    domain: "Migration Check 2",
    prompt: "A bank wants to modernize a revenue-critical legacy monolith into Cloud Run microservices without risking a Big Bang outage. How should you architect the transition?",
    options: [
      "Shut down the monolith over a weekend and deploy all rewritten microservices at once",
      "Apply the Strangler Fig pattern: place Cloud Load Balancing or Apigee in front of the monolith and route migrated endpoints incrementally to Cloud Run",
      "Use Cloud NAT to expose the monolith directly to the internet",
      "Keep all traffic on-premises until 100% of the code is rewritten"
    ],
    answer: 1,
    rationale: "The Strangler Fig pattern lets you extract and validate one bounded service at a time behind a routing proxy (External App LB or Apigee), minimizing blast radius and enabling instant per-route rollback."
  },
  {
    domain: "Migration Check 3",
    prompt: "You are cutting over a high-traffic web application's DNS from on-premises to Google Cloud Load Balancing during a 30-minute maintenance window and want rapid rollback if issues appear. Which cutover prep step is essential?",
    options: [
      "Keep DNS TTL at 24 hours until after cutover completes",
      "Lower DNS TTL (e.g., to 60 seconds) 48 hours ahead, sync the DB continuously with DMS before flipping, and retain a tested rollback path",
      "Delete on-premises servers immediately before verifying cloud health checks",
      "Disable Cloud Audit Logs during cutover to save money"
    ],
    answer: 1,
    rationale: "High DNS TTLs trap users on stale IPs for hours and block fast rollback. Lowering TTLs well ahead of cutover, pre-syncing data, and keeping a verified rollback path ensure predictable cutovers."
  }
];

export const RESILIENCE_QUESTIONS = [
  {
    domain: "Resilience Check 1",
    prompt: "A global payment ledger requires zero data loss (RPO = 0) and near-zero downtime (RTO < 1 minute) even if an entire Google Cloud region goes offline. Which architecture satisfies this?",
    options: [
      "Cloud SQL Regional HA across two zones in us-central1 with nightly Cloud Storage snapshots",
      "Active-Active multi-region deployment behind Global External Application Load Balancer + Cloud Spanner multi-region",
      "Cold standby with Terraform IaC and daily GCS exports",
      "Single-zone Compute Engine MIG with Persistent Disk snapshots"
    ],
    answer: 1,
    rationale: "Cloud SQL Regional HA only survives a zone outage within one region. Achieving RPO = 0 and sub-minute RTO across a full region loss requires Active-Active multi-region routing (Anycast LB) and Cloud Spanner multi-region."
  },
  {
    domain: "Resilience Check 2",
    prompt: "An internal HR reporting portal has a strict low-budget requirement and can tolerate up to 4 hours of downtime (RTO) and 1 hour of data loss (RPO) during a rare regional disaster. Which DR pattern is most cost-effective?",
    options: [
      "Active-Active multi-region GKE Standard clusters",
      "Hot Standby with 100% duplicate idle VMs in a second region",
      "Cold Standby: hourly database backups replicated to a multi-region Cloud Storage bucket + Terraform IaC to spin up compute on demand",
      "Cloud Spanner multi-region with 5x read-only replicas"
    ],
    answer: 2,
    rationale: "When RTO is hours and RPO is >= 1 hour, Cold Standby (Backup & Restore with IaC automation) avoids paying for idle standby compute while easily meeting the recovery targets."
  },
  {
    domain: "Resilience Check 3",
    prompt: "A global e-commerce API on Cloud Run experiences predictable 9 AM traffic surges, occasional cold-start p99 latency spikes, and needs fast edge caching for product images. What combination solves all three?",
    options: [
      "Global External Application Load Balancer (Premium Tier) + Cloud CDN + Cloud Run min-instances (to eliminate cold starts) and max-instances (to protect Cloud SQL)",
      "Standard Network Tier + Cloud NAT + scale-to-zero with min-instances=0",
      "Single-zone Compute Engine VM with manual resizing",
      "VPC Peering without a load balancer"
    ],
    answer: 0,
    rationale: "Premium Tier + Global External App LB + Cloud CDN minimizes user latency worldwide; setting Cloud Run min-instances eliminates cold starts while max-instances caps downstream DB saturation."
  }
];

export const COMPUTE_QUESTIONS = [
  {
    domain: "Compute Selection",
    prompt: "A genomics firm needs to run 8,000 independent container tasks nightly that process large sequencing files over 6 hours per task. Tasks are fault-tolerant and should use Spot VMs with automatic retries and zero idle cluster cost during the day.",
    options: [
      "GKE Standard cluster with fixed GPU node pools",
      "Cloud Run Functions triggered per file via Cloud Storage",
      "Cloud Batch with Spot VMs and task array parallelism",
      "Compute Engine sole-tenant nodes kept warm 24/7"
    ],
    answer: 2,
    rationale: "Cloud Batch natively queues parallel task arrays, schedules Spot VMs with automatic preemption retries, and tears down all compute when the batch finishes."
  },
  {
    domain: "Compute Selection",
    prompt: "A retail team wants to deploy 15 microservices packaged as containers using standard Kubernetes YAML, Horizontal Pod Autoscaler, and NetworkPolicies, while minimizing operational toil for node patching, node sizing, and cluster upgrades.",
    options: [
      "GKE Autopilot",
      "GKE Standard with manual node pools",
      "Compute Engine Managed Instance Groups with container-optimized OS",
      "Cloud Run Functions"
    ],
    answer: 0,
    rationale: "GKE Autopilot gives the full Kubernetes API surface (Deployments, HPA, NetworkPolicies) while Google manages node provisioning, security patching, and pod-based billing."
  },
  {
    domain: "Compute Selection",
    prompt: "A SaaS platform hosts a stateless customer webhook API that receives sudden traffic spikes during business hours and zero requests overnight. Latency must stay low on initial morning requests without managing Kubernetes clusters.",
    options: [
      "Compute Engine Zonal MIG with manual startup scripts",
      "Cloud Run with min-instances set to 1",
      "Cloud Batch with on-demand N2 VMs",
      "GKE Standard with Cluster Autoscaler enabled"
    ],
    answer: 1,
    rationale: "Cloud Run serves stateless HTTP containers with zero cluster management and rapid scale-out; setting min-instances to 1 prevents cold starts during morning traffic ramps."
  }
];



