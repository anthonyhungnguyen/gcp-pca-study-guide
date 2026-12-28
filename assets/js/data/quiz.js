export const PRACTICE_QUESTIONS = [
  {
    section: "section-1",
    domain: "Section 1 • Databases",
    prompt: "A global retailer needs a globally distributed transactional database for real-time inventory across North America, Europe, and Asia with strict external consistency, SQL semantics, and 99.999% availability. Which database should you recommend?",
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
    section: "section-2",
    domain: "Section 2 • Hybrid Networking",
    prompt: "A healthcare SaaS provider is migrating latency-sensitive workloads from an on-premises colocation facility to Google Cloud. They require a dedicated 10 Gbps private connection with a 99.99% SLA and cannot send PHI traffic over the public internet. What should you provision?",
    options: [
      "One Cloud VPN tunnel to a Cloud Router, with static routes as the backup path",
      "HA VPN with two tunnels to a peer gateway, encrypted with IPsec over the internet",
      "Dedicated Interconnect: 4 connections across 2 metros and 2 edge availability domains",
      "Dedicated Interconnect: 2 connections in 1 metro, in different edge availability domains"
    ],
    answer: 2,
    rationale: "Dedicated Interconnect provides 10/100 Gbps private connectivity at Google colocation facilities. Achieving the 99.99% SLA requires 4 connections across 2 edge availability domains in 2 distinct metro areas."
  },
  {
    section: "section-3",
    domain: "Section 3 • Perimeter & AI Security",
    prompt: "A financial services team stores sensitive PII in Cloud Storage and BigQuery and exposes a Vertex AI Gemini RAG application. You need to prevent compromised credentials from exfiltrating data to external GCP projects AND protect the LLM endpoint against prompt injection. Which combination should you deploy?",
    options: [
      "VPC Service Controls, Model Armor and Sensitive Data Protection",
      "Cloud Armor, Identity-Aware Proxy and customer-managed encryption keys",
      "VPC Flow Logs, an external IP organization policy and Secret Manager",
      "Egress firewall rules, IAM Conditions and Security Command Center"
    ],
    answer: 0,
    rationale: "VPC Service Controls builds a service-level perimeter preventing data exfiltration from Cloud Storage/BigQuery to unauthorized projects, Cloud DLP redacts/tokenizes PII, and Model Armor protects Gemini endpoints from prompt injection and unsafe responses."
  },
  {
    section: "section-1",
    domain: "Section 1 • Telemetry Pipeline",
    prompt: "A connected-vehicle platform ingests millions of vehicle sensor events per second globally, requiring sub-10ms time-series lookups for live fleet diagnostics alongside petabyte-scale SQL analytics for R&D. Which pipeline fits best?",
    options: [
      "Pub/Sub → Cloud Run → Cloud SQL, with read replicas serving the analytics queries",
      "Pub/Sub → Dataflow → Bigtable for live lookups and BigQuery for analytics",
      "Pub/Sub → Dataflow → BigQuery for both needs",
      "Datastream → Cloud Storage → Spanner for both the live lookups and analytics"
    ],
    answer: 1,
    rationale: "Pub/Sub buffers massive streaming ingestion, Dataflow performs streaming transformations/fan-out, Bigtable handles high-throughput sub-10ms time-series lookups, and BigQuery serves petabyte-scale SQL analytics."
  },
  {
    section: "section-3",
    domain: "Section 3 • Identity & Keyless Auth",
    prompt: "Your CI/CD pipelines run in GitHub Actions and must deploy Terraform infrastructure to Google Cloud without storing long-lived JSON service account keys. What is the recommended approach?",
    options: [
      "Store the service account JSON key in Secret Manager and have the workflow read it at run time",
      "Store the service account JSON key as an encrypted GitHub secret and rotate it every 90 days",
      "Use Workload Identity Federation to impersonate a least-privilege service account",
      "Run the workflow on a Compute Engine VM that uses the default service account"
    ],
    answer: 2,
    rationale: "Workload Identity Federation exchanges external OIDC tokens (e.g., from GitHub Actions) for short-lived Google Cloud credentials via service account impersonation, eliminating static JSON keys."
  },
  {
    section: "section-1",
    domain: "Section 1 • Compute & Media",
    prompt: "A media company processes unpredictable bursts of non-urgent 4K video transcoding jobs that can safely be checkpointed and restarted, and wants to minimize compute spend and cluster management overhead. Which architecture is most cost-effective?",
    options: [
      "Cloud Batch using Spot VMs with checkpointing to Cloud Storage",
      "Always-on Compute Engine n2-standard-32 instances without preemptible pricing",
      "GKE Standard with static dedicated GPU node pools running 24/7",
      "One Cloud Run function invocation per video, with no checkpointing"
    ],
    answer: 0,
    rationale: "Cloud Batch natively provisions and tears down compute per job and supports Spot VMs (up to ~60–91% savings) for fault-tolerant batch workloads like media transcoding."
  },
  {
    section: "section-4",
    domain: "Section 4 & 5 • Deployment & Implementation",
    prompt: "During a major API rollout on GKE, you want automated progressive delivery (10% → 50% → 100% canary traffic shift) with built-in approval gates and minimal custom scripting. Which Google Cloud service should you use?",
    options: [
      "Cloud Build with a custom script that patches Service weights",
      "Cloud Deploy with a canary deployment strategy",
      "Managed instance group rolling updates with a max surge",
      "Config Sync applying changes from Git"
    ],
    answer: 1,
    rationale: "Cloud Deploy provides managed continuous delivery to GKE and Cloud Run with built-in promotion, approval gates, and canary/progressive rollout strategies."
  },
  {
    section: "section-6",
    domain: "Section 6 • Operations Excellence & SRE",
    prompt: "An e-commerce service has an availability SLO of 99.9% over a rolling 28-day window. After a bad release consumes 100% of the monthly error budget in the first week, what should the SRE and product teams do according to SRE best practices?",
    options: [
      "Lower the SLO to 99% for the rest of the window so that the service is compliant again",
      "Keep releasing as planned, because the budget resets at the start of the next window",
      "Pause non-critical releases and put reliability work first until the budget recovers",
      "Double the number of replicas and carry on with the current release schedule"
    ],
    answer: 2,
    rationale: "Error budgets align velocity and reliability: when the error budget is exhausted, feature launches pause (except urgent reliability/security fixes) while engineering invests in stability."
  },
  {
    section: "section-2",
    domain: "Section 2.2 • Storage Provisioning",
    prompt: "A media archive uses a dual-region Cloud Storage bucket spanning two European regions. Business continuity requires a guaranteed 15-minute RPO for newly uploaded objects across both regions. What must you enable?",
    options: [
      "Standard multi-region storage without replication settings",
      "Autoclass on a single-region bucket",
      "Weekly Storage Transfer Service jobs to Archive class",
      "Turbo Replication on the dual-region bucket"
    ],
    answer: 3,
    rationale: "Default async cross-region replication has no formal RPO SLA. Turbo Replication on a dual-region bucket targets a 15-minute RPO across the two paired regions."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Compute & OS Patching",
    prompt: "You manage 400 Linux and Windows Compute Engine VMs across multiple projects and need automated OS patch schedules, software inventory reporting, and OS configuration enforcement without installing custom Ansible servers. What should you use?",
    options: [
      "Manual SSH loops from Cloud Shell every Friday night",
      "VM Manager (OS Config API) across your projects",
      "Cloud Armor WAF rules",
      "Cloud Trace sampling"
    ],
    answer: 1,
    rationale: "VM Manager (OS Config) is Google Cloud's native agent-backed suite for OS patch management, package inventory, and OS policies across Compute Engine fleets."
  },
  {
    section: "section-2",
    domain: "Section 2.4 • MLOps & Serverless Triggers",
    prompt: "Whenever partner labs upload new radiology training datasets into a Cloud Storage bucket, you want to automatically validate the schema and launch an Agent Platform Pipeline run with zero idle compute cost between uploads. What triggers the pipeline?",
    options: [
      "A Cloud Scheduler job that starts the pipeline every 5 minutes, whether or not files arrived",
      "A small Compute Engine VM that polls the bucket and submits the pipeline job",
      "A Cloud Storage event that invokes a Cloud Run function to submit the pipeline",
      "A Dataflow streaming job that watches the bucket and submits the pipeline job"
    ],
    answer: 2,
    rationale: "Eventarc + Cloud Run functions react to Cloud Storage object-finalize events serverless-style and trigger Agent Platform Pipelines with zero idle cost."
  },
  {
    section: "section-2",
    domain: "Section 2.5 • Gemini Enterprise & Open Models",
    prompt: "Employees across legal, HR and engineering need an internal AI workspace to query Google Drive docs, PDFs and slides with source-cited answers, while an ML team must separately host Llama open weights on dedicated infrastructure. Which pairing fits?",
    options: [
      "Agent Search for the employees, and the prebuilt Gemini API for the open model",
      "A Gemini model tuned on the documents for employees, and Cloud Run functions for the open model",
      "BigQuery ML for the employees, and Document AI custom processors for the open model",
      "NotebookLM Enterprise for the employees, and Model Garden for the open model"
    ],
    answer: 3,
    rationale: "Gemini Enterprise (including NotebookLM Enterprise) delivers grounded, cited enterprise knowledge search for employees, while Model Garden is the catalog to deploy and serve open/partner models like Llama."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • IAM & Organization Policies",
    prompt: "A project team accidentally spun up VMs with public IP addresses and created downloadable service account JSON keys despite security guidelines. How do you enforce a hard guardrail across the entire Organization that Project Owners cannot override?",
    options: [
      "Set Organization Policy constraints on external IPs and key creation at the organization node",
      "Remove the Compute Admin role from every project team and review it each quarter",
      "Alert on Admin Activity audit logs and have a function delete non-compliant VMs and keys",
      "Create a hierarchical firewall policy that denies ingress to all external IP addresses"
    ],
    answer: 0,
    rationale: "Organization Policies enforce centralized resource restrictions downward across Folders and Projects, and Project Owners cannot override them."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Compliance & Auditing",
    prompt: "During a PCI-DSS audit, an assessor asks how you ensure credit card PANs never enter BigQuery analytics tables raw AND how you monitor configuration or IAM changes across all projects for over a year. Which combination satisfies both?",
    options: [
      "CMEK encryption on the BigQuery datasets, plus Data Access logs kept for 30 days",
      "Column-level security on the raw PAN column, plus VPC Flow Logs exported to BigQuery",
      "VPC Service Controls around BigQuery, plus Access Transparency logs for every project",
      "Sensitive Data Protection in the ingestion pipeline, plus Admin Activity audit logs"
    ],
    answer: 3,
    rationale: "Sensitive Data Protection redacts or tokenizes PCI PANs before analytical storage, while Admin Activity Audit Logs are always on, free, and retained for 400 days (and exportable for multi-year retention)."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Service Catalog & Provisioning",
    prompt: "Your platform team wants application developers to self-serve pre-approved, security-compliant GKE namespaces and Cloud SQL instances without giving every developer raw Terraform Organization Admin rights. What should you publish?",
    options: [
      "A wiki page with sample Terraform that each team copies and adapts for its own project",
      "Vetted Terraform modules published through Service Catalog",
      "The Project Creator role for each developer, with a monthly security review",
      "A ticket queue in which the platform team builds each environment by hand"
    ],
    answer: 1,
    rationale: "Service Catalog (paired with Infrastructure Manager / Terraform templates) lets platform teams offer governed, reusable, least-privilege self-service provisioning."
  },
  {
    section: "section-4",
    domain: "Section 4.1 • Troubleshooting & Root Cause Analysis",
    prompt: "After a production deployment causes intermittent 502 errors, you want to reduce mean time to resolution (MTTR) in future incidents by standardizing root cause analysis and validation across engineering teams. What combination fits Google Cloud SRE & process best practices?",
    options: [
      "Require a director to approve every deployment, and record the approvals in a shared change log",
      "Name the engineer responsible in each incident report, and add more manual regression testing",
      "Run blameless postmortems, add automated canary gates, and trace failing requests",
      "Increase log retention to one year, and page the whole engineering team for each 5xx error"
    ],
    answer: 2,
    rationale: "Blameless postmortems convert failures into automated CI/CD checks and runbook improvements, while Gemini Cloud Assist Investigations and Cloud Trace speed up root cause analysis."
  },
  {
    section: "section-4",
    domain: "Section 4.2 • Business & Change Management",
    prompt: "A retail company transitioning from 3-year hardware CapEx cycles to cloud OpEx sees engineering velocity stall because teams fear breaking production and lack Terraform skills. What organizational step resolves this best?",
    options: [
      "Pause the migration until every engineer has passed a Google Cloud certification exam",
      "Have a central team make every infrastructure change on behalf of the product teams",
      "Require finance approval for each new resource so that spending stays predictable",
      "Create a Cloud Center of Excellence that offers templates, training and FinOps budgets"
    ],
    answer: 3,
    rationale: "A CCoE accelerates safe adoption by packaging security/network guardrails into reusable IaC templates, closing skills gaps, and establishing clear OpEx FinOps ownership."
  },
  {
    section: "section-5",
    domain: "Section 5.1 • API Management",
    prompt: "An enterprise wants to expose internal billing microservices to external third-party partners with usage-based API monetization, OAuth2 mediation, rate quotas, and a self-service developer portal. Which service should sit in front of the APIs?",
    options: [
      "Apigee API Management",
      "Cloud Armor alone",
      "Cloud NAT",
      "Internal Passthrough Network Load Balancer"
    ],
    answer: 0,
    rationale: "Apigee provides full enterprise API lifecycle management including developer portals, monetization, rate limiting, and OAuth/JWT transformation—far beyond API Gateway's lightweight proxy."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Developer Inner Loop & Tooling",
    prompt: "An engineering team builds microservices targeting Cloud Run and GKE and wants live container debugging inside VS Code / IntelliJ plus a browser-based emergency admin shell that already has gcloud, bq and kubectl installed. Which tools fit?",
    options: [
      "Cloud Profiler inside the IDE, and Cloud Workstations as the pre-authenticated shell",
      "Cloud Code inside the IDE, and Cloud Shell as the browser terminal",
      "Cloud Trace inside the IDE, and a bastion VM with the tools installed by a startup script",
      "Skaffold on each laptop, and Identity-Aware Proxy as the browser terminal"
    ],
    answer: 1,
    rationale: "Cloud Code integrates GKE and Cloud Run debugging/skaffold workflows into local IDEs, while Cloud Shell provides an ephemeral pre-authenticated cloud terminal with gcloud, bq, and kubectl."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Programmatic Tooling & APIs",
    prompt: "A backend microservice calls a Google Cloud API heavily during peak traffic and occasionally receives HTTP 429 Too Many Requests and 503 Service Unavailable responses. What client-side implementation best practice prevents cascading retries?",
    options: [
      "Retry straight away up to ten times, then return the error to the user",
      "Retry every client after the same fixed 5-second delay until it succeeds",
      "Use the client libraries with exponential backoff and jitter",
      "Split the calls across several service accounts to raise the quota"
    ],
    answer: 2,
    rationale: "Truncated exponential backoff with jitter spreads retries out instead of creating a thundering herd against rate-limited APIs, and official client libraries handle ADC authentication cleanly."
  },
  {
    section: "section-6",
    domain: "Section 6.4 • Capacity & Support Readiness",
    prompt: "Eight weeks before a televised global sports event expected to drive 15x normal API traffic, what should the cloud architect do to prevent hard capacity ceilings and ensure 15-minute incident escalation?",
    options: [
      "Rely on autoscaling, and open a Standard Support case if a quota error appears",
      "Buy committed use discounts for 15x capacity, since commitments also raise quotas",
      "Move the API to a second region, and ask for quota during the first traffic peak",
      "Raise quotas early, run load tests at 15x, and arrange Premium Support event coverage"
    ],
    answer: 3,
    rationale: "Quota increases take time and must be requested before launch; Premium Support's Event Management Service and TAM team align Google Cloud capacity and rapid 15-minute P1 escalation for major events. Event Management requests need 30 days' notice."
  },
  {
    section: "section-6",
    domain: "Section 6.5 & 6.6 • Quality Gates & Chaos Testing",
    prompt: "To prevent vulnerable containers or broken Terraform changes from reaching production AND to prove your multi-zone GKE service fails over cleanly, which two practices should you combine?",
    options: [
      "Automated quality gates in CI/CD, plus planned chaos experiments with abort limits",
      "Manual code review by two engineers, plus a yearly disaster recovery document review",
      "Nightly vulnerability scans in production, plus alerts when a zone becomes unavailable",
      "Unit tests on every commit, plus a load test at double traffic"
    ],
    answer: 0,
    rationale: "Quality gates catch defects and policy violations prior to production, while Chaos Engineering GameDays safely verify automated failover and alerting under controlled fault injection."
  }
];

