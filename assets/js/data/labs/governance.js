// Sections 3.1 & 3.2: Resource hierarchy, IAM, separation of duties, compliance frameworks & Cloud Audit Logs.
// Plain text only: avoid < or > characters in data strings.

export const GOVERNANCE_GOALS = [
  "Design Org, Folder and Project hierarchy with least-privilege IAM, Conditions and Deny policies",
  "Enforce separation of duties and immutable Organization Policies across teams",
  "Configure Cloud Audit Logs, Access Transparency and Assured Workloads for HIPAA, PCI-DSS and GDPR"
];

export const GOVERNANCE_QUESTIONS = [
  {
    section: "section-3",
    domain: "Section 3.1 • IAM Hierarchy & Policies",
    prompt: "A security architect granted Storage Object Viewer at a Folder level so auditors can inspect reports, then granted Storage Object Admin on one specific Project to a data team. Later, security must guarantee that NO principal—not even a Project Owner—can ever create external VM IPs or download service account JSON keys anywhere in the Org. What happens, and what enforces the hard block?",
    options: [
      "Folder IAM permissions can be removed at the Project level, and Project Owners can override Organization Policies",
      "IAM Allow policies are strictly additive downward (cannot be revoked at child levels), while Organization Policies and IAM Deny policies enforce hard guardrails that Project Owners cannot override",
      "Granting the Basic Editor role at the Organization level prevents Project Owners from creating keys",
      "VPC Firewall rules automatically block service account key creation in IAM"
    ],
    answer: 1,
    rationale: "IAM Allow policies inherit strictly downward and cannot be subtracted by child Projects—so never grant broad roles at the Org or Folder level. To block actions regardless of Allow grants, use Organization Policies (constraints like iam.disableServiceAccountKeyCreation and compute.vmExternalIpAccess) or IAM Deny policies, neither of which Project Owners can override."
  },
  {
    section: "section-3",
    domain: "Section 3.1 • Separation of Duties & Conditions",
    prompt: "Your compliance team mandates strict separation of duties: Cloud KMS administrators must manage key rotation and IAM on keys, yet they must NOT be able to decrypt or read sensitive BigQuery/Cloud Storage data—and on-call engineers should only get elevated production access during an active 2-hour incident window. Which design meets both rules?",
    options: [
      "Put Cloud KMS keys in a dedicated Security/KMS project separate from data projects, and attach time-bound IAM Conditions (request.time) or Privileged Access Manager for on-call elevation",
      "Give all KMS admins and on-call engineers the Owner role on the data project",
      "Use Customer-Supplied Encryption Keys (CSEK) without IAM roles",
      "Grant all developers Cloud KMS CryptoKey Encrypter/Decrypter permanently at the Organization node"
    ],
    answer: 0,
    rationale: "Separating Cloud KMS keys into a dedicated governance project ensures KMS Admins (roles/cloudkms.admin) cannot read data in workload projects unless also granted data access and decrypt permissions. Time-bound IAM Conditions or Privileged Access Manager grants temporary just-in-time access instead of standing privileges."
  },
  {
    section: "section-3",
    domain: "Section 3.2 • Compliance & Audit Logs",
    prompt: "A European healthcare company stores patient PHI in Cloud Storage and BigQuery under GDPR and HIPAA. Auditors need a record of every object read in Cloud Storage, cryptographic proof that data stays in EU regions, and visibility whenever Google support personnel access customer data. What must you enable?",
    options: [
      "Rely on default Cloud Audit Logs alone, since Data Access logs for Cloud Storage are enabled automatically",
      "Enable Data Access Audit Logs for Cloud Storage (off by default), enforce EU residency with Assured Workloads / gcp.resourceLocations, and enable Access Transparency (plus Access Approval)",
      "Disable Admin Activity logs to reduce Cloud Logging spend and use VPC Flow Logs instead",
      "Assign external IPs to Cloud Storage buckets and log requests in Apache"
    ],
    answer: 1,
    rationale: "Data Access Audit Logs are disabled by default for every service except BigQuery, so you must explicitly turn them on for Cloud Storage buckets holding PHI. Assured Workloads + gcp.resourceLocations enforce EU residency and support-personnel rules, while Access Transparency logs any Google support access in near real time."
  }
];

