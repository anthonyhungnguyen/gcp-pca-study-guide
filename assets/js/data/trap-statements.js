// True/false versions of each cheat-sheet trap, in the same order as CHEAT_SHEETS[sheet].traps.
// "t" restates the trap as a true sentence and "f" is the tempting wrong belief. Both are kept
// short and similar in style so the wording does not give the answer away; the full trap text
// is shown as the explanation. Sheets not listed (study tips) are left out of the review deck.
export const TRAP_STATEMENTS = {
  requirements: [
    { t: "Migration KPIs should track a business outcome, not the number of VMs moved.", f: "The number of VMs migrated is a good KPI for whether a migration succeeded." },
    { t: "Pick the simplest design that meets the stated non-functional requirements.", f: "Pick the most powerful design so it covers any future requirement." },
    { t: "If the producer must not wait for consumers, use messaging instead of synchronous calls.", f: "Chaining synchronous calls is the best way to keep a producer fast when many consumers need its events." }
  ],
  storage: [
    { t: "Local SSD data is lost when the VM stops, restarts or fails.", f: "Local SSD data survives a VM restart, just like Persistent Disk." },
    { t: "Autoclass is not recommended if other Google Cloud services read the bucket regularly.", f: "Autoclass is a good fit even when other Google Cloud services read the bucket regularly." },
    { t: "Moving Spark jobs to Dataflow means rewriting them in Apache Beam.", f: "Existing Spark jobs run on Dataflow without changes." }
  ],
  cloudnet: [
    { t: "Proxy load balancers do not preserve the client's source IP by default.", f: "Proxy load balancers preserve the client's source IP by default." },
    { t: "GKE Ingress for external traffic deploys the classic Application Load Balancer.", f: "GKE Ingress for external traffic deploys the global external Application Load Balancer." },
    { t: "The default VPC network comes with ingress allow rules, so it is not locked down.", f: "The default VPC network has no ingress allow rules, so it is locked down out of the box." }
  ],
  ai: [
    { t: "Custom training is the last resort, after prebuilt APIs, prompting, grounding and tuning.", f: "Custom training should be the first option when you need high-quality AI results." },
    { t: "In older material, \"Agent Builder\" can mean either the agent suite or the search product.", f: "In older material, \"Agent Builder\" always refers to one single product." },
    { t: "Model Armor and Sensitive Data Protection complement each other rather than overlap.", f: "Model Armor replaces Sensitive Data Protection for finding and de-identifying sensitive data." }
  ],
  provisioning: [
    { t: "Once Bucket Lock is applied, nobody—not even a Project Owner or Google Support—can shorten or remove the retention policy.", f: "A Project Owner can always shorten or remove a locked bucket retention policy." },
    { t: "Remote Terraform state belongs in a versioned Cloud Storage bucket or Infrastructure Manager, never in Git.", f: "Storing terraform.tfstate directly in Git is the recommended way to share state across teams." },
    { t: "API clients should retry transient 429 or 5xx errors with truncated exponential backoff and jitter.", f: "API clients should retry transient 429 or 5xx errors immediately in a tight loop without delay." }
  ],
  mlops: [
    { t: "Feature Store and Model Monitoring help prevent and detect training-serving skew and drift.", f: "Training-serving skew only matters during offline model evaluation, never in production." },
    { t: "Pick Document AI for structured key-value extraction from invoices or forms, and Cloud Vision API for generic labels or raw OCR.", f: "Cloud Vision API is preferred over Document AI when extracting structured line items from invoices." },
    { t: "Dynamic Workload Scheduler (Flex-start) provisions non-preemptible GPU/TPU blocks for bursty multi-node jobs.", f: "Spot VMs guarantee uninterrupted GPU blocks for multi-node training without preemption." }
  ],
  governance: [
    { t: "IAM Allow permissions granted at a Folder or Org level cannot be subtracted at a child Project.", f: "A Project Owner can revoke an IAM Allow binding that was inherited from a parent Folder." },
    { t: "Data Access Audit Logs are off by default for Cloud Storage and incur Cloud Logging ingestion charges when enabled.", f: "Data Access Audit Logs are free and turned on by default for Cloud Storage buckets." },
    { t: "Cloud KMS Admin permissions manage key rings and rotation without granting permission to decrypt data.", f: "Granting Cloud KMS Admin automatically lets that user decrypt data in Cloud Storage and BigQuery." }
  ],
  operations: [
    { t: "You do not need prior permission from Google Cloud to penetration-test your own GCP projects under the Acceptable Use Policy.", f: "You must obtain written approval from Google Cloud 30 days before penetration-testing your own project." },
    { t: "Only Premium Support includes a dedicated Technical Account Manager and Event Management Service.", f: "Enhanced Support includes a dedicated Technical Account Manager and Event Management Service." },
    { t: "Request quota increases and run load tests weeks before a major launch.", f: "Wait until launch-day traffic ramps up before requesting GCP quota increases." }
  ],
  syllabus: [
    { t: "The four case studies account for roughly 20–30% of exam questions.", f: "The four case studies account for only about 5% of exam questions." },
    { t: "\"Minimize operational overhead\" points to managed or serverless services.", f: "\"Minimize operational overhead\" usually points to self-managed VMs." },
    { t: "A single-region design fails a requirement for multi-region RTO/RPO.", f: "A single-region design is acceptable even with multi-region RTO/RPO targets." }
  ],
  finops: [
    { t: "Rightsize with Active Assist before buying any 1- or 3-year CUD.", f: "Buy 3-year CUDs first, then rightsize the VMs afterwards." },
    { t: "E2 VMs do not earn sustained use discounts, but they are eligible for CUDs.", f: "E2 VMs earn sustained use discounts automatically." },
    { t: "A Cloud Billing budget only sends alerts unless you wire it to a function that stops spend.", f: "A Cloud Billing budget automatically stops resources once it is exceeded." }
  ],
  migration: [
    { t: "Lower DNS TTLs at least 48 hours before cutover.", f: "Lower DNS TTLs at the moment of cutover; lowering them earlier has no benefit." },
    { t: "With an urgent data-center lease expiry, lift and shift first and modernize later.", f: "With an urgent data-center lease expiry, refactor the monolith before moving it." },
    { t: "Keep a tested rollback plan until the migrated system passes validation.", f: "Once the data is migrated, a rollback plan is no longer needed." }
  ],
  resilience: [
    { t: "Cloud SQL HA across two zones does not protect against a full region outage.", f: "Cloud SQL HA across two zones protects against a full region outage." },
    { t: "Synchronous cross-region writes give RPO = 0 but add write latency.", f: "Asynchronous cross-region replicas give RPO = 0 with no extra write latency." },
    { t: "Latency-sensitive Cloud Run APIs should set min-instances to at least 1.", f: "Scale-to-zero on Cloud Run has no effect on latency-sensitive APIs." }
  ],
  compute: [
    { t: "For simple stateless REST containers, Cloud Run usually beats GKE Standard.", f: "GKE Standard is the best choice for simple stateless REST containers." },
    { t: "Multi-day HPC or large Spot VM job arrays belong on Cloud Batch.", f: "Cloud Run jobs is the right tool for multi-day HPC on Spot VM arrays." },
    { t: "Host-root DaemonSets or custom sysctls force GKE Standard over Autopilot.", f: "GKE Autopilot supports host-root DaemonSets and custom sysctls." }
  ],
  networking: [
    { t: "If A peers with B and B peers with C, A still cannot reach C.", f: "If A peers with B and B peers with C, A can reach C." },
    { t: "Cloud Interconnect traffic is not encrypted by default.", f: "Cloud Interconnect traffic is encrypted by default." },
    { t: "Global dynamic routing lets one Interconnect reach subnets in every region.", f: "The default regional routing mode already lets one Interconnect reach every region." }
  ],
  security: [
    { t: "VPC firewall rules cannot stop data being copied out through Google APIs.", f: "VPC firewall rules can block data exfiltration through the Cloud Storage and BigQuery APIs." },
    { t: "Data Access audit logs are off by default, except for BigQuery.", f: "Data Access audit logs are on by default for every service." },
    { t: "Project owners cannot override an organization policy.", f: "A project owner can override an organization policy." }
  ],
  delivery: [
    { t: "If online transfer would take over a week, use Transfer Appliance.", f: "Online transfer is always preferred, however long it takes." },
    { t: "During a canary release v1 and v2 run together, so schema changes must be backward-compatible.", f: "During a canary release only one version runs at a time, so schema changes need not be backward-compatible." },
    { t: "Request quota increases well before a major launch or cutover.", f: "Wait until launch traffic arrives before requesting quota increases." }
  ],
  sre: [
    { t: "When the error budget is spent, freeze non-critical launches and fix reliability.", f: "When the error budget is spent, lower the SLO so the alerts stop firing." },
    { t: "Page on-call engineers on user-impacting symptoms or burn-rate alerts.", f: "Page on-call engineers for every single-instance CPU spike." },
    { t: "External SLAs should be looser than internal SLOs.", f: "External SLAs should be stricter than internal SLOs." }
  ],
  wizards: [
    { t: "Cloud SQL is the wrong choice for global multi-region writes.", f: "Cloud SQL is a good fit for global multi-region writes." },
    { t: "Prefer Cloud Run or Autopilot over GKE Standard when they meet the requirements.", f: "Prefer GKE Standard even when Cloud Run or Autopilot meets the requirements." },
    { t: "Partner Interconnect is the option when you cannot reach a Google colocation facility.", f: "Dedicated Interconnect is the option when you cannot reach a Google colocation facility." }
  ],
  cases: [
    { t: "Re-check a case study's explicit numbers before eliminating options.", f: "Case study details rarely change the answer; general best practice is enough." },
    { t: "KnightMotives has EU data-protection requirements.", f: "KnightMotives has no EU data-protection requirement." },
    { t: "Altostrat Media and Cymbal Retail are the two generative-AI case studies.", f: "EHR Healthcare is one of the two generative-AI case studies." }
  ],
  practice: [
    { t: "\"Minimize operational overhead\" usually points to managed or serverless services.", f: "\"Minimize operational overhead\" usually points to Compute Engine with custom images." },
    { t: "Private routing over Interconnect alone does not meet an encryption-in-transit requirement.", f: "Private routing over Interconnect already meets an encryption-in-transit requirement." },
    { t: "\"Most cost-effective\", \"fastest\" and \"least effort\" can each point to a different answer.", f: "\"Most cost-effective\", \"fastest\" and \"least effort\" usually point to the same answer." }
  ]
};
