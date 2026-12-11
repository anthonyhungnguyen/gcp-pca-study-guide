import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { AI_QUESTIONS, AI_LADDER_TABLE } from "../../data/labs/ai.js";

export function renderAiDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Google Cloud AI &amp; ML Solutions (Section 1.3)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Pick the least custom option that meets the requirement: a prebuilt API, then prompting a Gemini model, then grounding it with your data, then tuning, and only then training your own model. Each step up costs more data, money and operations work.
          </p>
        </div>
      </header>

      <div id="ai-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">The AI Decision Ladder</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">A study heuristic built from the docs: start at rung 1 and climb only when the scenario's data, quality or control needs force you to.</p>
        </div>
        <div id="ai-ladder-table-mount"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4 text-sm">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">What Each Named Product Is For</h2>
          <p class="prose-measure text-[var(--muted-foreground)]">Names changed in 2026. Current docs name first, exam guide name in parentheses.</p>
        </div>
        <ul class="prose-measure space-y-2 text-[var(--muted-foreground)] list-disc list-inside">
          <li><strong class="text-[var(--foreground)]">Gemini Enterprise Agent Platform (formerly Vertex AI):</strong> one platform to build, deploy, govern and optimize AI agents and model-based solutions. Agent Platform Pipelines runs serverless ML workflows defined with Kubeflow Pipelines or TFX.</li>
          <li><strong class="text-[var(--foreground)]">Gemini models (exam guide: Gemini LLMs):</strong> Google's frontier models, called through the platform. Prompt first; ground or tune only when the ladder says so.</li>
          <li><strong class="text-[var(--foreground)]">Agent tools on the platform (exam guide: Agent Builder):</strong> Agent Builder is now part of Gemini Enterprise Agent Platform. Build with the Agent Development Kit (code) or Agent Studio (low-code), start from Agent Garden templates, deploy on Agent Runtime.</li>
          <li><strong class="text-[var(--foreground)]">Model Garden:</strong> a model library to discover, test, customize and deploy models from Google and partners, plus open models. Use it when a scenario names a third-party or open model.</li>
          <li><strong class="text-[var(--foreground)]">Prebuilt Google AI APIs:</strong> ready-made models for common tasks, such as Cloud Vision API (labels, OCR) and Speech-to-Text. For enterprise search, use Agent Search (formerly Vertex AI Search).</li>
          <li><strong class="text-[var(--foreground)]">AI Hypercomputer:</strong> an integrated supercomputing system for AI and ML: NVIDIA GPUs and Cloud TPUs, GKE or Cluster Director to orchestrate, and consumption options (Spot VMs, Flex-start VMs, reservations, Dynamic Workload Scheduler for whole blocks of nodes).</li>
          <li><strong class="text-[var(--foreground)]">Gemini Enterprise:</strong> an intranet search, AI assistant and agentic platform for employees (the exam guide lists its AI Agents and NotebookLM features).</li>
        </ul>

        <div class="space-y-2">
          <h3 class="text-base font-bold">Securing AI</h3>
          <ul class="prose-measure space-y-2 text-[var(--muted-foreground)] list-disc list-inside">
            <li><strong class="text-[var(--foreground)]">Model Armor:</strong> screens LLM prompts and responses for prompt injection, jailbreaks, sensitive data and harmful content.</li>
            <li><strong class="text-[var(--foreground)]">Sensitive Data Protection:</strong> discovers, classifies and de-identifies sensitive data; Model Armor uses it to find sensitive data in prompts and model responses.</li>
          </ul>
          <p class="prose-measure text-[var(--muted-foreground)]">Details: <a href="#deep-dives/security" class="font-medium text-[var(--link)] hover:underline">Security &amp; KMS lab</a>.</p>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice the ladder: prebuilt API, grounding versus tuning, and AI Hypercomputer.</p>
          </div>
          <span id="ai-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${AI_QUESTIONS.length}</span>
        </div>
        <div id="ai-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#ai-cheat-sheet").appendChild(renderCheatSheet("ai"));
  target.querySelector("#ai-ladder-table-mount").appendChild(renderResponsiveTable(AI_LADDER_TABLE));
  renderQuizList({
    container: target.querySelector("#ai-quiz-container"),
    scoreEl: target.querySelector("#ai-quiz-score"),
    questions: AI_QUESTIONS,
    answersState: new Array(AI_QUESTIONS.length).fill(null)
  });
}
