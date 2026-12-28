// environment / business / technical are paraphrased from Google's official v6.1 PCA case
// studies (see sourceUrl). likelyTested and traps are this guide's study notes.
export const CASE_STUDIES = [
  {
    title: "Altostrat Media",
    domainTag: "Media · Generative AI",
    colorVar: "var(--chart-1)",
    sourceUrl: "https://services.google.com/fh/files/misc/v6.1_pca_altostrat_media_case_study_english.pdf",
    summary: "Media company with a huge audio/video library, adding generative AI to content management and user engagement.",
    environment: [
      "Already on Google Cloud: GKE, Cloud Storage, BigQuery",
      "Cloud Run functions for transcoding, metadata and recommendations",
      "On-prem ingestion and archival, slated for migration",
      "Google Identity + third-party identity providers",
      "Cloud Monitoring + Prometheus; alerts by email"
    ],
    business: [
      "Gen-AI recommendations, summaries and metadata extraction",
      "Natural-language self-service support, 24/7",
      "Detect and filter inappropriate content",
      "Cut storage cost, keep media highly available",
      "Top priorities: reliability and cost management"
    ],
    technical: [
      "Centralized CI/CD for containers",
      "Secure, fast hybrid link for ingestion",
      "Kubernetes on-prem and in the cloud",
      "AI that is auditable and explainable",
      "LLM chatbots and automated summarization"
    ],
    likelyTested: [
      "Summaries, chat, metadata → Gemini on Vertex AI, Agent Builder",
      "Harmful content → Model Armor + safety settings",
      "Hybrid Kubernetes + central CI/CD → GKE fleets, Cloud Deploy",
      "Storage cost → Cloud Storage Autoclass / lifecycle rules"
    ],
    traps: [
      "Extend the existing GKE/Cloud Storage/BigQuery estate; don't re-platform it.",
      "Explainable AI needs evaluation and audit logs, not just a bigger model."
    ]
  },
  {
    title: "Cymbal Retail",
    domainTag: "Online Retail · Generative AI",
    colorVar: "var(--chart-2)",
    sourceUrl: "https://services.google.com/fh/files/misc/v6.1_pca_cymbal_retail_case_study_english.pdf",
    summary: "Fast-growing online retailer with a huge catalog, using gen AI for catalog enrichment and conversational shopping.",
    environment: [
      "Mix of on-premises and cloud systems",
      "MySQL, SQL Server, Redis, MongoDB",
      "Kubernetes clusters for containerized apps",
      "SFTP transfers and batch ETL integrations",
      "IVR + call-center agents entering orders by hand",
      "Grafana, Nagios, Elastic for monitoring"
    ],
    business: [
      "Automate catalog enrichment, fewer manual errors",
      "Better product discoverability and search relevance",
      "More engagement, higher conversion, fewer returns",
      "Cut call-center staffing and data-center hosting costs"
    ],
    technical: [
      "Generate product attributes from supplier text and images",
      "Generate and edit product image variations",
      "Natural-language product search",
      "Scale with a large, growing catalog",
      "Human-in-the-loop review before publishing",
      "Secure, compliant handling of customer data"
    ],
    likelyTested: [
      "Attributes and descriptions → Gemini on Vertex AI",
      "Image variations → Gemini image models (formerly Imagen)",
      "Conversational discovery → AI Commerce Search (formerly Vertex AI Search for commerce)",
      "Call-center cost → Contact Center AI; data-center exit → DMS"
    ],
    traps: [
      "Online-only: the case has no stores or point-of-sale.",
      "Never auto-publish AI content; a human review step is required."
    ]
  },
  {
    title: "EHR Healthcare",
    domainTag: "Healthcare SaaS · Hybrid",
    colorVar: "var(--chart-3)",
    sourceUrl: "https://services.google.com/fh/files/misc/v6.1_pca_ehr_healthcare_case_study_english.pdf",
    summary: "Electronic health record SaaS provider leaving colocation facilities for Google Cloud as the business grows fast.",
    environment: [
      "Several colocation facilities; one lease expiring soon",
      "Web apps, many containerized on Kubernetes",
      "MySQL, MS SQL Server, Redis, MongoDB",
      "Legacy insurer integrations on-prem, staying for years",
      "Users in Microsoft Active Directory",
      "Open-source monitoring; email alerts often ignored"
    ],
    business: [
      "Onboard new insurance providers quickly",
      "At least 99.9% availability for customer-facing systems",
      "Centralized, proactive performance visibility",
      "Healthcare-trend insights and predictions",
      "Lower latency, lower admin cost, stay compliant"
    ],
    technical: [
      "Keep legacy insurer interfaces connected",
      "Consistently manage multiple container environments",
      "Secure, fast on-prem ↔ Google Cloud link",
      "Consistent logging, retention, monitoring, alerting",
      "Dynamically scale and provision environments",
      "Ingest data from new providers"
    ],
    likelyTested: [
      "On-prem link → Dedicated/Partner Interconnect (+ HA VPN backup)",
      "Multiple container environments → GKE fleets",
      "Active Directory → Cloud Identity + Directory Sync",
      "Ignored alerts → Cloud Monitoring alerting policies, SLO alerts"
    ],
    traps: [
      "Legacy insurer integrations stay on-prem; don't migrate them now.",
      "Target is 99.9%; don't over-engineer to multi-region 99.999%."
    ]
  },
  {
    title: "KnightMotives Automotive",
    domainTag: "Automotive · AI & Hybrid",
    colorVar: "var(--chart-4)",
    sourceUrl: "https://services.google.com/fh/files/misc/v6.1_pca_knightmotives_automotive_case_study_english.pdf",
    summary: "Car maker (BEV, hybrid, ICE) moving from making cars to an AI-powered automotive experience.",
    environment: [
      "Mostly on-premises, some apps on other clouds",
      "Outdated mainframe supply chain and ERP",
      "Dealers have no budget for new equipment",
      "Fragmented in-vehicle code bases, heavy tech debt",
      "Poor connectivity to plants and rural vehicles"
    ],
    business: [
      "Consistent AI experience across all models in 5 years",
      "Reliable build-to-order for dealers and customers",
      "Monetize siloed data to fund new tech",
      "Security first after past data breaches",
      "Comply with EU data protection rules",
      "Upskill staff; better business–IT communication"
    ],
    technical: [
      "Modernize in-vehicle hardware and software",
      "Reliable connectivity, especially rural",
      "Hybrid cloud with gradual legacy modernization",
      "Autonomous-driving ML and simulation environment",
      "Secure data platform for monetization",
      "Security framework, incident response, training",
      "Better build-to-order, dealer tools and CRM"
    ],
    likelyTested: [
      "Data monetization → BigQuery + sharing (Analytics Hub) + de-identification",
      "Autonomous-driving training → Vertex AI + AI Hypercomputer (GPU/TPU)",
      "EU data protection → EU regions + residency controls",
      "Plants and hybrid → Interconnect / NCC, GKE fleets"
    ],
    traps: [
      "Not just telemetry: EU privacy, dealers and legacy modernization are tested too.",
      "Modernize the mainframe and ERP gradually, never big-bang."
    ]
  }
];
