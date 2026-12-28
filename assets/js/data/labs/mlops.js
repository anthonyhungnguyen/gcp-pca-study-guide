// Sections 2.4 & 2.5: End-to-end ML workflows on Agent Platform, AI Hypercomputer ops, Prebuilt AI APIs & Gemini Enterprise.
// Plain text only: avoid < or > characters in data strings.

export const MLOPS_GOALS = [
  "Automate reproducible training, evaluation and skew detection with Agent Platform Pipelines",
  "Pick On-Demand, Spot, Flex-Start (DWS) or Reservations for GPU/TPU capacity on AI Hypercomputer",
  "Match document, speech, video, enterprise knowledge and open-model needs to prebuilt AI services"
];

export const MLOPS_QUESTIONS = [
  {
    section: "section-2",
    domain: "Section 2.4 • End-to-End MLOps",
    prompt: "An e-commerce ML team currently trains demand-forecasting models in ad-hoc notebooks. Models silently degrade in production when holiday shopping behavior shifts, and engineers cannot reproduce last month's winning run. What should you implement on Gemini Enterprise Agent Platform (Vertex AI)?",
    options: [
      "Agent Platform Pipelines for each run, Feature Store, and Model Monitoring for drift",
      "A scheduled notebook each Monday, with the results saved to a shared spreadsheet",
      "A larger model with more parameters, retrained once a year on all of the sales data",
      "A second endpoint with last month's model, and manual switching if errors are reported"
    ],
    answer: 0,
    rationale: "Agent Platform Pipelines (Kubeflow/TFX) gives reproducible, auditable, automated ML workflows with lineage in ML Metadata and versions in Model Registry, while Model Monitoring detects training-serving skew and prediction drift before accuracy collapses."
  },
  {
    section: "section-2",
    domain: "Section 2.4 • AI Hypercomputer Capacity",
    prompt: "A genomics team needs a contiguous block of 64 NVIDIA H100 GPUs for a 12-hour simulation job starting sometime today. Spot VMs fail too often mid-run, yet buying a 3-year reservation for occasional 12-hour bursts wastes budget. Which AI Hypercomputer consumption option fits best?",
    options: [
      "A 3-year reservation, shared with other teams when idle",
      "Dynamic Workload Scheduler in Flex-start mode",
      "Spot VMs with a checkpoint saved every 10 minutes",
      "On-demand VMs created in a loop until all 64 start"
    ],
    answer: 1,
    rationale: "Dynamic Workload Scheduler (Flex-start) queues your job and provisions the full requested GPU/TPU block together at a discount without preemption for short-to-medium runs (up to 7 days)—ideal when Spot interruptions hurt and 1–3 year reservations are overkill."
  },
  {
    section: "section-2",
    domain: "Section 2.5 • Prebuilt AI & Gemini Enterprise",
    prompt: "An accounts-payable team receives 50,000 scanned supplier invoices per month with varying layouts and needs structured JSON (vendor name, line items, tax, total) extracted into BigQuery with minimal custom ML code. Which prebuilt service fits best?",
    options: [
      "Document AI with the Invoice Parser processor",
      "Cloud Translation API",
      "Speech-to-Text API",
      "Train a custom OCR transformer from scratch on Cloud TPUs"
    ],
    answer: 0,
    rationale: "Document AI provides specialized prebuilt processors (including Invoice, Receipt, W-2 and Contract parsers) that turn unstructured PDFs/scans into structured JSON fields directly—far better than generic OCR or custom training."
  }
];

