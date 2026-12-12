import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import { REQUIREMENTS_QUESTIONS, REQUIREMENTS_INTEGRATION_TABLE } from "../../data/labs/requirements.js";
import { mapFigure, flow, choices, scopeBox, tradeoffs, foldAway } from "../concept-maps.js";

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
        <div id="requirements-goal-map"></div>
        <div id="requirements-fnf-map"></div>
        <div id="requirements-bcp-map"></div>
        <ul class="prose-measure list-disc pl-5 space-y-1.5 text-sm text-[var(--muted-foreground)]">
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
        <div id="requirements-integration-map"></div>
        <div id="requirements-tradeoffs-map"></div>
        <div id="requirements-retire-map"></div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Design Decision Trade-offs</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li>Pick the simplest option that meets the stated requirement, not the most powerful one.</li>
              <li>Record the decision, the rejected option and why (an architecture decision record).</li>
            </ul>
          </div>
          <div class="space-y-2.5">
            <h3 class="text-base font-semibold">Workload Disposition: When to Deprecate</h3>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
              <li><strong ${LI_STRONG}>Build, buy or modify:</strong> see the FinOps lab.</li>
              <li>Never migrate what you plan to retire.</li>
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
            <div id="requirements-assist-map"></div>
            <ul class="prose-measure list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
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
  mountRequirementsMaps(target);
  renderQuizList({
    container: target.querySelector("#requirements-quiz-container"),
    scoreEl: target.querySelector("#requirements-quiz-score"),
    questions: REQUIREMENTS_QUESTIONS,
    answersState: new Array(REQUIREMENTS_QUESTIONS.length).fill(null)
  });
}

function mountRequirementsMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#requirements-goal-map",
    mapFigure({
      title: "From business goal to a reviewed design",
      body: flow(
        [
          { title: "Business outcome", detail: "Who the users are and what should change", tone: "pink" },
          { title: "KPIs", detail: "Agreed up front; an outcome, not activity", tone: "amber" },
          { title: "Requirements", detail: "Functional and non-functional", tone: "blue" },
          { title: "Simplest design", detail: "That meets the requirements", tone: "teal" },
          { title: "Well-Architected review", detail: "Check all six pillars", tone: "green" }
        ],
        { label: "From business goal to design" }
      ),
      footnote: "ROI = (benefit − cost) ÷ cost over a stated period."
    })
  );

  put(
    "#requirements-fnf-map",
    mapFigure({
      title: "Functional or non-functional?",
      body: choices({
        question: "Is it what the system does, or how well and where it runs?",
        options: [
          { when: "What it does: features, user actions, integrations", title: "Functional", detail: "Example: export invoices as PDF; filter by date.", tone: "blue" },
          { when: "How well and where: latency, availability, scale, residency, compliance, cost", title: "Non-functional", detail: "Example: 95% of exports under 5 seconds; data stays in the EU. These usually decide the architecture.", tone: "violet" }
        ]
      })
    })
  );

  put(
    "#requirements-bcp-map",
    mapFigure({
      title: "Business continuity contains disaster recovery",
      body: scopeBox({
        title: "Business continuity plan",
        tag: "Keeps the business running",
        tone: "amber",
        chips: ["People", "Processes", "Suppliers", "Communications"],
        children: [
          {
            title: "Disaster recovery",
            tag: "The technical part",
            tone: "blue",
            chips: ["RTO and RPO targets", "Backups", "Failover"],
            detail: "Taught in the HA, DR and Latency lab."
          }
        ]
      })
    })
  );

  put(
    "#requirements-integration-map",
    mapFigure({
      title: "Which integration pattern?",
      body: choices({
        question: "Does the caller need an answer now?",
        columns: 4,
        options: [
          { when: "Yes: a partner, mobile or web client waits for the reply", title: "Synchronous API: Apigee", detail: "Watch out: the caller fails or slows when the backend does.", tone: "blue" },
          { when: "No: the producer must not wait, or several systems react to one event", title: "Messaging: Pub/Sub", detail: "Watch out: make consumers idempotent; ordering needs ordering keys.", tone: "green" },
          { when: "No: large periodic files, hours of delay are fine", title: "Batch: Storage Transfer Service", detail: "Watch out: data is only as fresh as the last run.", tone: "amber" },
          { when: "No: keep a copy of an operational database for analytics", title: "CDC: Datastream", detail: "Watch out: copies rows, not business events.", tone: "violet" }
        ]
      })
    })
  );
  put("#requirements-integration-map", foldAway("Integration patterns table", [renderResponsiveTable(REQUIREMENTS_INTEGRATION_TABLE)]));

  put(
    "#requirements-tradeoffs-map",
    mapFigure({
      title: "Every design choice moves at least two pillars",
      body: tradeoffs([
        { choice: "Add more regions", effects: [["Reliability", "up"], ["Cost optimization", "down"]] },
        { choice: "Use managed services", effects: [["Operational excellence: less toil", "up"], ["Provider independence", "down"]] }
      ])
    })
  );

  put(
    "#requirements-retire-map",
    mapFigure({
      title: "Retiring a workload safely",
      caption: "Deprecate when usage or value is low, another system already does the job, or the platform is unsupported.",
      body: flow(
        [
          { title: "Confirm owners and dependencies", tone: "blue" },
          { title: "Keep data per retention rules", tone: "teal" },
          { title: "Move users", tone: "violet" },
          { title: "Decommission", tone: "green" }
        ],
        { label: "Steps to retire a workload" }
      )
    })
  );

  put(
    "#requirements-assist-map",
    flow(
      [
        { title: "Describe requirements", detail: "In natural language", tone: "blue", small: true },
        { title: "Suggested architecture", detail: "With a diagram", tone: "teal", small: true },
        { title: "Refine", detail: "In Application Design Center", tone: "violet", small: true },
        { title: "Deploy", detail: "As Terraform", tone: "green", small: true }
      ],
      { label: "Designing with Gemini Cloud Assist", vertical: true }
    )
  );
}
