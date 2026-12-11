export const MATRIX_TABLES = [
  {
    id: "storage-table",
    title: "Storage & Database Selection Matrix",
    caption: "Google Cloud storage and database selection matrix",
    headers: ["Service", "Data Model", "Scale & Scope", "Transactions / Latency", "Ideal PCA Use Case"],
    rows: [
      ["Cloud Storage", "Object (BLOB)", "Virtually unlimited; Regional / Dual / Multi", "Strong global consistency; ms–sec", "Media assets, backups, data lakes, static web hosting, cold archiving"],
      ["Cloud SQL", "Relational (MySQL, PG, SQL Server)", "Up to ~64 TB; Regional HA + read replicas", "ACID; low single-digit ms", "Lift-and-shift relational apps, regional OLTP workloads"],
      ["AlloyDB", "PostgreSQL-compatible", "Auto-scaling storage; Regional + cross-region", "ACID; 4x faster OLTP & 100x analytical", "Enterprise PostgreSQL modernization, demanding HTAP, Oracle-to-PG migrations"],
      ["Cloud Spanner", "Distributed Relational (SQL + PG)", "Petabyte scale; Regional or Multi-region", "External consistency (global ACID); 99.999% SLA", "Global financial ledgers, omnichannel inventory, mission-critical OLTP"],
      ["Cloud Bigtable", "Wide-column NoSQL (HBase API)", "Petabyte scale; multi-cluster replication", "Single-row atomic; sub-10ms at high QPS", "IoT/vehicle telemetry, time-series metrics, AdTech, personalization"],
      ["Firestore", "Document NoSQL", "Serverless auto-scale; Regional / Multi", "Multi-doc ACID; real-time sync & offline", "Mobile/web apps, user profiles, shopping carts, live collaboration"],
      ["Memorystore", "In-memory Key-Value (Redis/Valkey)", "GBs–TBs; Regional HA", "Sub-millisecond", "Session state, leaderboards, DB read caching"],
      ["BigQuery", "Columnar Data Warehouse", "Petabyte/Exabyte scale; Serverless", "Analytical OLAP (seconds); streaming inserts", "BI dashboards, historical analytics, BigQuery ML, log/event warehousing"]
    ]
  },
  {
    id: "compute-table",
    title: "Compute Selection Matrix",
    caption: "Google Cloud compute selection matrix",
    headers: ["Service", "Abstraction", "Scaling & Cold Start", "Workload Fit", "Ops Overhead"],
    rows: [
      ["Compute Engine", "IaaS (VMs)", "MIG autoscaling (mins)", "Lift-and-shift legacy, custom kernels, stateful VMs, BYOL", "High (OS patching, config)"],
      ["GKE Standard", "Managed K8s (full node control)", "HPA + Cluster Autoscaler / NAP", "Custom node pools, GPUs/TPUs, privileged DaemonSets", "Medium"],
      ["GKE Autopilot", "Serverless K8s (Google manages nodes)", "Pod-driven node provisioning", "Production Kubernetes microservices with minimal cluster ops", "Low (pay per pod request)"],
      ["Cloud Run", "Serverless Containers / Jobs", "Scale to zero (or min-instances) in ms–sec", "Stateless HTTP APIs, webhooks, event workers, scheduled jobs", "Minimal"],
      ["Cloud Run Functions", "FaaS (Event-driven)", "Instant event scaling", "Lightweight glue code triggered by Pub/Sub, GCS, Eventarc", "Minimal"],
      ["Cloud Batch", "Managed Batch Orchestrator", "Provisions/tears down VMs per job", "Media transcoding, HPC, bioinformatics, Spot VM batch jobs", "Low"]
    ]
  },
  {
    id: "netsec-table",
    title: "Networking & Security Controls Matrix",
    caption: "Google Cloud networking and security controls matrix",
    headers: ["Control / Service", "Layer / Scope", "Primary Purpose", "SLA / Key Constraint", "Typical Exam Trigger"],
    rows: [
      ["HA Cloud VPN", "IPsec over Internet", "Encrypted hybrid connectivity", "99.99% SLA (2 interfaces); ~3 Gbps/tunnel", "Fast hybrid setup, backup link for Interconnect, moderate bandwidth"],
      ["Dedicated Interconnect", "Physical fiber at Google colo", "High-bandwidth private hybrid link", "10 / 100 Gbps; 99.99% SLA (4 connections across 2 metros)", "Large data migrations, ultra-low latency, lower egress cost"],
      ["Partner Interconnect", "L2/L3 via carrier partner", "Private link without Google colo presence", "50 Mbps – 50 Gbps", "On-prem site cannot reach a Google colocation facility directly"],
      ["VPC Service Controls", "Service Perimeter (API layer)", "Prevent data exfiltration from managed APIs", "Blocks unauthorized cross-project copies (e.g. GCS/BQ)", "\"Prevent compromised credentials from copying sensitive data to external project\""],
      ["Cloud Armor", "Edge L7 / L3-L4 (with External LB)", "DDoS defense, OWASP WAF, geo/IP allow-deny", "Requires Global/Regional External App LB", "\"Block SQLi/XSS, rate-limit abusive IPs, or restrict by country\""],
      ["Identity-Aware Proxy (IAP)", "Zero-trust Auth Proxy", "Verify identity & device context before app/SSH/RDP", "Eliminates need for public VM IPs or bastion VPNs", "\"Secure remote admin SSH/internal web apps without VPN\""],
      ["Hierarchical Firewalls", "Org / Folder VPC L3-L4", "Enforce baseline ingress/egress rules centrally", "Evaluated before project VPC firewall rules", "\"Security team must enforce global port blocks across all projects\""]
    ]
  }
];

