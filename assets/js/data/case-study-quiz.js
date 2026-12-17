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
      "Export all video files into Cloud SQL BLOB columns to save object storage fees",
      "Move the entire media library into Local SSDs attached to Compute Engine VMs",
      "Enable Autoclass on the existing Cloud Storage buckets instead of migrating objects out of Cloud Storage",
      "Set a lifecycle rule that permanently deletes every video after 30 days"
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
      "Run unmonitored open-source models on Spot VMs with logging disabled",
      "Use Gemini on Gemini Enterprise Agent Platform (Vertex AI) with Model Armor screening, safety filters, evaluation metrics and Cloud Audit Logs",
      "Replace all summarization with static regex rules inside Cloud Armor WAF",
      "Store user chat logs in a public Cloud Storage bucket without IAM"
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
      "GKE Enterprise fleets for unified multi-cluster governance plus Cloud Build and Cloud Deploy for centralized progressive delivery",
      "SSH into each on-premises and GKE node manually to run docker pull",
      "Rewrite every GKE workload into Cloud Run functions and delete the on-premises clusters immediately",
      "Use Transfer Appliance to ship container images weekly"
    ],
    answer: 0,
    rationale: "GKE Enterprise fleets unify management, policy, and config across on-premises and Google Cloud Kubernetes clusters, while Cloud Build + Cloud Deploy provides centralized CI/CD with approval gates and progressive rollouts."
  },
  {
    caseStudy: "Altostrat Media",
    section: "section-2",
    domain: "Altostrat Media • Hybrid Ingestion Link",
    prompt: "While migrating on-premises media ingestion and archival pipelines to Google Cloud, Altostrat Media needs a fast, reliable, private network connection from its media studio to Cloud Storage. What should you provision?",
    options: [
      "Route raw studio video uploads through Cloud NAT on a single-zone VM",
      "Expose Cloud Storage buckets publicly with allUsers Writer permissions",
      "Use Cloud Endpoints as a physical fiber link",
      "Cloud Interconnect (Dedicated or Partner) with HA Cloud VPN as an encrypted failover"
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
      "Auto-publish Gemini-generated descriptions straight into production MySQL with zero review",
      "Use Gemini for product text/attributes and Imagen for product image variations, publishing drafts to a staging state for mandatory human-in-the-loop review before going live",
      "Deploy point-of-sale kiosks in Cymbal Retail's physical stores to review catalog images",
      "Use Speech-to-Text to generate product photos"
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
      "Cloud DNS private forwarding zones",
      "Cloud SQL full-text LIKE queries on a single-zone instance",
      "Vertex AI Search for commerce (Agent Search) integrated with the online storefront",
      "Filestore NFS mounts exposed to shopper browsers"
    ],
    answer: 2,
    rationale: "Vertex AI Search for commerce (Agent Search) provides semantic, natural-language retail product discovery, ranking, and conversational recommendations designed to scale with large e-commerce catalogs."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-5",
    domain: "Cymbal Retail • Call Center & Data Center Exit",
    prompt: "Cymbal Retail wants to reduce call-center staffing costs caused by agents manually entering IVR orders AND exit on-premises data-center hosting for MySQL and SQL Server databases with minimal downtime. Which services fit?",
    options: [
      "Contact Center AI (Conversational Agents) to automate order/support flows, plus Database Migration Service (DMS) to migrate MySQL/SQL Server to Cloud SQL",
      "Replace call-center agents with Bigtable and move MySQL onto Local SSDs",
      "Keep all databases on-premises permanently and use Cloud Profiler for IVR routing",
      "Use Transfer Appliance to stream live checkout transactions"
    ],
    answer: 0,
    rationale: "Contact Center AI modernizes IVR and customer self-service to lower call-center costs, while Database Migration Service (DMS) performs near-zero-downtime migrations from on-premises MySQL and SQL Server into Cloud SQL."
  },
  {
    caseStudy: "Cymbal Retail",
    section: "section-6",
    domain: "Cymbal Retail • Unified Observability",
    prompt: "Cymbal Retail currently monitors systems across Grafana, Nagios and Elastic, and uses brittle SFTP batch scripts for supplier feeds. When consolidating onto Google Cloud while keeping compliance over customer data, what should you recommend?",
    options: [
      "Turn off all monitoring and rely on customer complaints to detect outages",
      "Allow suppliers to SSH directly into production Kubernetes nodes",
      "Disable Data Access logs and store customer PCI data in plaintext URLs",
      "Centralize metrics/logs/alerts in Cloud Monitoring (with Managed Service for Prometheus/Grafana integration) and Cloud Logging, and modernize SFTP batch ingestion via Cloud Storage + Storage Transfer Service + Dataflow"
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
      "Rewrite every legacy insurer integration inside Cloud Run functions before the lease expires",
      "Expose legacy on-premises insurer databases directly on the public internet without encryption",
      "Provision Dedicated or Partner Interconnect (with HA Cloud VPN backup) to reach on-premises insurer interfaces, and manage cloud + on-prem Kubernetes consistently with GKE Enterprise fleets",
      "Use Cloud Spanner multi-region for 99.999% SLA across five continents"
    ],
    answer: 2,
    rationale: "EHR Healthcare explicitly states that legacy insurer integrations stay on-premises for years and requires a fast, secure hybrid link plus consistent management across container environments (GKE Enterprise). Note the trap: EHR targets 99.9% availability, so avoid over-engineering to 99.999%."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-1",
    domain: "EHR Healthcare • Appropriate Availability Target",
    prompt: "EHR Healthcare requires at least 99.9% availability for customer-facing EHR web applications while lowering administrative and hosting costs. Which database and compute posture meets 99.9% without over-engineering?",
    options: [
      "Single-zone unmanaged Compute Engine VMs with manual nightly tarballs",
      "Regional GKE clusters spanning multiple zones in one region + Cloud SQL Regional HA (multi-zone) with automated backups",
      "Active-active 5-region Cloud Spanner deployment with custom synchronous hardware appliances",
      "Ephemeral Spot VMs with Local SSDs for patient medical records"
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
      "Recreate duplicate passwords manually in IAM for every nurse and doctor",
      "Grant Basic Editor to all healthcare tenants in one shared project",
      "Rely on default Cloud Audit Logs alone without enabling Data Access logs on Cloud Storage",
      "Federate Microsoft Active Directory with Cloud Identity (Google Cloud Directory Sync), sign a Google BAA, enforce CMEK/VPC-SC, and turn on Data Access Audit Logs"
    ],
    answer: 3,
    rationale: "Cloud Identity + Directory Sync / SAML federation connects EHR's existing Microsoft Active Directory as the single source of truth. HIPAA requires signing Google's BAA, protecting PHI with VPC-SC and CMEK, and explicitly enabling Data Access Audit Logs (off by default for Cloud Storage)."
  },
  {
    caseStudy: "EHR Healthcare",
    section: "section-6",
    domain: "EHR Healthcare • Proactive Alerting",
    prompt: "EHR Healthcare's engineers currently ignore noisy email alerts from open-source monitoring tools, causing delayed incident response. How should you fix alerting as part of the migration?",
    options: [
      "Define SLIs/SLOs in Cloud Monitoring, alert on multi-window error-budget burn rate routed to on-call PagerDuty/Slack channels, and centralize logs in Cloud Logging",
      "Send an email for every 1-second CPU spike above 50% on every container",
      "Turn off all alerting policies so engineers are never disturbed",
      "Check Cloud Trace manually once a quarter"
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
      "Store EU customer telemetry in US multi-region buckets and disable audit logs",
      "Enforce EU region constraints via Organization Policies (gcp.resourceLocations) + Assured Workloads, apply VPC Service Controls + Security Command Center, and de-identify PII with Sensitive Data Protection",
      "Export static JSON service account keys to every car dealership PC",
      "Use Default VPC firewall rules with 0.0.0.0/0 SSH open for plant troubleshooting"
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
      "Give external partners direct Owner IAM access to raw vehicle telemetry Cloud Storage buckets",
      "Email unredacted CSV dumps from the mainframe ERP to buyers weekly",
      "Ingest events via Pub/Sub → Dataflow into BigQuery, de-identify sensitive PII with Sensitive Data Protection (Cloud DLP), and share curated datasets safely via BigQuery Sharing (Analytics Hub)",
      "Store all historical fleet analytics in Memorystore Redis"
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
      "Require every rural dealership to purchase a dedicated rack of on-premises NVIDIA servers",
      "Train autonomous-driving vision models inside Cloud Run functions with 15-minute timeouts",
      "Use Cloud NAT alone as the WAN link between manufacturing plants",
      "Run autonomous-driving training on AI Hypercomputer (GPUs/TPUs with GKE) orchestrated by Agent Platform Pipelines; connect plants via Cloud Interconnect/NCC and deliver lightweight web/Cloud Run dealer tools"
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
      "Modernize incrementally using the Strangler Fig pattern behind Apigee/Cloud Load Balancing and CDC replication (Datastream/Pub/Sub), retiring mainframe modules wave by wave without a risky big-bang cutover",
      "Shut down the mainframe ERP over a single weekend and launch an untested rewrite on Monday",
      "Leave the mainframe completely disconnected from Google Cloud forever",
      "Lift-and-shift IBM mainframe Z-series hardware directly onto Compute Engine E2 VMs"
    ],
    answer: 0,
    rationale: "Mainframes cannot be lifted directly onto x86 VMs and a big-bang rewrite of core ERP/supply-chain carries extreme business risk. Incremental Strangler Fig extraction behind APIs/event streams delivers steady value safely."
  }
];
