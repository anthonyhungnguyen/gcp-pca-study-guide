import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import {
  OPERATIONS_QUESTIONS,
  OPERATIONS_SUPPORT_TIERS_TABLE,
  OPERATIONS_TESTING_TABLE
} from "../../data/labs/operations.js";
import { mapFigure, choices, flow, foldAway } from "../concept-maps.js";

export function renderOperationsDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Business Processes, Quality &amp; Production Readiness (Sections 4.2 &amp; 6.4–6.6)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Cloud success fails on people and launches more often than servers. Pair a Cloud Center of Excellence and FinOps showback with pre-launch quota checks, Premium Customer Care for peak events, CI/CD quality gates, and proactive load, chaos, and penetration testing.
          </p>
        </div>
      </header>

      <div id="operations-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Organizational Change, Skills &amp; FinOps Processes (Section 4.2)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Align stakeholders on KPIs, build a Cloud Center of Excellence (CCoE), and guide teams through the CapEx-to-OpEx shift.</p>
        </div>
        <div id="ops-business-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Launch Readiness &amp; Customer Care Tiers (Section 6.4)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Reduce operational toil with managed services, request quotas early, and pick the support SLA that matches business impact.</p>
        </div>
        <div id="ops-support-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Quality Control &amp; Production Reliability Testing (Sections 6.5 &amp; 6.6)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Catch defects before deploy with CI/CD quality gates, and validate scale, failover, and security with load, chaos, and pen testing.</p>
        </div>
        <div id="ops-testing-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice change management, Premium Support, quota planning, and pen-testing rules.</p>
          </div>
          <span id="operations-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${OPERATIONS_QUESTIONS.length}</span>
        </div>
        <div id="operations-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#operations-cheat-sheet").appendChild(renderCheatSheet("operations"));
  mountOperationsMaps(target);

  renderQuizList({
    container: target.querySelector("#operations-quiz-container"),
    scoreEl: target.querySelector("#operations-quiz-score"),
    questions: OPERATIONS_QUESTIONS,
    answersState: new Array(OPERATIONS_QUESTIONS.length).fill(null)
  });
}

function mountOperationsMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#ops-business-map",
    mapFigure({
      title: "Driving cloud adoption across stakeholders and teams",
      body: flow(
        [
          { title: "Stakeholder Alignment", detail: "Translate latency & risk into KPIs/ROI", tone: "pink" },
          { title: "Skills Readiness", detail: "Favor managed services + targeted training", tone: "blue" },
          { title: "Cloud Center of Excellence", detail: "Shared landing zones, ADRs & templates", tone: "teal" },
          { title: "CapEx → OpEx Governance", detail: "Labels, budgets & showback/chargeback", tone: "green" }
        ],
        { label: "Business process adoption flow" }
      )
    })
  );

  put(
    "#ops-support-map",
    mapFigure({
      title: "Which Google Cloud Customer Care tier?",
      body: choices({
        question: "What response SLA and launch help does the workload need?",
        columns: 4,
        options: [
          { when: "Billing/account cases only (sandboxes)", title: "Basic", detail: "Docs and community support.", tone: "muted" },
          { when: "Dev/test; 4-hour P2 in business hours", title: "Standard", detail: "Unlimited technical cases during local hours.", tone: "blue" },
          { when: "Production; 1-hour P1, 24/7 coverage", title: "Enhanced", detail: "24/7 P1/P2 + Active Assist guidance.", tone: "teal" },
          { when: "Mission-critical launch; 15-min P1 + TAM", title: "Premium", detail: "Dedicated TAM + Event Management Service.", tone: "violet" }
        ]
      }),
      footnote: "Before major events (Black Friday, migrations), request vCPU/API quotas weeks early and book Event Management Service."
    })
  );
  put("#ops-support-map", foldAway("Customer Care tiers table", [renderResponsiveTable(OPERATIONS_SUPPORT_TIERS_TABLE)]));

  put(
    "#ops-testing-map",
    mapFigure({
      title: "Quality gates and production testing by what they prove",
      body: choices({
        question: "What failure mode are you trying to uncover?",
        columns: 4,
        options: [
          { when: "Regressions, CVEs or Terraform policy drift before prod", title: "CI/CD Quality Gates", detail: "Unit/integration tests, Artifact Analysis, policy-as-code.", tone: "blue" },
          { when: "Autoscaling lag, p99 spikes or DB connection limits", title: "Load & Soak Testing", detail: "Replay peak traffic in staging before cutover.", tone: "teal" },
          { when: "Unverified zone failover or broken alerting runbooks", title: "Chaos Engineering", detail: "Controlled fault injection with blast-radius abort switch.", tone: "amber" },
          { when: "Exploitable app/IAM flaws (no prior GCP permission needed)", title: "Penetration Testing", detail: "Allowed on your own projects under Google's AUP (no shared DoS).", tone: "pink" }
        ]
      })
    })
  );
  put("#ops-testing-map", foldAway("Quality & production testing table", [renderResponsiveTable(OPERATIONS_TESTING_TABLE)]));
}