export const FINOPS_DISCOUNT_TABLE = {
  id: "finops-discount-table",
  title: "Compute Discount Mechanisms Matrix",
  caption: "Google Cloud compute discount mechanisms comparison",
  headers: ["Model", "Typical Savings", "Commitment & Scope", "Eligibility & Stacking Rules", "Best PCA Workload Fit"],
  rows: [
    ["On-Demand", "0% (list price)", "None; per-second billing (1-min min)", "Applies to all Compute Engine & serverless tiers", "Short-lived spikes, PoCs, unpredictable dev/test"],
    ["Sustained Use Discounts (SUDs)", "Up to 30% (N1/M1/M2) or 20% (N2/N2D/C2) at 100% monthly run", "Automatic per-project / billing month; no contract", "N1, N2, N2D, C2, M1, M2. Excludes E2 & Spot. Applies only to usage above CUDs.", "Uncommitted long-running workloads where capacity may change"],
    ["Flexible CUDs (Spend-based)", "~28% (1-yr) / ~46% (3-yr) for most families; lower for some (G2 21%/43%, request-based Cloud Run 17%)", "$/hr spend commitment; pooled across billing account", "Covers E2, N1, N2, N2D, C2, C2D, C3, C4 across regions & families", "Steady spend with evolving VM families, GKE migrations, or shifting regions"],
    ["Resource-based CUDs", "Up to 55% (up to 70% on memory-optimized M-series)", "vCPU / RAM / GPU / Local SSD in 1 region & family (1 or 3 yr)", "Project-scoped by default—turn on Discount Sharing for billing account pooling", "Highly predictable 24/7 baseline (SAP HANA, core DBs, static prod clusters)"],
    ["Spot VMs", "60%–91% off", "None; preemptible with 30-sec warning", "No SLA, no live migration, no SUD/CUD stacking", "Stateless/checkpointed batch, Cloud Batch transcoding, HPC, CI runners"]
  ]
};

