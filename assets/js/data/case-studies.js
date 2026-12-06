export const CASE_STUDIES = [
  {
    title: "Altostrat Media",
    domainTag: "Media & Content",
    colorVar: "var(--chart-1)",
    goals: "Scale global video/media distribution, accelerate transcoding pipelines, reduce egress & storage costs, and expand into AI-assisted content discovery.",
    constraints: "Strict DRM and intellectual property protection, low-latency global playback, bursty transcoding demand, tight encryption key control.",
    stack: "Cloud Storage (Autoclass/Nearline/Coldline) + Cloud CDN + Global External Application Load Balancer + Transcoder API / Cloud Batch / GKE + Cloud KMS (CMEK) + Signed URLs / Cloud Armor.",
    traps: "Don't leave media buckets public; use Signed URLs/Cookies with Cloud CDN and Cloud KMS CMEK for content protection. Use Cloud Batch or Spot GKE nodes for cost-effective transcoding."
  },
  {
    title: "Cymbal Retail",
    domainTag: "Omnichannel Retail",
    colorVar: "var(--chart-2)",
    goals: "Modernize legacy/hybrid retail systems into an omnichannel platform with real-time inventory visibility and personalized customer analytics.",
    constraints: "High point-of-sale (POS) availability even during store network hiccups, seasonal traffic spikes (Black Friday), PCI-DSS for payment data.",
    stack: "GKE Enterprise / Hybrid connectivity (Interconnect/VPN) + Cloud Spanner or AlloyDB (global/regional transactional inventory) + Pub/Sub + Dataflow + BigQuery + Sensitive Data Protection (DLP).",
    traps: "Watch for POS resilience vs. centralized DB latency; pair Cloud Armor + PCI scope isolation + DLP tokenization for payment data."
  },
  {
    title: "EHR Healthcare",
    domainTag: "Health-Tech / HIPAA",
    colorVar: "var(--chart-3)",
    goals: "Migrate electronic health record workloads from multiple colocation facilities to Google Cloud while lowering latency and improving DR posture.",
    constraints: "Mandatory HIPAA compliance, strict PHI residency/isolation, aggressive RTO/RPO, legacy apps alongside containerized microservices.",
    stack: "Assured Workloads (HIPAA) + VPC Service Controls + Cloud KMS / CMEK + Dedicated/Partner Interconnect + Cloud SQL / AlloyDB / Spanner + GKE + Cloud Audit Logs + Cloud DLP.",
    traps: "Always enforce VPC-SC perimeters around PHI services, retain audit logs, and choose multi-region/HA database topologies that satisfy the stated RTO/RPO."
  },
  {
    title: "KnightMotives Automotive",
    domainTag: "Connected Fleet / IoT",
    colorVar: "var(--chart-4)",
    goals: "Ingest high-volume telemetry from connected vehicles worldwide for real-time alerting, predictive maintenance, and R&D analytics.",
    constraints: "Massive bursty streaming ingestion, sub-second time-series lookups alongside petabyte-scale historical analytics, secure vehicle-to-cloud auth.",
    stack: "Pub/Sub + Dataflow (streaming ETL) + Cloud Bigtable (high-throughput time-series/telemetry) + BigQuery (historical/R&D SQL analytics) + Vertex AI (predictive models) + Apigee / Mutual TLS.",
    traps: "Do NOT pick Cloud SQL for millions of IoT writes/sec—use Pub/Sub → Dataflow → Bigtable (operational time-series) + BigQuery (analytical warehouse)."
  }
];
