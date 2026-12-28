// 16 exam-style MCQs anchored to the four official v6.1 PCA case studies.
// Plain text only: avoid < or > characters in data strings.

export const CASE_STUDY_QUESTIONS = [
  // --- Altostrat Media (4) ---
  {
    caseStudy: "Altostrat Media",
    section: "section-1",
    domain: "Altostrat Media • Storage & Existing Estate",
    prompt: "Altostrat Media already stores a massive audio and video library in Cloud Storage and runs analytics in BigQuery. To reduce storage costs across millions of media assets with unpredictable viewing patterns while maintaining high availability, what should you recommend?",
    options: [
      "Move all of the media to Archive storage, because most objects are rarely watched",
      "Add a lifecycle rule that moves every object to Coldline 30 days after upload",
      "Enable Autoclass on the existing Cloud Storage buckets",
      "Copy the most popular media to Filestore and delete it from Cloud Storage"
    ],
    answer: 2,
    rationale: "Altostrat Media's case study stresses extending its existing Cloud Storage estate while cutting storage costs and keeping media highly available. Autoclass automatically moves unaccessed objects to colder storage classes when access patterns are unpredictable, without retrieval or early-deletion fees outside enablement."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-3",
    domain: "Altostrat Media • Responsible & Auditable AI",
    prompt: "Altostrat Media is adding 24/7 generative AI chatbots, content summarization, and inappropriate-content filtering. Leadership requires AI outputs to be auditable, explainable, and protected against harmful inputs or unsafe responses. Which architecture aligns with these constraints?",
    options: [
      "Self-hosted open models on GKE, with prompts filtered by a list of banned keywords",
      "Gemini on Agent Platform with Model Armor, model evaluation and audit logs",
      "A larger Gemini model with a system prompt that tells it to refuse harmful requests",
      "Gemini behind Cloud Armor, with WAF rules that inspect prompts and responses"
    ],
    answer: 1,
    rationale: "Altostrat Media requires auditable, explainable AI plus harmful-content filtering. Gemini on Agent Platform paired with Model Armor and safety settings filters unsafe prompts/responses, while model evaluations and Cloud Audit Logs provide auditability and traceability."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-4",
    domain: "Altostrat Media • Hybrid Kubernetes & CI/CD",
    prompt: "Altostrat Media operates Kubernetes clusters both on-premises and in Google Cloud (GKE) and needs centralized CI/CD for containerized applications with controlled promotions. Which combination fits best?",
    options: [
      "GKE fleets, with Cloud Build and Cloud Deploy as the shared pipeline",
      "A separate Jenkins server for each cluster, all reading from the same Git repository",
      "Cloud Run for every workload, with the on-premises clusters shut down first",
      "Kubernetes CronJobs in each cluster that pull the latest image tag every night"
    ],
    answer: 0,
    rationale: "GKE fleets unify management, policy, and config across on-premises and Google Cloud Kubernetes clusters, while Cloud Build + Cloud Deploy provides centralized CI/CD with approval gates and progressive rollouts."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-2",
    domain: "Altostrat Media • Hybrid Ingestion Link",
    prompt: "While migrating on-premises media ingestion and archival pipelines to Google Cloud, Altostrat Media needs a fast, reliable, private network connection from its media studio to Cloud Storage. What should you provision?",
    options: [
      "HA VPN over the studio's existing internet line, with no other private link",
      "Storage Transfer Service over the public internet, using TLS for encryption",
      "A Transfer Appliance shipped to Google every week with the new recordings",
      "Cloud Interconnect, with HA VPN as the backup path"
    ],
    answer: 3,
    rationale: "High-volume media ingestion requires predictable throughput and low latency. Cloud Interconnect provides private high-bandwidth connectivity to Google Cloud, and pairing it with HA Cloud VPN provides resilient failover."
  },

  // --- Cymbal Retail (4) ---
  {
    caseStudy: "Cymbal Retail",
    section: "section-2",
    domain: "Cymbal Retail • Catalog Enrichment & Human Review",
    prompt: "Cymbal Retail wants to generate product descriptions and image variations for a rapidly growing online catalog from supplier inputs, while strictly preventing unverified AI output from going live automatically. Which workflow satisfies all constraints?",
    options: [
      "Generate text and images with Gemini models, publish them at once, and fix any errors shoppers report",
      "Generate drafts with Gemini models, then publish them only after a person approves",
      "Generate drafts with Gemini models, then have a second model approve and publish them",
      "Have staff write all of the descriptions, and use the Vision API to check the images"
    ],
    answer: 1,
    rationale: "Cymbal Retail explicitly requires human-in-the-loop review before publishing AI-generated catalog content (and note the trap: Cymbal Retail is strictly online-only with no brick-and-mortar stores or POS)."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-1",
    domain: "Cymbal Retail • Conversational Product Discovery",
    prompt: "Cymbal Retail's shoppers struggle to find products with keyword search, driving lower conversion and higher returns. Which managed Google Cloud solution directly addresses natural-language product discovery at catalog scale?",
    options: [
      "BigQuery full-text search over an exported copy of the catalog",
      "Cloud SQL with a full-text index on product names and descriptions",
      "AI Commerce Search connected to the storefront",
      "A Dialogflow bot with one intent for each product category"
    ],
    answer: 2,
    rationale: "AI Commerce Search (formerly Vertex AI Search for commerce) provides semantic, natural-language retail product discovery, ranking, and conversational recommendations designed to scale with large e-commerce catalogs."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-5",
    domain: "Cymbal Retail • Call Center & Data Center Exit",
    prompt: "Cymbal Retail wants to reduce call-center staffing costs caused by agents manually entering IVR orders AND exit on-premises data-center hosting for MySQL and SQL Server databases with minimal downtime. Which services fit?",
    options: [
      "Conversational Agents for the calls, and Database Migration Service for the databases",
      "Speech-to-Text transcripts for the agents, and Storage Transfer Service for the databases",
      "More IVR menu options for the calls, and a weekend export and import for the databases",
      "Gemini Enterprise for the agents, and Transfer Appliance for the live databases"
    ],
    answer: 0,
    rationale: "Conversational Agents automate IVR and customer self-service to lower call-center costs, while Database Migration Service (DMS) performs near-zero-downtime migrations from on-premises MySQL and SQL Server into Cloud SQL."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-6",
    domain: "Cymbal Retail • Unified Observability",
    prompt: "Cymbal Retail currently monitors systems across Grafana, Nagios and Elastic, and uses brittle SFTP batch scripts for supplier feeds. When consolidating onto Google Cloud while keeping compliance over customer data, what should you recommend?",
    options: [
      "Keep Grafana, Nagios and Elastic as they are, and move only the SFTP server to Compute Engine",
      "Export all metrics to BigQuery for daily reports, and have suppliers email their files",
      "Run one large Nagios VM per region, and replace SFTP with a shared Filestore volume",
      "Use Cloud Monitoring and Cloud Logging for telemetry, and Cloud Storage with Dataflow for feeds"
    ],
    answer: 3,
    rationale: "Consolidating Nagios/Elastic/Grafana sprawl into Cloud Monitoring and Cloud Logging provides proactive SLO alerting and unified visibility, while replacing brittle SFTP scripts with Cloud Storage + Storage Transfer Service + Dataflow scales reliably."
  },

  // --- EHR Healthcare (4) ---
  {
    caseStudy: "EHR Healthcare",
    section: "section-2",
    domain: "EHR Healthcare • Hybrid Legacy Constraints",
    prompt: "EHR Healthcare has an expiring colocation lease and is moving customer-facing containerized apps to Google Cloud, but legacy insurance provider integrations must remain on-premises for several years. Which connectivity and container architecture fits?",
    options: [
      "Migrate the insurer integrations to Cloud Run first, then move the containerized apps to GKE afterwards",
      "Connect over the public internet with TLS, and run separate tooling for each Kubernetes cluster",
      "Connect with Cloud Interconnect plus HA VPN backup, and manage clusters as GKE fleets",
      "Extend the colocation lease, and run every app there until the integrations are retired"
    ],
    answer: 2,
    rationale: "EHR Healthcare explicitly states that legacy insurer integrations stay on-premises for years and requires a fast, secure hybrid link plus consistent management across container environments (GKE fleets). Note the trap: EHR targets 99.9% availability, so avoid over-engineering to 99.999%."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-1",
    domain: "EHR Healthcare • Appropriate Availability Target",
    prompt: "EHR Healthcare requires at least 99.9% availability for customer-facing EHR web applications while lowering administrative and hosting costs. Which database and compute posture meets 99.9% without over-engineering?",
    options: [
      "One zonal GKE cluster and a zonal Cloud SQL instance with daily backups",
      "A regional GKE cluster and Cloud SQL with regional high availability",
      "GKE clusters in three regions and a multi-region Spanner instance",
      "A managed instance group in one zone and self-managed MySQL on VMs"
    ],
    answer: 1,
    rationale: "Regional multi-zone GKE and Cloud SQL Regional HA deliver ≥99.9% availability against zonal failures at reasonable cost. Active-active multi-region Spanner would over-engineer beyond EHR's stated 99.9% requirement."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-3",
    domain: "EHR Healthcare • Identity & HIPAA Compliance",
    prompt: "EHR Healthcare manages users in Microsoft Active Directory and handles regulated patient health records (PHI). How should you integrate staff identity and enforce HIPAA compliance on Google Cloud?",
    options: [
      "Create a Google Account for each user by hand, and encrypt all PHI with default keys",
      "Sync Active Directory passwords into Firestore, and restrict access with firewall rules",
      "Federate Active Directory with Cloud Identity, and rely on the default audit log settings",
      "Federate Active Directory with Cloud Identity, sign a BAA, and enable Data Access logs"
    ],
    answer: 3,
    rationale: "Cloud Identity + Directory Sync / SAML federation connects EHR's existing Microsoft Active Directory as the single source of truth. HIPAA requires a BAA with Google and audit controls over PHI access. Data Access logs help meet the audit need and are off by default for Cloud Storage. VPC Service Controls and CMEK are useful extra safeguards, not HIPAA requirements."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-6",
    domain: "EHR Healthcare • Proactive Alerting",
    prompt: "EHR Healthcare's engineers currently ignore noisy email alerts from open-source monitoring tools, causing delayed incident response. How should you fix alerting as part of the migration?",
    options: [
      "Define SLOs, page the on-call engineer on fast error-budget burn, and centralize logs",
      "Send the same alerts to a chat channel instead of email, so that more people see them",
      "Raise every alert threshold by 50% so that engineers receive fewer emails each day",
      "Create a dashboard of all metrics, and ask engineers to check it twice in each shift"
    ],
    answer: 0,
    rationale: "Replacing noisy threshold emails with Cloud Monitoring SLO burn-rate alerts surfaces real customer-impacting degradation early, solving alert fatigue while meeting EHR's proactive visibility goal."
  },

  // --- KnightMotives Automotive (4) ---
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-3",
    domain: "KnightMotives • EU Residency & Post-Breach Security",
    prompt: "After past data breaches, KnightMotives Automotive must prioritize security across all new systems AND comply with strict EU data protection rules. Which controls enforce these requirements?",
    options: [
      "CMEK on all buckets, default regions for new projects, and a yearly penetration test",
      "Location constraints, VPC Service Controls and de-identification of personal data",
      "Multi-region EU and US storage, IAM groups for each team, and VPC Flow Logs",
      "Cloud Armor on every load balancer, Shielded VMs, and audit logs kept for 30 days"
    ],
    answer: 1,
    rationale: "KnightMotives explicitly calls out EU data protection compliance and security-first posture after past breaches. Assured Workloads + resource location Org Policies lock data to EU regions, VPC-SC prevents exfiltration, and Sensitive Data Protection handles PII."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-1",
    domain: "KnightMotives • Data Monetization Platform",
    prompt: "KnightMotives Automotive wants to monetize siloed vehicle and supply-chain data with partners to fund new technology, while protecting driver privacy and complying with EU regulations. Which architecture fits?",
    options: [
      "Give each partner a read-only service account on the bucket that holds the raw vehicle data",
      "Export the raw tables to CSV files each week, and send partners signed URLs to them",
      "De-identify the data on its way into BigQuery, then share it with BigQuery sharing",
      "Copy the raw data into one Cloud SQL database per partner, encrypted with their own key"
    ],
    answer: 2,
    rationale: "BigQuery + BigQuery Sharing (Analytics Hub) enables governed data monetization without copying raw tables, while Sensitive Data Protection de-identifies driver PII before external sharing."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-2",
    domain: "KnightMotives • Autonomous ML & Hybrid Connectivity",
    prompt: "KnightMotives Automotive needs large-scale autonomous-driving ML training and simulation alongside reliable connectivity to manufacturing plants and rural vehicles—without forcing dealers to buy expensive new hardware. What should you recommend?",
    options: [
      "Train on GPUs in each plant, sync results nightly, and give dealers new edge servers",
      "Train on Cloud Run functions, link the plants with Cloud NAT, and give dealers thin clients",
      "Train on Spot E2 VMs, link the plants with VPC peering, and give dealers a desktop app",
      "Train on AI Hypercomputer, link the plants with Interconnect, and give dealers web apps"
    ],
    answer: 3,
    rationale: "AI Hypercomputer + Agent Platform Pipelines handles large-scale autonomous-driving ML training, Cloud Interconnect + Network Connectivity Center connects plants reliably, and browser-based Cloud Run/App LB dealer tools respect the zero-hardware-budget constraint."
  },
  {
    caseStudy: "KnightMotives Automotive",
    section: "section-4",
    domain: "KnightMotives • Gradual Legacy Modernization",
    prompt: "KnightMotives Automotive runs an outdated mainframe supply-chain and ERP system alongside fragmented in-vehicle codebases. How should they modernize the mainframe and ERP over their 5-year transformation?",
    options: [
      "Move one capability at a time behind an API layer, replicating data as each one moves",
      "Rewrite both systems in parallel, then switch over during one planned weekend outage",
      "Rehost the mainframe on Compute Engine VMs first, and then refactor it in place there",
      "Keep the mainframe as it is, and give each new application a nightly file export"
    ],
    answer: 0,
    rationale: "Mainframes cannot be lifted directly onto x86 VMs and a big-bang rewrite of core ERP/supply-chain carries extreme business risk. Incremental Strangler Fig extraction behind APIs/event streams delivers steady value safely."
  }
];