export const MLOPS_CHEAT_SHEET = {
  title: "MLOps Pipelines, AI Hypercomputer & Prebuilt AI",
  leftHeader: "MLOps / AI Need",
  rightHeader: "Managed Service & Exam Rule",
  rows: [
    ["Reproducible ML lifecycle", "Agent Platform Pipelines (Kubeflow/TFX) automates data prep → train → evaluate → register → deploy with full lineage."],
    ["Model drift & shared features", "Feature Store serves consistent online/offline features (prevents training-serving skew); Model Monitoring alerts on drift."],
    ["AI Hypercomputer: steady 24/7 GPUs/TPUs", "Future Reservations + Resource-based CUDs (or Flexible CUDs for G2 L4) guarantee capacity and deep discounts."],
    ["AI Hypercomputer: bursty multi-node jobs", "Dynamic Workload Scheduler (Flex-start) provisions non-preemptible GPU/TPU blocks when available; Spot VMs for checkpointed single/array jobs."],
    ["Prebuilt specialized AI APIs", "Document AI (structured forms/invoices), Vision (labels/OCR), Speech-to-Text, Translation, Natural Language. For video, use Gemini models: the Video Intelligence API is deprecated and shuts down in September 2027."],
    ["Employee knowledge & open models", "Gemini Enterprise (AI Agents + NotebookLM Enterprise for grounded docs); Model Garden to deploy Llama/Mistral/partner models."]
  ],
  traps: [
    "Training-serving skew happens when production inference computes features differently than offline training—solve it with Feature Store and Model Monitoring.",
    "Use Cloud Vision API for generic image labels or raw text OCR, but pick Document AI when the prompt asks for structured key-value extraction from forms or invoices.",
    "Spot VMs can be preempted with 30 seconds notice; for multi-node training that cannot tolerate mid-job preemption without heavy checkpointing, pick Dynamic Workload Scheduler (Flex-start)."
  ]
};

export const MLOPS_CONSUMPTION_TABLE = {
  id: "mlops-consumption-table",
  title: "AI Hypercomputer GPU/TPU Consumption Models (Section 2.4)",
  caption: "Choosing how to obtain GPU and TPU capacity for training and serving",
  headers: ["Consumption Model", "Availability & Preemption", "Best Workload Fit"],
  rows: [
    ["Reservations (+ CUDs)", "Guaranteed capacity; non-preemptible", "Steady 24/7 production LLM serving and continuous large-scale training"],
    ["DWS Flex-start", "Queued allocation; runs uninterrupted up to 7 days", "Bursty multi-node training or fine-tuning that needs co-scheduled blocks without 1-yr lock-in"],
    ["Spot VMs", "60%–91% discount; 30-sec preemption notice", "Fault-tolerant batch inference, hyperparameter tuning, checkpointed jobs"],
    ["On-Demand (Standard)", "Best-effort capacity at list price", "Interactive prototyping, short ad-hoc experiments"]
  ]
};

export const MLOPS_PREBUILT_APIS_TABLE = {
  id: "mlops-prebuilt-apis-table",
  title: "Prebuilt AI APIs, Gemini Enterprise & Model Garden (Section 2.5)",
  caption: "Matching business inputs to ready-made Google Cloud AI capabilities",
  headers: ["Input / Goal", "Choose", "Key Differentiator"],
  rows: [
    ["Invoices, receipts, tax forms to JSON", "Document AI", "Pre-trained specialized parsers + human-in-the-loop (HITL) validation"],
    ["Generic image labels, logos, raw OCR", "Cloud Vision API", "Zero training data for standard image classification and text detection"],
    ["Audio transcription / voice synthesis", "Speech-to-Text / Text-to-Speech", "Real-time streaming and batch multi-language audio with speaker diarization"],
    ["Video shot detection, object tracking", "Gemini models with video input", "Timestamped scenes, on-screen text and content checks from a prompt; replaces the Video Intelligence API (shuts down September 2027)"],
    ["Multilingual text / sentiment / entities", "Cloud Translation / Natural Language", "Auto-detect language, custom glossaries, entity and sentiment extraction"],
    ["Internal doc Q&A & employee agents", "Gemini Enterprise & NotebookLM Enterprise", "Grounded answers across Workspace/enterprise connectors with source citations"],
    ["Specific open or partner model (e.g. Llama)", "Model Garden", "One-click deploy to managed Agent Platform endpoints or GKE"]
  ]
};
