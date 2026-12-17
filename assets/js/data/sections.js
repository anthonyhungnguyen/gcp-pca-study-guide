// Section numbering and weights follow Google's official Professional Cloud Architect exam guide.
// Topic ids are persisted in localStorage progress: keep existing ids stable.
export const EXAM_SECTIONS = [
  {
    id: "section-1",
    shortTitle: "1. Architecture Design",
    title: "Section 1: Designing and planning a cloud solution architecture",
    weightPct: 25,
    weightLabel: "~25%",
    colorVar: "var(--chart-1)",
    defaultOpen: true,
    groups: [
      {
        heading: "1.1–1.2 Business & Technical Requirements",
        topics: [
          {
            id: "s1-business",
            title: "1.1 Business requirements & FinOps",
            detail: "Business use cases, functional vs. non-functional requirements, business continuity, cost optimization, integration patterns, data movement, design trade-offs, workload disposition (build, buy, modify, deprecate), KPIs/ROI, security, observability. Committed Use Discounts (CUDs), Sustained Use Discounts (SUDs), Spot VMs, rightsizing.",
            deepDiveId: "finops"
          },
          {
            id: "s1-resilience",
            title: "1.2 Technical requirements: HA, DR & latency",
            detail: "Google Cloud Well-Architected Framework, high availability and failover, flexibility and scalability for growth, performance and latency, backup and recovery, Gemini Cloud Assist. RTO/RPO targets, active-active vs. warm/cold standby.",
            deepDiveId: "resilience"
          }
        ]
      },
      {
        heading: "1.3 Network, Storage, Compute & AI Design",
        topics: [
          {
            id: "s1-compute",
            title: "1.3 Compute selection",
            detail: "Mapping compute needs to GKE (Autopilot vs. Standard), Cloud Run, Cloud Run functions, Compute Engine (Spot VMs, custom machine types, specialized workloads), Cloud Batch.",
            deepDiveId: "compute"
          },
          {
            id: "s1-storage",
            title: "1.3 Storage, databases & data processing",
            detail: "Object, file and database storage types: Cloud Storage classes, Filestore, Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore, Memorystore, BigQuery; choosing data processing solutions.",
            deepDiveId: "storage"
          },
          {
            id: "s1-network",
            title: "1.3 Cloud-native networking",
            detail: "VPC, peering, firewalls, load balancers, routing, container networking, Shared VPC, Private Service Connect; integration with on-premises and multicloud environments.",
            deepDiveId: "cloudnet"
          },
          {
            id: "s1-genai",
            title: "1.3 Google Cloud AI & ML solutions",
            detail: "Gemini models, Agent Builder, Model Garden, AI Hypercomputer; RAG and Vector Search patterns.",
            deepDiveId: "ai"
          }
        ]
      },
      {
        heading: "1.4–1.5 Migration & Future State",
        topics: [
          {
            id: "s1-migration",
            title: "1.4 Migration planning",
            detail: "Integrating with existing systems, assessment with Migration Center, migration methodologies (lift-and-shift, replatform, refactor), workload testing, network and dependency planning, software license and financial impact.",
            deepDiveId: "migration"
          },
          {
            id: "s1-future",
            title: "1.5 Future solution improvements",
            detail: "Cloud and technology improvements, evolution of business needs, cloud-first design approach.",
            deepDiveId: "requirements"
          }
        ]
      }
    ]
  },
  {
    id: "section-2",
    shortTitle: "2. Provisioning Infra",
    title: "Section 2: Managing and provisioning a cloud solution infrastructure",
    weightPct: 17.5,
    weightLabel: "~17.5%",
    colorVar: "var(--chart-2)",
    defaultOpen: false,
    groups: [
      {
        heading: "2.1–2.3 Network, Storage & Compute Configuration",
        topics: [
          {
            id: "s2-hybrid",
            title: "2.1 Network topologies (hybrid & multicloud)",
            detail: "Hybrid networking (HA Cloud VPN, Dedicated & Partner Interconnect, Cloud Router BGP), multicloud and Google Cloud-to-Google Cloud connectivity, security protection (intrusion protection, access control, firewalls), VPC design and load balancing, Private Service Connect, Private Google Access, Cloud DNS, Cloud NAT.",
            deepDiveId: "networking"
          },
          {
            id: "s2-storage",
            title: "2.2 Storage systems",
            detail: "Storage allocation, security and access management, data transfer and latency, retention and lifecycle (Object Lifecycle Management, Autoclass), data growth planning, backup and recovery; Storage Transfer Service and Transfer Appliance.",
            deepDiveId: "provisioning"
          },
          {
            id: "s2-iac",
            title: "2.3 Compute systems",
            detail: "Compute provisioning (MIGs, autoscaling, quotas), Spot vs. standard VMs, networking for Compute Engine, GKE, serverless and Google Cloud VMware Engine, infrastructure orchestration and patch management (Terraform, Infrastructure Manager), container orchestration, serverless computing.",
            deepDiveId: "provisioning"
          }
        ]
      },
      {
        heading: "2.4–2.5 AI Platform & Prebuilt AI",
        topics: [
          {
            id: "s2-mlops",
            title: "2.4 End-to-end ML workflows on Agent Platform",
            detail: "Agent Platform Pipelines to automate and orchestrate the ML lifecycle, data integration, AI Hypercomputer (GPUs and TPUs for training and serving, consumption models, large-scale training), Cloud Run functions for ML/AI workloads.",
            deepDiveId: "mlops"
          },
          {
            id: "s2-aiapis",
            title: "2.5 Prebuilt AI solutions & APIs",
            detail: "Choosing among Google AI APIs (Search, Conversation, Vision, Image, Video, Audio), Gemini Enterprise features (AI agents, NotebookLM), integrating Model Garden models into solutions.",
            deepDiveId: "mlops"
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
        heading: "3.1 Security · 3.2 Compliance",
        topics: [
          {
            id: "s3-iam",
            title: "3.1 Resource hierarchy, IAM & separation of duties",
            detail: "Org → Folders → Projects, IAM least privilege, predefined vs. custom roles, IAM Conditions, separation of duties, Organization Policies.",
            deepDiveId: "governance"
          },
          {
            id: "s3-dataprotect",
            title: "3.1 Data security, perimeters & secure access",
            detail: "Key management (CMEK in Cloud KMS, CSEK, Cloud EKM), encryption, Secret Manager, VPC Service Controls, context-aware access, hierarchical firewall policies, Cloud Armor; secure remote access with Identity-Aware Proxy, service account impersonation, Chrome Enterprise Premium and Workload Identity Federation.",
            deepDiveId: "security"
          },
          {
            id: "s3-supplychain",
            title: "3.1 Software supply chain & AI security",
            detail: "Binary Authorization, Artifact Registry vulnerability scanning, Sensitive Data Protection (Cloud DLP) redaction/tokenization, Model Armor (prompt injection & safety guardrails), secure model deployment.",
            deepDiveId: "security"
          },
          {
            id: "s3-compliance",
            title: "3.2 Compliance & auditing",
            detail: "Health-record privacy (HIPAA), children's privacy, data privacy, ownership and sovereignty (GDPR, Assured Workloads), credit card and PII handling (PCI-DSS), industry certifications (SOC 2); audits with Cloud Audit Logs (Admin Activity, Data Access, System Event) and Access Transparency.",
            deepDiveId: "governance"
          }
        ]
      }
    ]
  },
  {
    id: "section-4",
    shortTitle: "4. Process Optimization",
    title: "Section 4: Analyzing and optimizing technical and business processes",
    weightPct: 15,
    weightLabel: "~15%",
    colorVar: "var(--chart-4)",
    defaultOpen: false,
    groups: [
      {
        heading: "Technical & Business Processes",
        topics: [
          {
            id: "s4-cicd",
            title: "4.1 Technical processes & CI/CD",
            detail: "SDLC, CI/CD (Cloud Build, Cloud Deploy, canary, blue/green, rolling updates), troubleshooting and root cause analysis, testing and validation of software and infrastructure, service catalog and provisioning, disaster recovery.",
            deepDiveId: "delivery"
          },
          {
            id: "s4-business",
            title: "4.2 Business processes",
            detail: "Stakeholder management (influencing, facilitation), change management, team assessment and skills readiness, decision-making processes, customer success management, cost and resource optimization (CapEx/OpEx), business continuity.",
            deepDiveId: "operations"
          }
        ]
      }
    ]
  },
  {
    id: "section-5",
    shortTitle: "5. Managing Implementation",
    title: "Section 5: Managing implementation",
    weightPct: 12.5,
    weightLabel: "~12.5%",
    colorVar: "var(--chart-5)",
    defaultOpen: false,
    groups: [
      {
        heading: "Implementation & Programmatic Access",
        topics: [
          {
            id: "s5-advise",
            title: "5.1 Advising dev & ops teams",
            detail: "Application and infrastructure deployment, API management best practices (Apigee vs. API Gateway), testing frameworks (load, unit, integration), data and system migration tooling (Migrate to Virtual Machines, Database Migration Service, Datastream), Gemini Cloud Assist.",
            deepDiveId: "delivery"
          },
          {
            id: "s5-tooling",
            title: "5.2 Interacting with Google Cloud programmatically",
            detail: "Cloud Shell Editor and Terminal, Cloud Code, Google Cloud SDK (gcloud, gsutil, bq), emulators (Bigtable, Spanner, Pub/Sub, Firestore), Infrastructure as Code (Terraform), Google API access best practices and client libraries.",
            deepDiveId: "provisioning"
          }
        ]
      }
    ]
  },
  {
    id: "section-6",
    shortTitle: "6. Operations Excellence",
    title: "Section 6: Ensuring solution and operations excellence",
    weightPct: 12.5,
    weightLabel: "~12.5%",
    colorVar: "var(--chart-6)",
    defaultOpen: false,
    groups: [
      {
        heading: "Operational Excellence, Observability & Reliability",
        topics: [
          {
            id: "s6-waf",
            title: "6.1 Well-Architected Framework (Operational Excellence)",
            detail: "Principles and recommendations of the operational excellence pillar: operational readiness, incident management, resource optimization, automation, continuous improvement.",
            deepDiveId: "sre"
          },
          {
            id: "s6-sre",
            title: "6.2 Observability",
            detail: "Monitoring and logging (Cloud Monitoring, Cloud Logging sinks/exclusions), profiling and benchmarking (Cloud Trace, Cloud Profiler), Error Reporting, alerting strategies; SLIs, SLOs, SLAs and error budgets.",
            deepDiveId: "sre"
          },
          {
            id: "s6-release",
            title: "6.3 Deployment & release management",
            detail: "Release strategies, promotion between environments, rollback planning, progressive delivery with Cloud Deploy.",
            deepDiveId: "delivery"
          },
          {
            id: "s6-scale",
            title: "6.4 Supporting deployed solutions",
            detail: "Adopting managed services to minimize toil, capacity planning, autoscaling tuning, automated alerting and remediation, blameless postmortems, working with Google Cloud Customer Care.",
            deepDiveId: "operations"
          },
          {
            id: "s6-quality",
            title: "6.5 Evaluating quality control measures",
            detail: "Quality gates in CI/CD, test coverage and validation, SLO compliance reviews, post-release verification.",
            deepDiveId: "operations"
          },
          {
            id: "s6-reliability",
            title: "6.6 Reliability in production",
            detail: "Chaos engineering, penetration testing, load testing.",
            deepDiveId: "operations"
          }
        ]
      }
    ]
  }
];