export const NETWORK_PATTERNS_TABLE = {
  id: "network-patterns-table",
  title: "Multi-VPC & Private Connectivity Patterns Matrix",
  caption: "Google Cloud VPC connectivity and private access patterns",
  headers: ["Pattern / Service", "Transitivity & Scale", "IP & Org Scope", "Key Exam Advantage", "Watch Out / Limitation"],
  rows: [
    ["Shared VPC", "Central Host VPC shared across Service Projects", "Single GCP Organization; centralized IPAM & firewalls", "Security team owns subnets & firewalls while app teams deploy VMs/GKE", "Requires Org hierarchy; single Host VPC per service project"],
    ["VPC Network Peering", "Non-transitive (A↔B↔C does NOT connect A↔C)", "Works across Organizations; zero egress via public IP", "Low-latency private RFC 1918 communication between independent VPCs", "Hits peering limits (~25 peers) and fails transitive hub-spoke routing"],
    ["Network Connectivity Center (NCC)", "Hub-and-spoke transitive connectivity", "Connects VPC Spokes, Interconnect VLANs, HA VPNs, SD-WAN", "Centralized enterprise hub across regions, on-prem sites, and multi-VPCs", "Higher architectural complexity than a simple 2-VPC peering link"],
    ["Private Service Connect (PSC)", "Unidirectional service producer → consumer endpoint", "No overlapping IP issues; works across Orgs", "Exposes SaaS/managed DBs (Cloud SQL, Vertex AI) via private endpoint IP", "Consumer initiates connections; not for bidirectional general routing"],
    ["Cloud NAT", "Managed outbound-only SNAT for private VMs", "Regional VPC router attach; zero external VM IPs", "Lets private GKE nodes/VMs reach OS updates or external APIs safely", "Does NOT accept unsolicited inbound internet connections"]
  ]
};

export const KMS_ENCRYPTION_TABLE = {
  id: "kms-encryption-table",
  title: "Encryption & Key Management Options Matrix",
  caption: "Google Cloud encryption key management options",
  headers: ["Key Model", "Key Custody & Generation", "Rotation & Revocation Control", "Operational Overhead", "Typical PCA Exam Trigger"],
  rows: [
    ["Google-managed (Default)", "Generated & rotated by Google", "Automatic by Google; zero user action", "None", "Standard encryption at rest (AES-256) with no custom key compliance rules"],
    ["CMEK (Cloud KMS / Cloud HSM)", "Keys live in Cloud KMS (software or FIPS 140-2 L3 HSM)", "Customer controls rotation, IAM, and key destruction", "Low", "PCI-DSS / HIPAA mandates customer-controlled key lifecycle & revocation"],
    ["Cloud EKM (External Key Manager)", "Keys remain outside GCP in partner KMS (e.g. Thales/Fortanix)", "Customer retains physical key custody outside Google", "Medium–High (external KMS availability)", "\"Encryption keys must never leave on-prem / third-party HSM\""],
    ["CSEK (Customer-Supplied Keys)", "Customer supplies raw 256-bit key on every API call", "Google never persists the key on disk", "High (lose key = permanent data loss)", "\"Zero key persistence in Google Cloud\" for Compute Engine disks / GCS"]
  ]
};

export const MIGRATION_TOOLING_TABLE = {
  id: "migration-tooling-table",
  title: "Migration & Data Transfer Tooling Matrix",
  caption: "Google Cloud workload, database, and data migration tools",
  headers: ["Tool / Service", "Workload / Data Type", "Downtime Profile", "Key Mechanism", "Typical PCA Exam Trigger"],
  rows: [
    ["Migrate to Virtual Machines", "VMware, AWS, Azure, or physical VMs → GCE", "Minimal (background disk streaming + cutover)", "Replicates VM disks continuously before final test/cutover", "Lift-and-shift enterprise VMs to Compute Engine"],
    ["Database Migration Service (DMS)", "MySQL, PostgreSQL, SQL Server, Oracle → Cloud SQL / AlloyDB", "Near-zero (continuous CDC replication)", "Serverless managed replication + schema conversion", "Homogeneous or Oracle→AlloyDB database migration with minimal downtime"],
    ["Datastream", "Oracle, MySQL, PostgreSQL, SQL Server → BigQuery / GCS / Cloud SQL", "Real-time CDC (sub-second stream)", "Serverless change-data-capture into Dataflow/BigQuery", "Replicating live OLTP changes continuously into BigQuery analytics"],
    ["Storage Transfer Service", "S3, Azure Blob, HTTP, or on-prem POSIX → Cloud Storage", "Scheduled or continuous sync", "Managed parallel transfer over internet or Interconnect", "Online migration from AWS S3 or on-prem NAS with decent bandwidth"],
    ["Transfer Appliance", "Offline petabyte-scale data → Cloud Storage", "Offline physical shipping", "Rackable encrypted hardware appliance (up to ~1 PB)", "Online upload would take >1 week due to slow/saturated WAN link"]
  ]
};

