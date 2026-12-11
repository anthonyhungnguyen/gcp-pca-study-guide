import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { REQUIREMENTS_QUESTIONS, REQUIREMENTS_INTEGRATION_TABLE } from "../../data/labs/requirements.js";

const LI_STRONG = 'class="text-[var(--foreground)]"';

export function renderRequirementsDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Requirements &amp; Well-Architected Design (Sections 1.1, 1.2 &amp; 1.5)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Start from the business outcome, turn it into functional and non-functional requirements with measurable KPIs, then pick the simplest design that meets them and check it against the Well-Architected pillars.
          </p>
        </div>
      </header>

      <div id="requirements-cheat-sheet"></div>

      <section class="space-y-4">
        <h2 class="text-xl font-bold">From Business Goal to Requirements</h2>
        <ul class="prose-measure list-disc pl-5 space-y-1.5 text-sm text-[var(--muted-foreground)]">
          <li><strong ${LI_STRONG}>Use case and product strategy:</strong> who the users are, what outcome the business wants, what will change.</li>
          <li><strong ${LI_STRONG}>Functional:</strong> what the system does (features, user actions, integrations).</li>
          <li><strong ${LI_STRONG}>Non-functional:</strong> how well and where it runs (latency, availability, scale, data residency, compliance, cost). These usually decide the architecture.</li>
          <li><strong ${LI_STRONG}>Business continuity plan:</strong> keeps critical business functions running (people, processes, suppliers, communications). DR is its technical part; see the HA, DR and Latency lab.</li>
          <li><strong ${LI_STRONG}>Supporting the application design:</strong> hand developers testable constraints (SLOs, API contracts, data ownership).</li>
          <li><strong ${LI_STRONG}>Success measurements:</strong> agree KPIs before building and tie them to the business goal (conversion rate, cost per order, release frequency). ROI = (benefit − cost) ÷ cost over a stated period. "VMs migrated" is activity, not success.</li>
          <li><strong ${LI_STRONG}>Security, compliance and observability:</strong> capture them as non-functional requirements from day one (data residency, encryption, audit, SLOs and alerting). They are taught in the <a href="#deep-dives/security" class="font-medium text-[var(--link)] hover:underline">Security &amp; KMS</a> and <a href="#deep-dives/sre" class="font-medium text-[var(--link)] hover:underline">SRE &amp; Cloud Ops</a> labs.</li>
        </ul>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Integration, Data Movement &amp; Trade-offs</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Pick the pattern from two questions: does the caller need an answer now, and how fresh must the data be?</p>
        </div>
        <div id="requirements-integration-table-mount"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Design Decision Trade-offs</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>Every choice moves at least two pillars: more regions raise reliability and cost; managed services cut toil but add provider dependency.</li>
              <li>Pick the simplest option that meets the stated requirement, not the most powerful one.</li>
              <li>Record the decision, the rejected option and why (an architecture decision record).</li>
            </ul>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Workload Disposition: When to Deprecate</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong ${LI_STRONG}>Build, buy or modify:</strong> see the FinOps lab.</li>
              <li><strong ${LI_STRONG}>Deprecate</strong> when usage or value is low, another system already does the job, or the platform is unsupported.</li>
              <li><strong ${LI_STRONG}>Retire safely:</strong> confirm owners and dependencies, keep data per retention rules, move users, then decommission. Never migrate what you plan to retire.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <h2 class="text-xl font-bold">Google Cloud Well-Architected Framework</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">The Six Pillars</h3>
            <ol class="prose-measure list-decimal pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong ${LI_STRONG}>Operational excellence:</strong> deploy, operate, monitor and manage workloads efficiently.</li>
              <li><strong ${LI_STRONG}>Security, privacy, and compliance:</strong> protect data and workloads and meet regulatory requirements.</li>
              <li><strong ${LI_STRONG}>Reliability:</strong> resilient, highly available workloads.</li>
              <li><strong ${LI_STRONG}>Cost optimization:</strong> maximize the business value of your Google Cloud spend.</li>
              <li><strong ${LI_STRONG}>Performance optimization:</strong> design and tune resources for optimal performance.</li>
              <li><strong ${LI_STRONG}>Sustainability:</strong> environmentally sustainable workloads.</li>
            </ol>
            <p class="prose-measure text-[var(--muted-foreground)]">Exam rule: map the requirement to a pillar, then pick the answer that meets it without breaking another. Cross-pillar perspectives also exist for AI and ML and for financial services.</p>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Gemini Cloud Assist</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong ${LI_STRONG}>Design:</strong> describe requirements in natural language and get a suggested architecture with a diagram; refine it in Application Design Center and deploy it as Terraform.</li>
              <li><strong ${LI_STRONG}>Investigations:</strong> diagnose issues and trace root causes from logs, errors or a plain-language prompt.</li>
              <li><strong ${LI_STRONG}>Cost:</strong> ask natural-language questions about cloud spend, trends and waste.</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <h2 class="text-xl font-bold">Envisioning Future Improvements (Section 1.5)</h2>
        <ul class="prose-measure list-disc pl-5 space-y-1.5 text-sm text-[var(--muted-foreground)]">
          <li><strong ${LI_STRONG}>Cloud-first design:</strong> default to managed and serverless services so improvements arrive without re-architecture; self-manage only when a requirement forces it.</li>
          <li><strong ${LI_STRONG}>Design for change:</strong> loosely coupled services behind APIs and events, plus infrastructure as code, so parts can be swapped.</li>
          <li><strong ${LI_STRONG}>Evolving business needs:</strong> revisit requirements and KPIs regularly and re-run a Well-Architected review after major changes.</li>
          <li><strong ${LI_STRONG}>Technology improvements:</strong> adopt managed features that replace custom code, then retire the old path.</li>
        </ul>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Classify requirements, choose an integration pattern and decide when to retire a workload.</p>
          </div>
          <span id="requirements-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${REQUIREMENTS_QUESTIONS.length}</span>
        </div>
        <div id="requirements-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#requirements-cheat-sheet").appendChild(renderCheatSheet("requirements"));
  target.querySelector("#requirements-integration-table-mount").appendChild(renderResponsiveTable(REQUIREMENTS_INTEGRATION_TABLE));
  renderQuizList({
    container: target.querySelector("#requirements-quiz-container"),
    scoreEl: target.querySelector("#requirements-quiz-score"),
    questions: REQUIREMENTS_QUESTIONS,
    answersState: new Array(REQUIREMENTS_QUESTIONS.length).fill(null)
  });
}
