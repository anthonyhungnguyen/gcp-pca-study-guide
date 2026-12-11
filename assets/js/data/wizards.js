export const WIZARD_TREES = {
  db: {
    rootLabel: "DB / Storage",
    start: "q1",
    nodes: {
      q1: {
        question: "What kind of data are you primarily storing or querying?",
        choices: [
          { label: "Unstructured files, media, backups, or data lake objects", hint: "BLOBs / static assets / cold archive", next: "leaf_gcs" },
          { label: "Sub-millisecond in-memory cache or session state", hint: "Ephemeral key-value speed", next: "leaf_memorystore" },
          { label: "Analytical data warehouse / BI / historical SQL", hint: "OLAP over TBs–PBs", next: "leaf_bigquery" },
          { label: "Operational / transactional application database", hint: "OLTP reads & writes", next: "q2" }
        ]
      },
      q2: {
        question: "Do you require relational SQL with multi-table ACID transactions and joins?",
        choices: [
          { label: "Yes — Relational SQL", hint: "Strict schema, joins, ACID", next: "q3" },
          { label: "No — NoSQL (high-throughput key-value or documents)", hint: "Wide-column or mobile/web docs", next: "q4" }
        ]
      },
      q3: {
        question: "What scale and geographic consistency does the relational workload need?",
        choices: [
          { label: "Global / multi-region writes, horizontal scale, 99.999% SLA", hint: "External consistency across continents", next: "leaf_spanner" },
          { label: "Enterprise PostgreSQL (high TPS + real-time analytics / HTAP)", hint: "Oracle-to-PG modernization, >64 TB auto-storage", next: "leaf_alloydb" },
          { label: "Standard regional MySQL, PostgreSQL, or SQL Server (<64 TB)", hint: "Lift-and-shift managed RDBMS", next: "leaf_cloudsql" }
        ]
      },
      q4: {
        question: "Which NoSQL access pattern fits best?",
        choices: [
          { label: "High-throughput time-series / IoT / telemetry (>10k QPS, sub-10ms)", hint: "Wide-column HBase-compatible", next: "leaf_bigtable" },
          { label: "Mobile/web app profiles, catalogs, live sync, offline support", hint: "Serverless document database", next: "leaf_firestore" }
        ]
      },
      leaf_gcs: {
        service: "Cloud Storage",
        why: "Object storage scales virtually infinitely with 11 nines durability, Autoclass/Lifecycle tiers, and direct Cloud CDN integration for unstructured media and backups.",
        distractor: "Filestore or Persistent Disks — far costlier per GB and tied to VM/NFS mounting rather than global HTTP object access.",
        signals: "unstructured objects, media assets, data lake, archive, 30/90/365-day retention"
      },
      leaf_memorystore: {
        service: "Memorystore (Redis / Valkey)",
        why: "Delivers sub-millisecond in-memory caching and session storage with managed HA replication, offloading hot reads from Cloud SQL or Spanner.",
        distractor: "Cloud Bigtable — fast (~5–10ms), but Memorystore is purpose-built for sub-ms ephemeral caching and session stores.",
        signals: "sub-millisecond latency, session state, leaderboard, read-through cache"
      },
      leaf_bigquery: {
        service: "BigQuery",
        why: "Serverless columnar data warehouse built for petabyte-scale OLAP SQL queries, BI dashboards, and BigQuery ML without cluster management.",
        distractor: "Cloud Spanner or Cloud SQL — OLTP row stores choke and cost far more on full-table analytical scans.",
        signals: "petabyte analytics, BI dashboards, ad-hoc SQL, serverless warehouse, BigQuery ML"
      },
      leaf_spanner: {
        service: "Cloud Spanner",
        why: "The only relational database offering horizontal global scaling, external consistency (global ACID), and a 99.999% multi-region SLA.",
        distractor: "Cloud SQL with cross-region read replicas — replicas are asynchronous and read-only; writes stay single-region.",
        signals: "global ACID, multi-region writes, horizontal relational scale, 99.999% availability, global inventory/ledger"
      },
      leaf_alloydb: {
        service: "AlloyDB for PostgreSQL",
        why: "Google-enhanced PostgreSQL delivering 4x faster OLTP than standard PG, built-in columnar engine for 100x analytical queries, and auto-scaling storage.",
        distractor: "Cloud Spanner — unnecessary and requires schema adaptation if you only need regional HA + strict PostgreSQL compatibility.",
        signals: "PostgreSQL modernization, Oracle migration, HTAP, demanding enterprise PG"
      },
      leaf_cloudsql: {
        service: "Cloud SQL",
        why: "Fully managed MySQL, PostgreSQL, and SQL Server for straightforward lift-and-shift regional OLTP workloads under ~64 TB.",
        distractor: "Self-managed DB on Compute Engine — adds OS patching, backup scripting, and HA failover toil.",
        signals: "lift-and-shift MySQL/SQL Server/PG, regional OLTP, managed backups & HA"
      },
      leaf_bigtable: {
        service: "Cloud Bigtable",
        why: "Handles millions of writes/sec at sub-10ms latency for append-heavy IoT telemetry, time-series, and AdTech workloads.",
        distractor: "Cloud SQL or Firestore — cannot sustain millions of concurrent time-series writes/sec without hotspotting or massive cost.",
        signals: "IoT telemetry, time-series, sub-10ms at massive QPS, HBase API"
      },
      leaf_firestore: {
        service: "Firestore",
        why: "Serverless document store with automatic scaling, real-time client listeners, and offline mobile/web SDK synchronization.",
        distractor: "Cloud Bigtable — lacks hierarchical document queries, client SDKs, and offline sync.",
        signals: "mobile/web backend, real-time sync, offline support, hierarchical JSON documents"
      }
    }
  },
  compute: {
    rootLabel: "Compute",
    start: "c1",
    nodes: {
      c1: {
        question: "Are you lifting-and-shifting legacy VMs / custom kernels, or running modern containers / event / batch workloads?",
        choices: [
          { label: "Legacy OS / custom kernel / stateful VM / BYOL licensing", hint: "Full OS control required", next: "leaf_gce" },
          { label: "Fault-tolerant batch job (transcoding, HPC, genomics)", hint: "Finite start-to-finish jobs", next: "leaf_batch" },
          { label: "Modern stateless HTTP, events, or Kubernetes microservices", hint: "Containers or functions", next: "c2" }
        ]
      },
      c2: {
        question: "Do you need Kubernetes APIs, service mesh, or multi-container pod orchestration?",
        choices: [
          { label: "No — lightweight event glue or stateless HTTP containers", hint: "Zero cluster management", next: "c3" },
          { label: "Yes — Kubernetes (GKE) orchestration is required", hint: "Pods, Helm, custom networking", next: "c4" }
        ]
      },
      c3: {
        question: "Is it a single-purpose event trigger or a full containerized HTTP/worker service?",
        choices: [
          { label: "Single-purpose glue code triggered by Pub/Sub, GCS, Eventarc", hint: "Lightweight FaaS", next: "leaf_functions" },
          { label: "Custom runtime, binary, or HTTP/gRPC API container", hint: "Scale-to-zero or min-instances", next: "leaf_cloudrun" }
        ]
      },
      c4: {
        question: "Do you need direct control over worker nodes, GPUs/TPUs, or privileged DaemonSets?",
        choices: [
          { label: "No — minimize Kubernetes node ops & pay per pod request", hint: "Google manages nodes & scaling", next: "leaf_gke_autopilot" },
          { label: "Yes — custom node pools, specialized GPUs/TPUs, or host tuning", hint: "Full node-level control", next: "leaf_gke_standard" }
        ]
      },
      leaf_gce: {
        service: "Compute Engine",
        why: "IaaS VMs give full OS/kernel control, Managed Instance Groups (MIGs) for autoscaling, and Sole-Tenant Nodes for BYOL licensing.",
        distractor: "Cloud Run or GKE — cannot run monolithic Windows/legacy kernel-dependent apps without refactoring.",
        signals: "lift-and-shift, custom kernel, Sole-Tenant BYOL, stateful legacy VM"
      },
      leaf_batch: {
        service: "Cloud Batch (+ Spot VMs)",
        why: "Fully managed batch scheduler that provisions and tears down VMs per job—pair with Spot VMs for 60%–91% savings on checkpointed transcoding or HPC.",
        distractor: "Always-on GKE Standard cluster — wastes money keeping idle nodes running between batch bursts.",
        signals: "video transcoding, HPC, parallel batch, Spot VMs"
      },
      leaf_functions: {
        service: "Cloud Run Functions",
        why: "Event-driven FaaS ideal for lightweight glue code reacting to Cloud Storage uploads, Pub/Sub messages, or Eventarc triggers with zero server management.",
        distractor: "Compute Engine VM — over-provisioned and billed 24/7 for sporadic event triggers.",
        signals: "event-driven glue, GCS upload trigger, lightweight Pub/Sub handler"
      },
      leaf_cloudrun: {
        service: "Cloud Run",
        why: "Serverless containers scale to zero in seconds, support any language/library via Dockerfile, and eliminate Kubernetes control-plane overhead.",
        distractor: "GKE Standard — introduces unnecessary node and cluster maintenance for stateless HTTP APIs.",
        signals: "stateless HTTP API, scale to zero, minimal ops, containerized microservice"
      },
      leaf_gke_autopilot: {
        service: "GKE Autopilot",
        why: "Google manages node provisioning, security hardening, and upgrades automatically while billing strictly for pod resource requests.",
        distractor: "GKE Standard — leaves node patching and bin-packing toil on your SRE team unnecessarily.",
        signals: "Kubernetes, minimal cluster ops, pay per pod, hardened K8s defaults"
      },
      leaf_gke_standard: {
        service: "GKE Standard",
        why: "Provides granular control over node pools, specialized GPU/TPU topologies, custom OS images, and privileged system DaemonSets.",
        distractor: "Cloud Run or GKE Autopilot — restricts host-level node customization and privileged DaemonSets.",
        signals: "custom node pools, GPU/TPU tuning, privileged DaemonSets, full K8s node control"
      }
    }
  },
  netsec: {
    rootLabel: "Net / Security",
    start: "n1",
    nodes: {
      n1: {
        question: "Are you solving Hybrid Connectivity (on-prem ↔ GCP) or Cloud Perimeter / Access Security?",
        choices: [
          { label: "Hybrid Connectivity (on-premises to VPC)", hint: "Interconnect vs. VPN", next: "n2" },
          { label: "Security Perimeter, Edge WAF, or Access Control", hint: "Exfiltration, DDoS, Zero-Trust, Firewalls", next: "n3" }
        ]
      },
      n2: {
        question: "What bandwidth, latency, and colocation reach does the hybrid link require?",
        choices: [
          { label: "≥10 Gbps private fiber + on-prem reaches a Google colo facility", hint: "Highest bandwidth, lowest latency, 99.99% SLA with 4 links", next: "leaf_ded_interconnect" },
          { label: "Private link (50 Mbps–50 Gbps) WITHOUT reaching a Google colo", hint: "Via supported carrier partner", next: "leaf_part_interconnect" },
          { label: "Encrypted IPsec over public internet (quick setup / ≤3 Gbps per tunnel)", hint: "99.99% SLA HA VPN or backup link", next: "leaf_vpn" }
        ]
      },
      n3: {
        question: "Which threat or governance requirement is primary?",
        choices: [
          { label: "Prevent data exfiltration from Cloud Storage / BigQuery APIs", hint: "Block unauthorized cross-project copies", next: "leaf_vpcsc" },
          { label: "Defend public HTTP apps from DDoS, SQLi/XSS (WAF), or geo-blocking", hint: "Edge L7/L3 protection", next: "leaf_armor" },
          { label: "Zero-trust admin SSH/RDP & internal web auth without a VPN", hint: "Identity + device context proxy", next: "leaf_iap" },
          { label: "Enforce baseline L3/L4 port rules across all Org/Folder VPCs", hint: "Centralized governance before project rules", next: "leaf_hfw" }
        ]
      },
      leaf_ded_interconnect: {
        service: "Dedicated Interconnect",
        why: "Direct physical 10/100 Gbps fiber at a Google colocation facility delivers lowest latency, private RFC 1918 routing, and reduced Cloud egress fees.",
        distractor: "HA Cloud VPN — traverses the public internet and caps out at ~3 Gbps per tunnel.",
        signals: "10/100 Gbps, Google colocation facility, PHI/PCI off public internet, EHR Healthcare (secure on-prem link)"
      },
      leaf_part_interconnect: {
        service: "Partner Interconnect",
        why: "Provides private L2/L3 connectivity (50 Mbps–50 Gbps) through a service provider when your data center is not physically in a Google colo.",
        distractor: "Dedicated Interconnect — impossible without colocation presence or cross-connect to a Google PoP.",
        signals: "cannot reach Google colocation, carrier partner, sub-10 Gbps private link"
      },
      leaf_vpn: {
        service: "HA Cloud VPN",
        why: "Fastest encrypted IPsec tunnel setup over the public internet with a 99.99% SLA (using two interfaces + Cloud Router BGP), ideal for moderate bandwidth or Interconnect failover.",
        distractor: "Dedicated Interconnect — takes weeks/months to provision physical fiber.",
        signals: "quick hybrid setup, IPsec encryption, backup for Interconnect, moderate bandwidth"
      },
      leaf_vpcsc: {
        service: "VPC Service Controls (VPC-SC)",
        why: "Creates an API-level service perimeter around managed services (GCS, BigQuery, Vertex AI) so even compromised IAM credentials cannot copy data to an external project.",
        distractor: "VPC Firewall rules — only filter VM-to-VM network packets, not Google API calls like bq cp or gsutil cp.",
        signals: "data exfiltration, compromised credentials, copy to external project, HIPAA/PHI perimeter"
      },
      leaf_armor: {
        service: "Cloud Armor",
        why: "Edge WAF and DDoS protection integrated with External Application Load Balancers to block OWASP Top 10 (SQLi/XSS), rate-limit bots, and enforce geo/IP policies.",
        distractor: "VPC Firewall rules — operate at L3/L4 on VMs and cannot inspect HTTP payloads for SQL injection.",
        signals: "OWASP WAF, SQLi/XSS, DDoS defense, rate limiting, geo-blocking"
      },
      leaf_iap: {
        service: "Identity-Aware Proxy (IAP)",
        why: "Enforces zero-trust authentication and context-aware access for SSH/RDP and internal HTTPS apps without exposing public VM IPs or maintaining bastion/VPN servers.",
        distractor: "Public bastion host with 0.0.0.0/0 SSH — expands attack surface and requires static bastion management.",
        signals: "zero-trust SSH/RDP, no VPN, no public IP on VMs, internal web app auth"
      },
      leaf_hfw: {
        service: "Hierarchical Firewall Policies",
        why: "Security teams attach baseline allow/deny rules at the Organization or Folder level that evaluate before individual project VPC firewall rules.",
        distractor: "Per-project VPC firewall rules — project owners could accidentally override or omit central security baselines.",
        signals: "enforce baseline across all projects, Organization/Folder firewall, central security governance"
      }
    }
  }
};

export const WIZARD_PRESETS = {
  cymbal: { label: "Cymbal MySQL / SQL Server catalog DBs → Cloud SQL", domain: "db", path: ["q1", "q2", "q3"], leaf: "leaf_cloudsql" },
  knight: { label: "KnightMotives siloed data → BigQuery platform", domain: "db", path: ["q1"], leaf: "leaf_bigquery" },
  altostrat: { label: "Altostrat media library → Cloud Storage (Autoclass)", domain: "db", path: ["q1"], leaf: "leaf_gcs" },
  ehr: { label: "EHR secure on-prem link → Dedicated Interconnect", domain: "netsec", path: ["n1", "n2"], leaf: "leaf_ded_interconnect" }
};