export const FINOPS_QUESTIONS = [
  {
    domain: "FinOps Check 1",
    prompt: "Multiple teams run steady 24/7 N2 workloads across 12 GCP projects under one Cloud Billing account. Finance wants maximum Compute Engine savings, but engineers report several VMs are running at <15% CPU utilization. What should you do first?",
    options: [
      "Buy 3-year resource-based CUDs for the current vCPU count in each project",
      "Rightsize the VMs first, then buy CUDs with discount sharing turned on",
      "Migrate every VM to E2, so that they earn larger sustained use discounts",
      "Buy 3-year flexible CUDs now, then rightsize later"
    ],
    answer: 1,
    rationale: "Always rightsize before committing so you don't pay for idle capacity for 1–3 years. Enabling Discount Sharing lets Resource-based CUDs pool across all 12 projects. (Note: E2 is ineligible for SUDs.)"
  },
  {
    domain: "FinOps Check 2",
    prompt: "A director asks for automated department chargeback reports AND wants non-production sandboxes to automatically stop spending if monthly costs exceed $5,000. Which GCP setup satisfies both requirements?",
    options: [
      "A $5,000 budget, which stops the project automatically, plus the billing reports page",
      "Labels with billing export to BigQuery, plus a budget alert that triggers a function",
      "Separate billing accounts for each department, plus a $5,000 quota on each project",
      "Labels with billing export to BigQuery, plus a budget alert emailed to project owners"
    ],
    answer: 1,
    rationale: "A standard budget only sends alerts and Pub/Sub messages. Spend caps can pause usage, but only for one eligible service (such as the Gemini API or Cloud Run) in one project, and they do not stop Compute Engine or storage charges. Wiring the Pub/Sub notification to Cloud Run / Functions enforces the cap, while BigQuery billing export + labels powers chargeback."
  },
  {
    domain: "FinOps Check 3",
    prompt: "Your organization has a steady $40,000/month Compute Engine footprint, but over the next 3 years teams plan to modernize from N2 VMs to C3/N4 and shift workloads from us-central1 to europe-west1. Which commitment option maximizes savings without blocking modernization?",
    options: [
      "3-year Compute flexible CUDs that apply across VM families and regions",
      "3-year resource-based CUDs for N2 in us-central1, renewed at each move",
      "Sustained use discounts only, so there is no commitment to manage",
      "1-year resource-based CUDs for C3 in europe-west1, bought today"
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
      "Peering needs custom route export; turn it on for both peerings through Hub-VPC",
      "Peering is not transitive; peer App-VPC with DB-VPC, or use NCC or Shared VPC",
      "Peering blocks internal traffic by default; allow it with firewall rules in Hub-VPC",
      "Peering is limited to one region; turn on global dynamic routing in Hub-VPC"
    ],
    answer: 1,
    rationale: "VPC Network Peering is strictly non-transitive. For multi-spoke enterprise topologies, use Shared VPC (single Org), direct mesh peering (for small counts), or NCC hub-and-spoke."
  },
  {
    domain: "Networking Check 2",
    prompt: "Your on-premises data center has no presence in a Google colocation facility, yet compliance requires private 2 Gbps connectivity to Google Cloud without traversing the public internet. Which option fits?",
    options: [
      "Dedicated Interconnect with a 10 Gbps circuit",
      "HA VPN with two tunnels over the internet",
      "Partner Interconnect through a service provider",
      "Direct Peering with Google's edge network"
    ],
    answer: 2,
    rationale: "Partner Interconnect provides private L2/L3 links (50 Mbps–50 Gbps) through carrier partners when your facility cannot cross-connect directly at a Google colo."
  },
  {
    domain: "Networking Check 3",
    prompt: "Private GKE worker nodes have no external IP addresses, yet they need to pull images from Artifact Registry and write to Cloud Storage without traversing the public internet. What should you enable?",
    options: [
      "Private Google Access on the nodes' subnet",
      "Ephemeral external IPs on each of the nodes",
      "Cloud NAT with a reserved static external IP",
      "VPC Network Peering with the Google APIs network"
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
      "A VPC firewall rule that denies all egress traffic",
      "A VPC Service Controls perimeter around the project",
      "A Cloud Armor policy that blocks unknown IP addresses",
      "Data Access audit logs with an alert on large reads"
    ],
    answer: 1,
    rationale: "VPC Firewall rules only inspect VM-to-VM packet traffic, not Google Cloud API calls. VPC Service Controls enforces an API-layer perimeter preventing unauthorized cross-project exfiltration."
  },
  {
    domain: "Security Check 2",
    prompt: "Regulators require that encryption keys for Cloud Storage and BigQuery are stored in your existing external HSM outside Google Cloud and can be revoked instantly from on-premises. Which KMS option do you pick?",
    options: [
      "Google-managed encryption keys",
      "CMEK in Cloud KMS, protected by Cloud HSM",
      "Cloud External Key Manager (Cloud EKM)",
      "Customer-supplied encryption keys (CSEK)"
    ],
    answer: 2,
    rationale: "Cloud EKM integrates with supported external key management partners so keys remain outside Google Cloud under your direct custody and revocation control."
  },
  {
    domain: "Security Check 3",
    prompt: "How do you prevent unverified or vulnerable container images from ever being deployed to your production GKE cluster?",
    options: [
      "Binary Authorization that requires attestations from the build pipeline",
      "Artifact Analysis scans that email the team when they find a vulnerability",
      "Workload Identity Federation for GKE on every production namespace",
      "An IAM policy that lets only the CI service account push images"
    ],
    answer: 0,
    rationale: "Binary Authorization enforces deploy-time policy checks on GKE/Cloud Run, ensuring only signed, attested images passing vulnerability scans can run."
  }
];

