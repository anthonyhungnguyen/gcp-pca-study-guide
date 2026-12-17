// Sections 2.2, 2.3 & 5.2: Storage provisioning, compute provisioning, IaC & programmatic tooling.
// Plain text only: avoid < or > characters in data strings.

export const PROVISIONING_GOALS = [
  "Protect Cloud Storage buckets with uniform access, Bucket Lock and Turbo Replication",
  "Pick MIGs, GCVE or Infrastructure Manager when provisioning and patching compute",
  "Use gcloud, bq, local emulators and Terraform remote state safely in CI/CD and dev"
];

export const PROVISIONING_QUESTIONS = [
  {
    section: "section-2",
    domain: "Section 2.2 • Storage Provisioning",
    prompt: "A broker-dealer must keep trade confirmations in Cloud Storage for 7 years. Regulators require that no user—not even a Project Owner—can delete or shorten the retention period once configured, and permissions must be managed strictly through IAM rather than legacy object ACLs. What should you configure?",
    options: [
      "Object Lifecycle Management rules deleting objects after 7 years with fine-grained ACLs",
      "A 7-year bucket retention policy with Bucket Lock enabled, plus Uniform bucket-level access",
      "Autoclass enabled on a regional bucket with signed URLs",
      "Standard Storage with Cloud KMS CMEK and Object Versioning only"
    ],
    answer: 1,
    rationale: "Locking a bucket retention policy (Bucket Lock) makes the minimum retention period irreversible—even for Project Owners—satisfying WORM compliance. Uniform bucket-level access disables legacy object ACLs so IAM governs every object consistently. Lifecycle rules and Object Versioning alone can still be altered or deleted by privileged admins."
  },
  {
    section: "section-2",
    domain: "Section 2.3 • Compute & IaC",
    prompt: "An enterprise must exit a colocation data center in 60 days. It runs 120 VMware vSphere VMs with custom NSX micro-segmentation and legacy licensing, and has zero time to re-architect or convert guest images. Which Google Cloud path fits best?",
    options: [
      "Google Cloud VMware Engine (GCVE) provisioned via a private cloud",
      "Rewrite the 120 VMs as containers on GKE Autopilot",
      "Deploy each VM manually from scratch on Cloud Run",
      "Convert all VMs into Cloud Run functions"
    ],
    answer: 0,
    rationale: "Google Cloud VMware Engine runs a native, Google-managed VMware vSphere/vSAN/NSX stack on dedicated bare-metal nodes so you can migrate vSphere VMs via HCX without modifying guest VMs or network policies. Rewriting to GKE or serverless violates the 60-day zero-rearchitecture constraint."
  },
  {
    section: "section-5",
    domain: "Section 5.2 • Programmatic Tooling",
    prompt: "Developers need to run automated integration tests against Spanner, Pub/Sub and Firestore in CI pull requests without incurring cloud charges or hitting production quotas, and your platform team wants Terraform state managed natively on Google Cloud with locking and auditability. Which setup should you recommend?",
    options: [
      "Create one shared production GCP project for CI tests and store terraform.tfstate in Git",
      "Run the Google Cloud CLI local emulators in CI for Spanner, Pub/Sub and Firestore, and store Terraform state in a versioned Cloud Storage bucket (or use Infrastructure Manager)",
      "Run bq mk against production datasets for every PR and email tfstate files after apply",
      "Use Cloud Shell manually for every developer merge and disable state locking"
    ],
    answer: 1,
    rationale: "The Google Cloud SDK includes local emulators for Spanner, Pub/Sub, Firestore and Bigtable so CI pipelines test offline at zero cost. Remote Terraform state belongs in a Cloud Storage bucket with Object Versioning and IAM (which provides built-in GCS state locking), or managed directly via Infrastructure Manager—never committed to Git."
  }
];

