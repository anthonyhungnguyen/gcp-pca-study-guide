import { REQUIREMENTS_GOALS } from "./labs/requirements.js";
import { STORAGE_GOALS } from "./labs/storage.js";
import { CLOUDNET_GOALS } from "./labs/cloudnet.js";
import { AI_GOALS } from "./labs/ai.js";
import { PROVISIONING_GOALS } from "./labs/provisioning.js";
import { MLOPS_GOALS } from "./labs/mlops.js";
import { GOVERNANCE_GOALS } from "./labs/governance.js";
import { OPERATIONS_GOALS } from "./labs/operations.js";

export const DEEP_DIVES = [
  {
    id: "requirements",
    title: "Requirements & Well-Architected Design",
    sectionRef: "Sections 1.1, 1.2 & 1.5",
    status: "active",
    summary: "Use cases, functional vs. non-functional requirements, KPIs and ROI, integration patterns, design trade-offs, the Well-Architected Framework, Gemini Cloud Assist, and future-proofing.",
    goals: REQUIREMENTS_GOALS
  },
  {
    id: "finops",
    title: "Business Goals & FinOps",
    sectionRef: "Section 1.1",
    status: "active",
    summary: "Build vs. Buy vs. Modify, TCO governance, CUDs vs. SUDs vs. Spot VMs, and the 5-step rightsizing order of operations.",
    goals: [
      "Pick SUDs, Flexible CUDs, Resource-based CUDs or Spot VMs for a given workload",
      "Explain why you rightsize before buying any commitment",
      "Choose build, buy or modify from the exam's signal phrases"
    ]
  },
  {
    id: "migration",
    title: "Migration Strategy",
    sectionRef: "Section 1.4",
    status: "active",
    summary: "Assess → Plan → Deploy → Optimize, Lift-and-Shift vs. Replatform vs. Refactor vs. Strangler Fig, cutover waves, and data transfer thresholds.",
    goals: [
      "Choose lift-and-shift, replatform, refactor or strangler fig from the deadline and risk",
      "Put Assess → Plan → Deploy → Optimize in order and say what happens in each",
      "Decide between online transfer and Transfer Appliance (the 1-week rule)"
    ]
  },
  {
    id: "resilience",
    title: "HA, DR & Latency",
    sectionRef: "Section 1.2",
    status: "active",
    summary: "Active-active vs. warm/cold standby, RTO/RPO timelines, zonal/regional/multi-regional failover, elasticity, and global latency tuning.",
    goals: [
      "Define RTO and RPO and map targets to cold, warm, hot or active-active",
      "Say which failures zonal, regional and multi-region designs survive",
      "Use Cloud Run min/max instances to stop cold starts and protect databases"
    ]
  },
  {
    id: "compute",
    title: "Compute Selection",
    sectionRef: "Section 1.3",
    status: "active",
    summary: "Compute Engine, GKE Autopilot vs. Standard, Cloud Run, Cloud Run Functions, and Cloud Batch selection trade-offs.",
    goals: [
      "Map a workload to Compute Engine, GKE, Cloud Run, Cloud Run functions or Cloud Batch",
      "Spot the requirements that force GKE Standard over Autopilot",
      "Know the runtime limits that rule a platform out"
    ]
  },
  {
    id: "storage",
    title: "Storage, Databases & Data Processing",
    sectionRef: "Section 1.3",
    status: "active",
    summary: "Object, file, block and database storage choices, plus Dataflow vs. Dataproc vs. BigQuery for data processing.",
    goals: STORAGE_GOALS
  },
  {
    id: "cloudnet",
    title: "Cloud-Native Networking & Load Balancing",
    sectionRef: "Section 1.3",
    status: "active",
    summary: "VPC basics, firewall rules and policies, load balancer selection, and GKE / Cloud Run container networking.",
    goals: CLOUDNET_GOALS
  },
  {
    id: "ai",
    title: "Google Cloud AI & ML Solutions",
    sectionRef: "Section 1.3",
    status: "active",
    summary: "Prebuilt AI APIs vs. Gemini prompting vs. RAG vs. tuning vs. custom training, Model Garden, agents, and AI Hypercomputer.",
    goals: AI_GOALS
  },
  {
    id: "networking",
    title: "Hybrid Networking & Connectivity",
    sectionRef: "Section 2.1",
    status: "active",
    summary: "Shared VPC, VPC Peering, Network Connectivity Center, Dedicated/Partner Interconnect, HA VPN, and Private Service Connect.",
    goals: [
      "Choose Dedicated Interconnect, Partner Interconnect or HA VPN",
      "Explain why VPC peering is non-transitive and when Shared VPC or NCC fits",
      "Reach Google APIs privately with Private Google Access or Private Service Connect"
    ]
  },
  {
    id: "provisioning",
    title: "Storage, Compute Provisioning & Programmatic Tooling",
    sectionRef: "Sections 2.2, 2.3 & 5.2",
    status: "active",
    summary: "Bucket Lock, UBLA, Turbo Replication, MIGs, VMware Engine, Infrastructure Manager, Terraform state, and gcloud local emulators.",
    goals: PROVISIONING_GOALS
  },
  {
    id: "mlops",
    title: "MLOps Pipelines, AI Hypercomputer & Prebuilt AI",
    sectionRef: "Sections 2.4 & 2.5",
    status: "active",
    summary: "Agent Platform Pipelines, Feature Store, Model Monitoring, GPU/TPU consumption (DWS Flex-start, Spot, Reservations), Document AI, and Gemini Enterprise.",
    goals: MLOPS_GOALS
  },
  {
    id: "governance",
    title: "IAM, Resource Hierarchy & Compliance",
    sectionRef: "Sections 3.1 & 3.2",
    status: "active",
    summary: "Org/Folder/Project hierarchy, Predefined vs. Custom roles, IAM Deny & Conditions, Org Policies, HIPAA/PCI/GDPR, Assured Workloads, and Cloud Audit Logs.",
    goals: GOVERNANCE_GOALS
  },
  {
    id: "security",
    title: "Security Perimeters & KMS",
    sectionRef: "Section 3.1",
    status: "active",
    summary: "IAM hierarchy, Workload Identity Federation, VPC Service Controls, Cloud KMS (CMEK/CSEK/EKM), DLP, and Model Armor.",
    goals: [
      "Tell VPC Service Controls, Cloud Armor and IAP apart by the threat each stops",
      "Pick a key model: Google-managed, CMEK, Cloud EKM or CSEK",
      "Secure pipelines and AI with Workload Identity Federation, Binary Authorization and Model Armor"
    ]
  },
  {
    id: "delivery",
    title: "CI/CD, Migrations & Implementation",
    sectionRef: "Sections 4 & 5",
    status: "active",
    summary: "Cloud Build & Cloud Deploy progressive delivery, DMS/Datastream/Transfer migrations, Apigee vs. API Gateway, and Gemini Cloud Assist.",
    goals: [
      "Choose canary, blue/green or rolling updates and know where Cloud Deploy fits",
      "Pick the right migration tool: Migrate to VMs, DMS, Datastream, Storage Transfer or Transfer Appliance",
      "Tell Apigee and API Gateway apart"
    ]
  },
  {
    id: "sre",
    title: "SRE & Well-Architected Operations",
    sectionRef: "Sections 6.1 & 6.2",
    status: "active",
    summary: "SLIs, SLOs, error budgets, Cloud Operations suite, log sinks/exclusions, and blameless postmortems.",
    goals: [
      "Calculate an error budget from an SLO and a time window",
      "Apply the error-budget policy when the budget runs out",
      "Choose Cloud Monitoring, Logging, Trace, Profiler or Error Reporting for a symptom"
    ]
  },
  {
    id: "operations",
    title: "Business Processes, Quality & Production Readiness",
    sectionRef: "Sections 4.2 & 6.4–6.6",
    status: "active",
    summary: "Stakeholder KPIs, change management, CCoE, CapEx-to-OpEx, Customer Care support tiers, quality gates, and load/chaos/pen testing.",
    goals: OPERATIONS_GOALS
  }
];