export const DELIVERY_QUESTIONS = [
  {
    section: "section-5",
    domain: "Delivery Check 1",
    prompt: "You are moving 600 TB of genomic archives from an on-premises NAS to Cloud Storage. Your office WAN link is 100 Mbps and cannot be saturated for months. What is the fastest, safest approach?",
    options: [
      "Run a parallel gcloud storage copy over the WAN link at night",
      "Load the data onto Transfer Appliances and ship them",
      "Use Storage Transfer Service agents with a bandwidth cap",
      "Order a Dedicated Interconnect, then copy the data"
    ],
    answer: 1,
    rationale: "At 100 Mbps, 600 TB would take over a year over the wire. Google's rule of thumb: when online transfer takes >1 week, use Transfer Appliance."
  },
  {
    section: "section-5",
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
    section: "section-4",
    domain: "Delivery Check 3",
    prompt: "Your team wants a managed CI/CD deployment pipeline to GKE that promotes releases Dev → Staging → Prod with manual approval gates and 10% → 50% → 100% canary traffic shifts. Which tool should you choose?",
    options: [
      "Cloud Deploy",
      "Cloud Build",
      "Config Sync",
      "Cloud Scheduler"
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
      "Exclude every log from the _Default sink, and keep only the metrics",
      "Exclude debug logs, and route the audit logs to a Cloud Storage bucket",
      "Raise the _Default bucket's retention to 7 years for all of the logs",
      "Send all of the logs to BigQuery, and delete the debug rows each month"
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
      "Rewrite the VM workloads as Cloud Run services, and move PostgreSQL to Spanner",
      "Map dependencies in Migration Center, then rehost the VMs and move PostgreSQL with DMS",
      "Ship the VM disks and the live PostgreSQL database to Google on a Transfer Appliance",
      "Rebuild every server by hand on Compute Engine, then restore PostgreSQL from backup"
    ],
    answer: 1,
    rationale: "With an urgent 90-day lease expiry, refactoring risks missing the deadline. Assess dependencies with Migration Center, Lift-and-Shift VMs/DBs for a fast safe exit, and modernize in Phase 4 (Optimize)."
  },
  {
    domain: "Migration Check 2",
    prompt: "A bank wants to modernize a revenue-critical legacy monolith into Cloud Run microservices without risking a Big Bang outage. How should you architect the transition?",
    options: [
      "Rewrite everything first, then switch all users to the new services in one weekend",
      "Put a load balancer or Apigee in front, and move endpoints to Cloud Run one at a time",
      "Containerize the whole monolith, run it on Cloud Run, and treat the work as finished",
      "Mirror all traffic to both systems permanently, and compare the results every day"
    ],
    answer: 1,
    rationale: "The Strangler Fig pattern lets you extract and validate one bounded service at a time behind a routing proxy (External App LB or Apigee), minimizing blast radius and enabling instant per-route rollback."
  },
  {
    domain: "Migration Check 3",
    prompt: "You are cutting over a high-traffic web application's DNS from on-premises to Google Cloud Load Balancing during a 30-minute maintenance window and want rapid rollback if issues appear. Which cutover prep step is essential?",
    options: [
      "Raise the DNS TTL to 24 hours, so that resolvers keep a stable answer during the move",
      "Lower the DNS TTL 48 hours ahead, keep data in sync, and test the rollback path",
      "Change DNS first, then copy the database while users are on the new environment",
      "Lower the DNS TTL during the maintenance window, right before changing the record"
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
      "Cloud SQL regional HA in one region, with cross-region backups every hour",
      "Active-active services in several regions on multi-region Spanner",
      "A warm standby region with a Cloud SQL replica",
      "An active region, with Terraform ready to rebuild it in another region"
    ],
    answer: 1,
    rationale: "Cloud SQL Regional HA only survives a zone outage within one region. Achieving RPO = 0 and sub-minute RTO across a full region loss requires Active-Active multi-region routing (Anycast LB) and Cloud Spanner multi-region."
  },
  {
    domain: "Resilience Check 2",
    prompt: "An internal HR reporting portal has a strict low-budget requirement and can tolerate up to 4 hours of downtime (RTO) and 1 hour of data loss (RPO) during a rare regional disaster. Which DR pattern is most cost-effective?",
    options: [
      "Active-active GKE clusters in two regions behind a global load balancer",
      "A hot standby in a second region, sized the same as production",
      "A cold standby: backups to another region every 30 minutes, plus Terraform",
      "A warm standby with a cross-region replica and a small running MIG"
    ],
    answer: 2,
    rationale: "When RTO is hours and frequent backups can meet the RPO, Cold Standby (Backup & Restore with IaC automation) avoids paying for idle standby compute while easily meeting the recovery targets."
  },
  {
    domain: "Resilience Check 3",
    prompt: "A global e-commerce API on Cloud Run experiences predictable 9 AM traffic surges, occasional cold-start p99 latency spikes, and needs fast edge caching for product images. What combination solves all three?",
    options: [
      "A global load balancer with Cloud CDN, plus Cloud Run minimum instances",
      "A regional load balancer with Cloud Armor, plus Cloud Run maximum instances",
      "A global load balancer with Cloud NAT, plus a larger Cloud Run memory limit",
      "Cloud DNS geolocation routing, plus Cloud Run scaling down to zero"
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