export const PROVISIONING_CHEAT_SHEET = {
  title: "Storage, Compute Provisioning & Programmatic Tooling",
  leftHeader: "Requirement / Task",
  rightHeader: "Provisioning Control & Rule",
  rows: [
    ["Immutable compliance storage (WORM)", "Bucket Retention Policy + Bucket Lock (irreversible) + Uniform bucket-level access (IAM-only, no ACLs). Object Holds pause deletion during audits."],
    ["Cross-region storage RPO", "Dual-region bucket + Turbo Replication gives a 15-minute RPO target across two specific regions (async replication otherwise has no SLA)."],
    ["Stateless autoscaling VM fleet", "Regional Managed Instance Group (MIG) + Instance Template + autohealing health check + predictive or metric-based autoscaling."],
    ["VM patching & VMware migration", "VM Manager (OS Config) automates OS patching/inventory at scale; Google Cloud VMware Engine (GCVE) lifts vSphere VMs with zero re-architecture."],
    ["Managed Terraform & IaC", "Infrastructure Manager runs Terraform inside GCP with Cloud Build/GCS state management; self-managed Terraform stores state in a versioned GCS bucket."],
    ["Local testing & resilient APIs", "Use gcloud local emulators (Pub/Sub, Spanner, Firestore, Bigtable) in dev/CI, and truncated exponential backoff with jitter for API retries."]
  ],
  traps: [
    "Once Bucket Lock is applied to a retention policy, nobody—not even a Project Owner or Google Support—can shorten or remove it.",
    "Never commit terraform.tfstate to Git (it can contain secrets and lacks locking); store remote state in a versioned Cloud Storage bucket or use Infrastructure Manager.",
    "Cloud Run functions and Compute Engine API clients must retry transient 429/5xx errors using truncated exponential backoff with jitter, never tight immediate loops."
  ]
};

export const PROVISIONING_STORAGE_CONTROLS_TABLE = {
  id: "provisioning-storage-controls-table",
  title: "Cloud Storage Governance, Replication & Backup Controls",
  caption: "Storage provisioning features tested in Section 2.2",
  headers: ["Control", "What it enforces", "When to choose it"],
  rows: [
    ["Uniform bucket-level access (UBLA)", "Disables per-object ACLs; IAM policies alone govern access", "Default for all new enterprise buckets (required for many Org Policies)"],
    ["Retention Policy + Bucket Lock", "Blocks deletion/overwrite until age is reached; lock is permanent", "SEC/FINRA/HIPAA WORM records that admins must not tamper with"],
    ["Object Holds (Event / Temporary)", "Prevents deletion of a specific object regardless of retention age", "Legal holds or audit investigations on individual files"],
    ["Dual-region + Turbo Replication", "Targets 15-minute RPO async replication across two paired regions", "Strict regional residency + fast cross-region DR for objects"],
    ["Backup and DR Service", "Centralized application-consistent backups across GCE, SQL, SAP, VMware", "Enterprise backup orchestration with immutable vaulting"]
  ]
};

export const PROVISIONING_TOOLING_TABLE = {
  id: "provisioning-tooling-table",
  title: "Programmatic Tooling, IaC & Local Emulators (Section 5.2)",
  caption: "Google Cloud developer and infrastructure automation tools",
  headers: ["Tool", "Primary job", "Exam signal"],
  rows: [
    ["gcloud CLI / gcloud storage / bq", "Scripted resource management, fast parallel GCS transfers, BigQuery jobs", "Automating ops or migrating off legacy gsutil scripts"],
    ["Cloud Shell & Cloud Code", "Browser IDE with pre-auth SDK (Cloud Shell); local IDE plugin for K8s/Run", "Zero-setup admin terminal or inner-loop GKE/Cloud Run debugging"],
    ["Local Emulators", "Offline Pub/Sub, Spanner, Firestore, Bigtable runtimes via gcloud", "Zero-cost CI/CD integration tests without touching cloud quotas"],
    ["Terraform + GCS State / Infra Manager", "Declarative IaC; Infra Manager executes Terraform as a managed GCP service", "Multi-environment provisioning with drift detection and state locking"],
    ["Client Libraries + Exponential Backoff", "Official SDKs with ADC auth + jittered retry on 429/503 responses", "Avoid custom raw REST auth and thundering-herd retry storms"]
  ]
};
