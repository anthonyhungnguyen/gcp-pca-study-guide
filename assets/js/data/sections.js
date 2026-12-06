export const EXAM_SECTIONS = [
  {
    id: "section-1",
    shortTitle: "1. Architecture Design",
    title: "Section 1: Designing and planning a cloud solution architecture",
    weightPct: 24.5,
    weightLabel: "~24–25%",
    colorVar: "var(--chart-1)",
    defaultOpen: true,
    groups: [
      {
        heading: "Business & Technical Requirements",
        topics: [
          {
            id: "s1-business",
            title: "Business goals & FinOps",
            detail: "Build vs. buy vs. modify, TCO, Committed Use Discounts (CUDs), Sustained Use Discounts (SUDs), Spot VMs, rightsizing.",
            deepDiveId: "finops"
          },
          {
            id: "s1-migration",
            title: "Migration strategy",
            detail: "Lift-and-shift, replatform, refactor; phased rollouts and cutover planning.",
            deepDiveId: "migration"
          },
          {
            id: "s1-resilience",
            title: "HA, DR & Latency",
            detail: "Active-active vs. warm/cold standby, RTO/RPO targets, zonal/regional/multi-regional failover, elasticity.",
            deepDiveId: "resilience"
          }
        ]
      },
      {
        heading: "Core Infrastructure & GenAI Workloads",
        topics: [
          {
            id: "s1-compute",
            title: "Compute selection",
            detail: "Compute Engine, GKE Autopilot vs. Standard, Cloud Run, Cloud Run Functions, Cloud Batch.",
            deepDiveId: "compute"
          },
          {
            id: "s1-storage",
            title: "Storage & databases",
            detail: "Cloud Storage classes, Cloud SQL, AlloyDB, Cloud Spanner, Bigtable, Firestore, Memorystore, BigQuery."
          },
          {
            id: "s1-network",
            title: "Network design",
            detail: "VPC, Shared VPC, VPC Peering, Network Connectivity Center (NCC), Cloud Load Balancing, Cloud CDN."
          },
          {
            id: "s1-genai",
            title: "Modern & Generative AI",
            detail: "Vertex AI, Gemini models, Model Garden, RAG/Vector Search, GPU/TPU accelerator sizing."
          }
        ]
      }
    ]
  },
  {
    id: "section-2",
    shortTitle: "2. Provisioning Infra",
    title: "Section 2: Managing and provisioning a cloud solution infrastructure",
    weightPct: 16.5,
    weightLabel: "~15–17.5%",
    colorVar: "var(--chart-2)",
    defaultOpen: false,
    groups: [
      {
        heading: "Infrastructure Provisioning",
        topics: [
          {
            id: "s2-hybrid",
            title: "2.1 Network topologies (Hybrid & Multi-cloud)",
            detail: "HA Cloud VPN, Dedicated & Partner Interconnect, Cloud Router (BGP), Private Service Connect, Private Google Access, Cloud DNS, Cloud NAT, ingress/egress controls.",
            deepDiveId: "networking"
          },
          {
            id: "s2-storage",
            title: "2.2 Storage systems",
            detail: "Provisioning, IOPS/throughput sizing, dual/multi-region replication, Object Lifecycle Management, Autoclass, Storage Transfer Service, Transfer Appliance."
          },
          {
            id: "s2-iac",
            title: "Compute & IaC provisioning",
            detail: "Managed Instance Groups (MIGs), autoscaling policies, Terraform / Infrastructure Manager, Cloud Billing export/budgets, and project/regional quota management."
          }
        ]
      }
    ]
  },
  {
    id: "section-3",
    shortTitle: "3. Security & Compliance",
    title: "Section 3: Designing for security and compliance",
    weightPct: 17.5,
    weightLabel: "~17.5%",
    colorVar: "var(--chart-3)",
    defaultOpen: false,
    groups: [
      {
        heading: "Identity, Perimeter & Governance",
        topics: [
          {
            id: "s3-iam",
            title: "3.1 Resource hierarchy & IAM",
            detail: "Org → Folders → Projects, IAM least privilege, predefined vs. custom roles, IAM Conditions, Workload Identity Federation (keyless auth), service account impersonation, Organization Policies."
          },
          {
            id: "s3-dataprotect",
            title: "Data & perimeter protection",
            detail: "Encryption at rest/in transit, Cloud KMS (CMEK, CSEK, Cloud EKM), VPC Service Controls (prevent data exfiltration), Cloud Armor (WAF/DDoS), Hierarchical Firewall Policies, Identity-Aware Proxy (IAP), Secret Manager.",
            deepDiveId: "security"
          },
          {
            id: "s3-supplychain",
            title: "Software supply chain & AI security",
            detail: "Binary Authorization, Artifact Registry vulnerability scanning, Sensitive Data Protection (Cloud DLP) redaction/tokenization, and Model Armor (prompt injection & safety guardrails)."
          },
          {
            id: "s3-compliance",
            title: "3.2 Compliance & auditing",
            detail: "HIPAA, PCI-DSS, GDPR, SOC 2; data residency/sovereignty via Assured Workloads; Cloud Audit Logs (Admin Activity, Data Access, System Event) & Access Transparency."
          }
        ]
      }
    ]
  },
  {
    id: "section-4",
    shortTitle: "4. Process Optimization",
    title: "Section 4: Analyzing and optimizing technical and business processes",
    weightPct: 16.5,
    weightLabel: "~15–18%",
    colorVar: "var(--chart-4)",
    defaultOpen: false,
    groups: [
      {
        heading: "Technical & Business Processes",
        topics: [
          {
            id: "s4-cicd",
            title: "4.1 Technical processes & CI/CD",
            detail: "SDLC, Cloud Build, Cloud Deploy, progressive delivery (canary, blue/green, rolling updates), load/integration/chaos testing, troubleshooting/RCA, and DR drills.",
            deepDiveId: "delivery"
          },
          {
            id: "s4-business",
            title: "4.2 Business processes",
            detail: "Stakeholder alignment, FinOps cost governance, business impact analysis (BIA), change management, team enablement, and operational readiness reviews."
          }
        ]
      }
    ]
  },
  {
    id: "section-5",
    shortTitle: "5. Managing Implementation",
    title: "Section 5: Managing implementation",
    weightPct: 11.75,
    weightLabel: "~11–12.5%",
    colorVar: "var(--chart-5)",
    defaultOpen: false,
    groups: [
      {
        heading: "Implementation & Migration Execution",
        topics: [
          {
            id: "s5-advise",
            title: "5.1 Advising dev & ops teams",
            detail: "Application/infra rollout strategies, API management (Apigee vs. API Gateway), testing frameworks, and migration tooling (Migrate to Virtual Machines, Database Migration Service, Datastream CDC).",
            deepDiveId: "delivery"
          },
          {
            id: "s5-tooling",
            title: "Programmatic & AI-assisted operations",
            detail: "Interacting via gcloud CLI & REST APIs, leveraging Gemini Cloud Assist for troubleshooting/architecture guidance, and engaging Google Cloud Support / TAMs."
          }
        ]
      }
    ]
  },
  {
    id: "section-6",
    shortTitle: "6. Operations Excellence",
    title: "Section 6: Ensuring solution and operations excellence",
    weightPct: 13.25,
    weightLabel: "~12.5–14%",
    colorVar: "var(--chart-6)",
    defaultOpen: false,
    groups: [
      {
        heading: "SRE & Well-Architected Operations",
        topics: [
          {
            id: "s6-waf",
            title: "6.1 Well-Architected Framework (Operational Excellence)",
            detail: "Designing for observability, infrastructure automation, continuous operational improvement, and runbook standardization."
          },
          {
            id: "s6-sre",
            title: "Observability & SRE",
            detail: "Cloud Monitoring, Cloud Logging (log sinks/exclusions), Cloud Trace, Cloud Profiler, Error Reporting; defining SLIs, SLOs, SLAs, and error budgets; blameless postmortems.",
            deepDiveId: "sre"
          },
          {
            id: "s6-scale",
            title: "Reliability & scaling",
            detail: "Adopting managed services to minimize toil, capacity planning, autoscaling tuning, and automated alerting/remediation."
          }
        ]
      }
    ]
  }
];