export const GOVERNANCE_CHEAT_SHEET = {
  title: "IAM Hierarchy, Governance & Compliance",
  leftHeader: "Governance Concept",
  rightHeader: "Exam Rule & Default",
  rows: [
    ["Resource Hierarchy", "Organization → Folders (environments/BUs) → Projects (isolation boundary) → Resources. Allow policies inherit strictly downward."],
    ["Basic vs. Predefined vs. Custom Roles", "Never use Basic roles (Owner/Editor/Viewer) in prod. Default to Predefined roles; build Custom roles only when predefined is too broad."],
    ["IAM Deny & Org Policies", "Deny policies block specific permissions; Org Policies enforce resource constraints (no external IPs, no SA keys, EU regions). Neither can be overridden below."],
    ["Separation of Duties & Conditions", "Isolate Network (Host VPC), KMS keys, and App workloads in separate projects; use IAM Conditions or PAM for time-bound access."],
    ["Cloud Audit Logs (4 streams)", "Admin Activity (ON, free, 400d) • System Event (ON, free, 400d) • Policy Denied (ON, 30d) • Data Access (OFF except BigQuery, paid, 30d)."],
    ["HIPAA, PCI-DSS & GDPR", "Sign BAA (HIPAA), isolate CDE + DLP tokenize (PCI-DSS), Assured Workloads + resourceLocations + Access Transparency (EU/sovereignty)."]
  ],
  traps: [
    "IAM Allow permissions granted at a Folder or Organization level cannot be removed at a child Project—always follow least privilege at the lowest practical node.",
    "Data Access Audit Logs (reading GCS objects or Cloud SQL rows) are OFF by default (except BigQuery) and incur Cloud Logging ingestion charges when enabled.",
    "Cloud KMS Admin (managing key rings and rotation) does NOT grant permission to encrypt or decrypt data—separation of duties keeps keys and data roles distinct."
  ]
};

export const GOVERNANCE_AUDIT_LOGS_TABLE = {
  id: "governance-audit-logs-table",
  title: "Cloud Audit Logs & Support Visibility (Section 3.2)",
  caption: "Default status, retention and billing for Google Cloud audit log streams",
  headers: ["Log Stream", "Default Status", "Retention", "What it records"],
  rows: [
    ["Admin Activity", "Always ON (free)", "400 days", "API calls that create/modify resources or IAM policies"],
    ["System Event", "Always ON (free)", "400 days", "Google-initiated system actions (e.g., live VM migration)"],
    ["Policy Denied", "ON by default", "30 days", "Access attempts blocked by Org Policies or IAM Deny / VPC-SC"],
    ["Data Access", "OFF by default (except BigQuery)", "30 days (configurable)", "Reads/writes of user data (e.g., GCS object reads, Cloud SQL queries)"],
    ["Access Transparency", "Opt-in (Enterprise/Assured)", "Export to Cloud Logging", "Near-real-time audit of Google personnel accessing your content"]
  ]
};

export const GOVERNANCE_COMPLIANCE_TABLE = {
  id: "governance-compliance-table",
  title: "Compliance Frameworks on Google Cloud (Section 3.2)",
  caption: "Mapping HIPAA, PCI-DSS, GDPR and SOC 2 requirements to GCP controls",
  headers: ["Framework / Rule", "Primary Risk", "Key GCP Controls"],
  rows: [
    ["HIPAA (Healthcare PHI)", "Unauthorized PHI access or missing audit trail", "Sign Google BAA, use HIPAA-covered services, enable Data Access logs, CMEK, VPC-SC"],
    ["PCI-DSS (Payments)", "Exposed cardholder PANs or lateral movement", "Isolate CDE project, Cloud DLP tokenization/redaction, Cloud Armor, CMEK, strict IAM"],
    ["GDPR & Data Sovereignty", "Data leaving EU or unapproved cross-border access", "Assured Workloads (EU), constraints/gcp.resourceLocations, Access Transparency & Access Approval"],
    ["SOC 2 / Enterprise Governance", "Untracked privilege escalation or key leakage", "Separation of duties, WIF (no JSON keys), Org Policies, Security Command Center"]
  ]
};
