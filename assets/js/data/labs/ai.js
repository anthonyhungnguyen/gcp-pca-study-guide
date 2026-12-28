// Product names follow docs.cloud.google.com as of Dec 2026: Vertex AI is now
// "Gemini Enterprise Agent Platform", Agent Builder "has transitioned to become part of" it,
// and Vertex AI Search is being renamed "Agent Search".
export const AI_GOALS = [
  "Pick the lowest AI ladder rung that meets a scenario's requirements.",
  "Match Gemini models, Model Garden, Agent Platform and AI Hypercomputer to their jobs.",
  "Choose grounding over tuning when answers need fresh, traceable company data."
];

export const AI_QUESTIONS = [
  {
    domain: "Section 1.3 • AI Decision Ladder",
    prompt: "An insurer wants a Gemini-powered assistant that answers staff questions from 40,000 internal policy documents. Policies change every week, and every answer must point to the document it came from. The team has no ML engineers. What should the architect recommend?",
    options: [
      "Fine-tune a Gemini model on the policy documents each week, using supervised tuning.",
      "Put all 40,000 documents in the prompt of a long-context Gemini model on each request.",
      "Ground a Gemini model on the documents with RAG, using Agent Search.",
      "Train a custom language model on the documents, using AI Hypercomputer."
    ],
    answer: 2,
    rationale: "Grounding connects the model to your documents, anchors answers to those sources and reduces hallucinations; when policies change you update the indexed documents, not the model. Fine-tuning (the closest distractor) retrains model weights on labeled examples, so weekly changes would mean weekly retraining, and it does not by itself tie an answer to a source document. Custom training is the most expensive rung and needs ML engineers, and putting 40,000 documents in every prompt is slow, costly and exceeds context limits."
  },
  {
    domain: "Section 1.3 • Prebuilt AI APIs",
    prompt: "A retailer needs to tag millions of product photos with generic labels (shoe, bag, dress) and read the printed text on packaging. There is no labeled training data, and the team wants the least build and operations effort. What is the best first choice?",
    options: [
      "Call the prebuilt Cloud Vision API for label detection and text detection (OCR).",
      "Fine-tune a Gemini model on a set of labeled product images.",
      "Deploy an open vision model from Model Garden and serve it on a GKE cluster with GPUs.",
      "Train a custom image classifier on Cloud TPUs."
    ],
    answer: 0,
    rationale: "Generic labels and OCR are exactly what a prebuilt API covers: the Vision API returns generalized labels and extracts text with no training data and no model to host. Self-hosting an open model from Model Garden (the closest distractor) can work, but you would run and scale the serving infrastructure yourself. Fine-tuning and custom training both need labeled data the team does not have."
  },
  {
    domain: "Section 1.3 • AI Hypercomputer",
    prompt: "A research team will pre-train a large, matrix-heavy model over several weeks. They want Google-designed accelerators and container-based orchestration they already know from GKE. Which option fits best?",
    options: [
      "An N2 general-purpose custom machine type with extended memory.",
      "Tune a Gemini model in Agent Studio instead of pre-training.",
      "Accelerator-optimized Compute Engine VMs with NVIDIA GPUs, managed one VM at a time.",
      "AI Hypercomputer: Cloud TPUs orchestrated with Google Kubernetes Engine."
    ],
    answer: 3,
    rationale: "Cloud TPUs are Google's custom ASICs for ML, and the TPU docs list models dominated by matrix computations and models that train for weeks or months as TPU strengths; AI Hypercomputer pairs these accelerators with GKE for container-native scaling. The GPU option (the closest distractor) is a valid accelerator, but NVIDIA GPUs are not Google-designed and managing VMs one at a time ignores the GKE requirement. A CPU-only custom machine type has no accelerator, and tuning does not meet a pre-training requirement."
  }
];

export const AI_CHEAT_SHEET = {
  title: "Google Cloud AI & ML Solutions",
  leftHeader: "Scenario signal",
  rightHeader: "Exam rule",
  rows: [
    ["Common task (image labels, OCR, speech) and no training data", "Use a prebuilt Google AI API such as Cloud Vision API before any model work."],
    ["Answers must come from private or frequently changing documents, with sources", "Ground a Gemini model with RAG: Agent Search (formerly Vertex AI Search) or RAG Engine."],
    ["Prompting falls short and you have a sizable labeled dataset", "Tune the model (supervised fine-tuning or preference tuning) before training your own."],
    ["Scenario names a third-party or open model", "Discover, test and deploy it from Model Garden."],
    ["Build, deploy and govern AI agents", "Gemini Enterprise Agent Platform (formerly Vertex AI): ADK or Agent Studio, Agent Garden templates, Agent Runtime. Exam guide: Agent Builder."],
    ["Large-scale training or serving on GPUs or TPUs", "AI Hypercomputer: accelerators plus GKE or Cluster Director, with Spot, Flex-start, reservations or Dynamic Workload Scheduler."]
  ],
  traps: [
    "Custom training is the last rung. It costs the most data, time and operations, so pick it only when prebuilt, prompted, grounded and tuned options all miss the requirement.",
    "Older material uses Agent Builder for two things: the agent suite (now part of Gemini Enterprise Agent Platform) and the search product (now Agent Search). Read the scenario, not the label.",
    "Model Armor screens prompts and responses; Sensitive Data Protection discovers, classifies and de-identifies sensitive data. They complement each other."
  ]
};

export const AI_LADDER_TABLE = {
  id: "ai-ladder-table",
  title: "Ladder: prebuilt API to custom model",
  caption: "AI decision ladder: when to use each rung, the Google Cloud building block, and what pushes you to the next rung",
  headers: ["Rung", "Use when", "Google Cloud building block", "Move up when"],
  rows: [
    ["1. Prebuilt AI API", "The task is common (image labels, OCR, speech recognition) and generic output is fine", "Cloud Vision API, Speech-to-Text and other Google AI APIs", "Output must follow your own rules, data or reasoning"],
    ["2. Prompt a Gemini model", "You have little labeled data or need a quick prototype", "Gemini models on Gemini Enterprise Agent Platform; Agent Studio", "Answers need private or current facts"],
    ["3. Ground with your data (RAG)", "Answers must come from your documents and be traceable", "Agent Search (formerly Vertex AI Search), RAG Engine, Vector Search", "Quality or style still falls short with good context"],
    ["4. Tune a model", "Prompting is not enough and you have a sizable labeled dataset", "Supervised fine-tuning or preference tuning of Gemini; tunable models in Model Garden", "No base model fits your task or data"],
    ["5. Train a custom model", "You need full control of the model and its training", "Custom training (for example PyTorch) on AI Hypercomputer GPUs or TPUs, orchestrated with Agent Platform Pipelines", "Top rung: most data, cost and operations work"]
  ]
};
