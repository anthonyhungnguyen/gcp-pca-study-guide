import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import {
  MLOPS_QUESTIONS,
  MLOPS_CONSUMPTION_TABLE,
  MLOPS_PREBUILT_APIS_TABLE
} from "../../data/labs/mlops.js";
import { mapFigure, choices, flow, foldAway } from "../concept-maps.js";

export function renderMlopsDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">MLOps Pipelines, AI Hypercomputer &amp; Prebuilt AI (Sections 2.4 &amp; 2.5)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Operationalize custom ML on Agent Platform Pipelines so training, features, and drift checks are reproducible; match GPU/TPU consumption to preemption tolerance; and reach for specialized prebuilt APIs or Gemini Enterprise before building from scratch.
          </p>
        </div>
      </header>

      <div id="mlops-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">End-to-End ML Workflows on Agent Platform (Section 2.4)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Move from fragile notebooks to automated pipelines with shared features and continuous drift monitoring.</p>
        </div>
        <div id="mlops-pipeline-map"></div>
        <div id="mlops-consumption-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Prebuilt AI APIs, Gemini Enterprise &amp; Model Garden (Section 2.5)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Pick the specialized prebuilt service by input modality, or deploy an open model when a scenario names one.</p>
        </div>
        <div id="mlops-prebuilt-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Test Agent Platform Pipelines, DWS Flex-start GPU scheduling, and Document AI.</p>
          </div>
          <span id="mlops-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${MLOPS_QUESTIONS.length}</span>
        </div>
        <div id="mlops-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#mlops-cheat-sheet").appendChild(renderCheatSheet("mlops"));
  mountMlopsMaps(target);

  renderQuizList({
    container: target.querySelector("#mlops-quiz-container"),
    scoreEl: target.querySelector("#mlops-quiz-score"),
    questions: MLOPS_QUESTIONS,
    answersState: new Array(MLOPS_QUESTIONS.length).fill(null)
  });
}

function mountMlopsMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#mlops-pipeline-map",
    mapFigure({
      title: "Automated MLOps lifecycle on Gemini Enterprise Agent Platform",
      caption: "Cloud Run functions or Eventarc can trigger new pipeline runs whenever fresh training data lands in Cloud Storage or BigQuery.",
      body: flow(
        [
          { title: "Ingest & Feature Store", detail: "Consistent online/offline features stop training-serving skew", tone: "blue" },
          { title: "Agent Platform Pipelines", detail: "Serverless Kubeflow/TFX steps: validate → train → evaluate", tone: "teal" },
          { title: "Model Registry & Endpoint", detail: "Versioned approval gates + autoscaled serving", tone: "violet" },
          { title: "Model Monitoring", detail: "Alerts on feature skew and prediction drift", tone: "amber" }
        ],
        { label: "End-to-end MLOps pipeline" }
      )
    })
  );

  put(
    "#mlops-consumption-map",
    mapFigure({
      title: "AI Hypercomputer: how should you consume GPUs and TPUs?",
      body: choices({
        question: "What are the workload's uptime and duration needs?",
        columns: 4,
        options: [
          { when: "Steady 24/7 serving or continuous training", title: "Reservations + CUDs", detail: "Guaranteed capacity and maximum discount.", tone: "blue" },
          { when: "Bursty multi-node job (up to 7 days) that cannot be preempted", title: "DWS Flex-start", detail: "Queued co-scheduled blocks at a discount, no long lock-in.", tone: "violet" },
          { when: "Checkpointed batch inference or tuning that tolerates 30s preemption", title: "Spot VMs", detail: "60%–91% savings on excess accelerator capacity.", tone: "green" },
          { when: "Quick interactive notebook experiments", title: "On-Demand", detail: "No commitment; pay list price while running.", tone: "amber" }
        ]
      })
    })
  );
  put("#mlops-consumption-map", foldAway("AI Hypercomputer consumption table", [renderResponsiveTable(MLOPS_CONSUMPTION_TABLE)]));

  put(
    "#mlops-prebuilt-map",
    mapFigure({
      title: "Prebuilt AI APIs & Gemini Enterprise by input type",
      body: choices({
        question: "What input or business workflow are you automating?",
        columns: 3,
        options: [
          { when: "Invoices, receipts, contracts needing structured JSON", title: "Document AI", detail: "Specialized parsers + human-in-the-loop review.", tone: "blue" },
          { when: "Generic image tags, logos, explicit check or raw OCR", title: "Cloud Vision API", detail: "Zero training data needed.", tone: "teal" },
          { when: "Audio transcription, voicebots or video shot analysis", title: "Speech-to-Text / Gemini", detail: "Speech-to-Text for multi-language audio; Gemini models for video (Video Intelligence API is deprecated).", tone: "amber" },
          { when: "Employee intranet search & grounded doc synthesis", title: "Gemini Enterprise & NotebookLM", detail: "Cited answers across Workspace and enterprise connectors.", tone: "pink" },
          { when: "Open or partner weights (Llama, Mistral, Anthropic)", title: "Model Garden", detail: "Deploy to managed endpoints or GKE GPUs/TPUs.", tone: "violet" }
        ]
      })
    })
  );
  put("#mlops-prebuilt-map", foldAway("Prebuilt AI APIs comparison table", [renderResponsiveTable(MLOPS_PREBUILT_APIS_TABLE)]));
}
