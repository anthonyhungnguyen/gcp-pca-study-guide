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
    ["Sustained Use Discounts (SUDs)", "Up to ~30% (100% monthly run)", "Automatic per-project / billing month; no contract", "N1, N2, N2D, C2, M1, M2. Excludes E2 & Spot. Applies only to usage above CUDs.", "Uncommitted long-running workloads where capacity may change"],
    ["Flexible CUDs (Spend-based)", "~28% (1-yr) / ~46% (3-yr)", "$/hr spend commitment; pooled across billing account", "Covers E2, N1, N2, N2D, C2, C2D, C3, C4 across regions & families", "Steady spend with evolving VM families, GKE migrations, or shifting regions"],
    ["Resource-based CUDs", "Up to ~57% (up to ~70% on M-series)", "vCPU / RAM / GPU / Local SSD in 1 region & family (1 or 3 yr)", "Project-scoped by default—turn on Discount Sharing for billing account pooling", "Highly predictable 24/7 baseline (SAP HANA, core DBs, static prod clusters)"],
    ["Spot VMs", "60%–91% off", "None; preemptible with 30-sec warning", "No SLA, no live migration, no SUD/CUD stacking", "Stateless/checkpointed batch, Cloud Batch transcoding, HPC, CI runners"]
  ]
};