export const CLOUD_OPS_TABLE = {
  id: "cloud-ops-table",
  title: "Cloud Operations Suite Matrix",
  caption: "Google Cloud observability and operations tools",
  headers: ["Tool", "Primary Signal", "Key Capability", "Cost / Retention Note", "Typical PCA Exam Trigger"],
  rows: [
    ["Cloud Monitoring", "Metrics & Uptime", "Dashboards, SLI/SLO burn alerts, MQL/PromQL", "Built-in GCP metrics free; custom metrics billed", "\"Alert when SLO error budget burn rate spikes\""],
    ["Cloud Logging", "Logs & Audit Trails", "Log Router sinks (BigQuery/GCS/PubSub), log-based metrics", "Use Exclusion Filters to drop noisy debug logs before ingestion", "\"Archive audit logs 7 years in GCS\" or \"cut logging bill\""],
    ["Cloud Trace", "Distributed Latency", "End-to-end request waterfall across microservices", "Low-overhead sampling across Cloud Run, GKE, App Engine", "\"Find which microservice causes p99 checkout latency\""],
    ["Cloud Profiler", "CPU & Heap Flamegraphs", "Continuous ~<0.5% overhead production profiling", "Always-on in prod without noticeable latency hit", "\"Identify memory leak or hot CPU function in production\""],
    ["Error Reporting", "Aggregated Exceptions", "Groups stack traces and alerts on new crash signatures", "Auto-parses GKE/Cloud Run/App Engine logs", "\"Notify devs immediately when a new unhandled exception appears\""]
  ]
};

export const MIGRATION_STRATEGY_TABLE = {
  id: "migration-strategy-table",
  title: "Migration Approaches Comparison Matrix",
  caption: "Comparison of cloud migration strategies on Google Cloud",
  headers: ["Approach", "Migration Speed", "App Code Changes", "Typical GCP Targets", "Best PCA Exam Trigger & Risk"],
  rows: [
    ["Lift-and-Shift (Rehost)", "Fastest (weeks)", "None (OS/VM as-is)", "Compute Engine + Migrate to VMs, Cloud SQL", "Urgent DC lease expiry; fastest exit, but inherits legacy ops/licensing until optimized later"],
    ["Improve-and-Move (Replatform)", "Moderate (months)", "Minimal config / containerize", "GKE Autopilot, Cloud Run, AlloyDB / DMS", "Keep business logic while shedding OS patching & DB HA toil; slight modernization learning curve"],
    ["Rip-and-Replace (Refactor)", "Slowest (quarters+)", "Full cloud-native rewrite", "Cloud Run, Cloud Spanner, Pub/Sub, BigQuery", "Core differentiator needing global scale; high timeline & scope-creep risk if rushed"],
    ["Strangler Fig (Incremental)", "Phased waves", "Piece-by-piece extraction", "Apigee / External App LB routing to Cloud Run + legacy", "Zero-downtime decomposition of mission-critical monoliths; reduces blast radius per release"]
  ]
};

