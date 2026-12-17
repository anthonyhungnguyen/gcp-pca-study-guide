export const CONTRAST_FLASHCARDS = [
  {
    id: "fc-spanner-sql",
    category: "Databases",
    front: "Cloud Spanner vs. Cloud SQL (with Cross-Region Replicas)",
    answer: "Cloud Spanner supports global multi-region active writes with external consistency and a 99.999% SLA. Cloud SQL writes only in a single primary region (cross-region replicas are async read-only).",
    trigger: "Global ACID writes, horizontal SQL scale, 99.999% SLA"
  },
  {
    id: "fc-alloydb-sql",
    category: "Databases",
    front: "AlloyDB for PostgreSQL vs. Cloud SQL for PostgreSQL",
    answer: "AlloyDB delivers 4x faster OLTP and 100x analytical speed (HTAP columnar engine) with auto-scaling storage, making it ideal for demanding enterprise PostgreSQL & Oracle migrations.",
    trigger: "Enterprise PG modernization, Oracle→PG, mixed OLTP+OLAP"
  },
  {
    id: "fc-bigtable-bq",
    category: "Data & Analytics",
    front: "Cloud Bigtable vs. BigQuery",
    answer: "Bigtable is a wide-column NoSQL operational store for sub-10ms point lookups and millions of time-series writes/sec. BigQuery is a serverless columnar data warehouse for petabyte SQL analytics.",
    trigger: "Sub-10ms IoT telemetry (Bigtable) vs. BI/ad-hoc SQL scans (BigQuery)"
  },
  {
    id: "fc-firestore-mem",
    category: "Data & Cache",
    front: "Firestore vs. Memorystore (Redis / Valkey)",
    answer: "Firestore is a durable serverless document DB with live mobile/web listeners and offline sync. Memorystore is an ephemeral sub-millisecond in-memory cache for sessions and hot DB reads.",
    trigger: "Mobile/web sync & offline (Firestore) vs. sub-ms cache (Memorystore)"
  },
  {
    id: "fc-run-autopilot",
    category: "Compute",
    front: "Cloud Run vs. GKE Autopilot",
    answer: "Cloud Run runs stateless HTTP/event containers with scale-to-zero and zero Kubernetes complexity. GKE Autopilot is serverless Kubernetes when you need K8s APIs, pods, Helm, or service mesh.",
    trigger: "Stateless container APIs (Cloud Run) vs. Kubernetes ecosystem (Autopilot)"
  },
  {
    id: "fc-gke-modes",
    category: "Compute",
    front: "GKE Autopilot vs. GKE Standard",
    answer: "GKE Autopilot lets Google manage/harden nodes and bills per pod request. Choose GKE Standard only when you need custom node pools, specialized GPU/TPU host tuning, or privileged DaemonSets.",
    trigger: "Minimal K8s ops (Autopilot) vs. node-level host/GPU control (Standard)"
  },
  {
    id: "fc-cud-flex-res",
    category: "FinOps",
    front: "Compute Flexible CUD vs. Resource-based CUD",
    answer: "Flexible CUDs (~28% 1yr / ~46% 3yr for most general-purpose families; G2 21%/43%, request-based Cloud Run 17%) commit $/hr across regions, VM families, GKE, and Cloud Run. Resource-based CUDs (up to 55%, 70% memory-optimized) lock to 1 region & family for max savings (+ Discount Sharing).",
    trigger: "Evolving families/regions (Flexible) vs. static 24/7 baseline (Resource)"
  },
  {
    id: "fc-sud-e2",
    category: "FinOps",
    front: "Sustained Use Discounts (SUDs) vs. E2 Machine Series",
    answer: "SUDs automatically discount N1/M1/M2 up to 30% and N2/N2D/C2 up to 20% per month with no contract. E2 instances do NOT earn SUDs (they have lower baseline pricing instead), though E2 IS eligible for CUDs.",
    trigger: "Automatic monthly run discount (N2/C2) vs. low-cost baseline (E2)"
  },
  {
    id: "fc-g2-cud",
    category: "FinOps & AI",
    front: "G2 GPU VMs: Resource-based CUD vs. Flexible CUD",
    answer: "G2 (NVIDIA L4) is eligible for both! Resource-based CUDs on G2 require mandatory attached reservations for capacity; Compute Flexible CUDs cover G2 without managing reservations.",
    trigger: "Guaranteed GPU capacity (Resource + Reservation) vs. no reservation ops (Flexible)"
  },
  {
    id: "fc-interconnect",
    category: "Hybrid Networking",
    front: "Dedicated Interconnect vs. Partner Interconnect",
    answer: "Dedicated Interconnect uses 10/100 Gbps physical fiber directly at a Google colocation facility (4 links/2 metros = 99.99% SLA). Partner Interconnect (50M–50G) goes via a carrier when you lack colo reach.",
    trigger: "Google colo presence + >=10 Gbps (Dedicated) vs. no colo reach (Partner)"
  },
  {
    id: "fc-vpc-topologies",
    category: "Networking",
    front: "Shared VPC vs. VPC Peering vs. Network Connectivity Center (NCC)",
    answer: "Shared VPC centralizes subnets/firewalls in one Org. VPC Peering works across Orgs but is strictly non-transitive. NCC provides enterprise hub-and-spoke transitive routing across VPCs and hybrid links.",
    trigger: "Single Org control (Shared VPC) vs. non-transitive (Peering) vs. transitive hub (NCC)"
  },
  {
    id: "fc-vpcsc-armor",
    category: "Security",
    front: "VPC Service Controls (VPC-SC) vs. Cloud Armor",
    answer: "VPC-SC builds an API-layer perimeter around GCS/BigQuery/Vertex AI to stop compromised IAM keys from exfiltrating data. Cloud Armor is an edge WAF + DDoS shield in front of External App Load Balancers.",
    trigger: "Stop gsutil/bq exfiltration (VPC-SC) vs. stop SQLi/XSS/DDoS (Cloud Armor)"
  },
  {
    id: "fc-kms-models",
    category: "Security",
    front: "CMEK vs. Cloud EKM vs. CSEK",
    answer: "CMEK stores keys in Cloud KMS/HSM. Cloud EKM keeps keys outside GCP in a partner external HSM. CSEK requires sending your raw 256-bit key on every API call so Google never persists keys.",
    trigger: "GCP key control (CMEK) vs. external HSM custody (EKM) vs. zero persistence (CSEK)"
  },
  {
    id: "fc-dms-datastream",
    category: "Migrations",
    front: "Database Migration Service (DMS) vs. Datastream",
    answer: "DMS migrates operational databases (MySQL/PG/SQL Server/Oracle) into Cloud SQL or AlloyDB with near-zero downtime. Datastream streams real-time CDC changes from OLTP DBs into BigQuery or GCS.",
    trigger: "Move OLTP database to GCP (DMS) vs. stream live DB changes to BigQuery (Datastream)"
  },
  {
    id: "fc-transfer",
    category: "Migrations",
    front: "Storage Transfer Service vs. Transfer Appliance",
    answer: "Use Storage Transfer Service for online transfers from S3/Azure/NAS over WAN/Interconnect. Use offline physical Transfer Appliances whenever uploading over the wire would take longer than 1 week.",
    trigger: "Decent WAN / < 1 week (Storage Transfer) vs. slow WAN / > 1 week (Transfer Appliance)"
  },
  {
    id: "fc-trace-profiler",
    category: "SRE & Observability",
    front: "Cloud Trace vs. Cloud Profiler",
    answer: "Cloud Trace follows distributed request waterfalls across microservices to find which RPC/service causes p99 latency. Cloud Profiler continuously samples CPU and heap allocations inside a process (<0.5% overhead).",
    trigger: "Slow microservice hop (Trace) vs. hot CPU function or memory leak (Profiler)"
  },
  {
    id: "fc-iam-roles",
    category: "IAM & Governance",
    front: "Basic vs. Predefined vs. Custom IAM Roles",
    answer: "Basic roles (Owner/Editor/Viewer) are too broad for production. Predefined roles are Google-maintained per-service roles (default choice). Custom roles give exact permission control when predefined is too broad, at the cost of self-maintenance.",
    trigger: "Never in prod (Basic) vs. default least-privilege (Predefined) vs. strict audit fit (Custom)"
  },
  {
    id: "fc-audit-logs",
    category: "Compliance & Auditing",
    front: "Admin Activity vs. Data Access vs. Access Transparency",
    answer: "Admin Activity logs (free, 400d, always ON) track config/IAM changes. Data Access logs (paid, 30d, OFF by default except BigQuery) track data reads/writes. Access Transparency logs Google support personnel access to your content.",
    trigger: "IAM/config audit (Admin Activity) vs. PHI/GCS reads (Data Access) vs. Google staff access (Access Transparency)"
  },
  {
    id: "fc-tf-inframan",
    category: "IaC & Implementation",
    front: "Self-Managed Terraform vs. Infrastructure Manager",
    answer: "Self-managed Terraform runs in your CI (store state in a versioned Cloud Storage bucket with WIF auth). Infrastructure Manager executes Terraform natively inside GCP, managing Cloud Build execution and state automatically.",
    trigger: "Existing CI/multi-cloud runner (Terraform + GCS state) vs. GCP-managed Terraform (Infra Manager)"
  },
  {
    id: "fc-testing-types",
    category: "Production Readiness",
    front: "Load Testing vs. Chaos Engineering vs. Penetration Testing",
    answer: "Load testing checks throughput/autoscaling under peak traffic. Chaos engineering injects controlled faults to prove failover and alerting. Penetration testing probes security flaws (allowed on your own GCP projects without prior Google notice under AUP).",
    trigger: "Peak traffic capacity (Load) vs. resilience/failover (Chaos) vs. security exploits (Pen test)"
  }
];