export const DR_PATTERNS_TABLE = {
  id: "dr-patterns-table",
  title: "Disaster Recovery & Availability Patterns Matrix",
  caption: "Comparison of Cold, Warm, Hot, and Active-Active DR architectures on Google Cloud",
  headers: ["Pattern", "Typical RTO", "Typical RPO", "Standby Cost & Ops", "GCP Building Blocks & Exam Trigger"],
  rows: [
    ["Cold Standby (Backup & Restore)", "Hours to days", "Hours (backup interval)", "Lowest (storage + IaC only)", "Multi-region GCS backups + Terraform + Cloud SQL backups; non-critical internal apps with tight budget"],
    ["Warm Standby (Pilot Light)", "Minutes (~15–60 min)", "Seconds to minutes", "Low–Moderate (scaled-down DB/core)", "Async cross-region DB replica + MIG min=0/1 or Cloud Run ready to scale up; balanced DR cost"],
    ["Hot Standby (Active-Passive)", "Seconds to ~5 min", "Seconds (near-zero)", "High (100% standby capacity)", "Full-size standby region + DNS/LB health-check failover + Cloud SQL/AlloyDB cross-region replica"],
    ["Active-Active (Multi-Region)", "~0 sec (sub-minute)", "0 (synchronous / global ACID)", "Highest (2x+ serving regions)", "Global External App LB (Anycast) + multi-region GKE/Cloud Run + Cloud Spanner multi-region; mission-critical global SLAs"]
  ]
};

export const COMPUTE_DEEP_TABLE = {
  id: "compute-deep-matrix",
  title: "GCP Compute Platforms Comparison",
  caption: "Execution unit, operational ownership, scaling speed, timeout/runtime ceiling, and billing model across all five PCA compute targets.",
  headers: ["Platform", "Unit & Control", "Ops Ownership", "Scale to Zero / Startup", "Limits & Billing", "Best-Fit PCA Workload"],
  rows: [
    ["Compute Engine (MIG)", "VM (full OS, kernel, GPUs/TPUs, local SSD)", "High (OS patching, agents, instance templates)", "No scale-to-zero; seconds–minutes VM boot", "No timeout ceiling; per-second VM/PD billing, CUD/Spot", "Lift-and-shift legacy monoliths, custom kernels, stateful databases, license-bound VMs"],
    ["GKE Standard", "Kubernetes Pod on user-managed node pools", "Medium–High (node pools, OS upgrades, DaemonSets, sizing)", "Node scale-out ~1–2 min (NAP); pods fast", "StatefulSets, custom CNI/GPU tuning; billed per node VM", "Strict DaemonSet/kernel agents, GPU/TPU multi-tenant cluster sharing, Kubernetes portability"],
    ["GKE Autopilot", "Kubernetes Pod (Google-managed nodes)", "Low (no node pool sizing or host OS patching)", "Pod-level scaling; no scale-to-zero control plane fee", "No host root/custom kernel mods; billed per requested Pod vCPU/RAM", "Production Kubernetes microservices wanting K8s API without cluster/node capacity ops"],
    ["Cloud Run", "OCI Container (HTTP/gRPC requests or Jobs)", "Minimal (fully serverless; built-in TLS, traffic splitting)", "True scale-to-zero; <1s cold start (0 with min-instances)", "Services <= 60m/req (Jobs <= 24h); per-100ms vCPU/RAM during active requests", "Stateless APIs, web backends, gRPC, webhooks, or containerized batch jobs up to 24h"],
    ["Cloud Run Functions", "Event-driven Function snippet (Gen 2 backed by Cloud Run)", "Lowest (no Dockerfile/HTTP boilerplate required)", "True scale-to-zero; fast cold start (min-instances supported)", "HTTP <= 60m, Event-driven <= 9m; per-invocation + active compute", "Lightweight Pub/Sub, Cloud Storage, Eventarc glue logic and single-purpose event hooks"],
    ["Cloud Batch", "Managed batch Jobs (containers or scripts on MIG/Spot)", "Minimal (auto-provisions VMs, queues jobs, tears down)", "Spins up per job queue and deletes VMs at completion", "Hours–days multi-task arrays, MPI/GPU, Spot fault retries; billed only for runtime VMs", "HPC simulations, genomics, video transcoding, massive parallel nightly offline batch"]
  ]
};



