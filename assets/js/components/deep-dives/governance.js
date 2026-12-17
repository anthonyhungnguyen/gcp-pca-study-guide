import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import {
  GOVERNANCE_QUESTIONS,
  GOVERNANCE_AUDIT_LOGS_TABLE,
  GOVERNANCE_COMPLIANCE_TABLE
} from "../../data/labs/governance.js";
import { mapFigure, choices, scopeBox, pipeline, foldAway } from "../concept-maps.js";

export function renderGovernanceDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">IAM, Resource Hierarchy &amp; Compliance (Sections 3.1 &amp; 3.2)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Design Organizations, Folders, and Projects so IAM Allow policies never leak downward; enforce non-overridable guardrails with Organization Policies and Deny policies; and prove compliance with Data Access Audit Logs, Assured Workloads, and Access Transparency.
          </p>
        </div>
      </header>

      <div id="governance-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Resource Hierarchy &amp; Policy Evaluation (Section 3.1)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Allow permissions accumulate downward; Deny policies and Organization Policies act as hard guardrails that Project Owners cannot bypass.</p>
        </div>
        <div id="gov-hierarchy-map"></div>
        <div id="gov-roles-map"></div>
        <div id="gov-eval-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Compliance Frameworks &amp; Cloud Audit Logs (Section 3.2)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Know which audit streams are free and always on versus which ones must be turned on explicitly for HIPAA, PCI-DSS, and GDPR.</p>
        </div>
        <div id="gov-audit-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice IAM inheritance, separation of duties, Data Access logs, and Assured Workloads.</p>
          </div>
          <span id="governance-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${GOVERNANCE_QUESTIONS.length}</span>
        </div>
        <div id="governance-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#governance-cheat-sheet").appendChild(renderCheatSheet("governance"));
  mountGovernanceMaps(target);

  renderQuizList({
    container: target.querySelector("#governance-quiz-container"),
    scoreEl: target.querySelector("#governance-quiz-score"),
    questions: GOVERNANCE_QUESTIONS,
    answersState: new Array(GOVERNANCE_QUESTIONS.length).fill(null)
  });
}

function mountGovernanceMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#gov-hierarchy-map",
    mapFigure({
      title: "Separation of duties across Organizations, Folders and Projects",
      caption: "Allow policies flow downward and cannot be subtracted at child levels; place KMS keys and Shared VPC hosts in dedicated governance projects.",
      body: scopeBox({
        title: "Organization",
        tag: "Org Policies + Org Admins",
        tone: "violet",
        chips: ["iam.disableServiceAccountKeyCreation", "compute.vmExternalIpAccess", "gcp.resourceLocations"],
        children: [
          {
            title: "Shared Infra & Security Folder",
            tag: "Restricted teams",
            tone: "blue",
            chips: ["Host VPC Project (NetOps)", "Cloud KMS Key Project (SecOps)", "Central Logging Sink Project"]
          },
          {
            title: "Workload Folders (Prod / Non-Prod)",
            tag: "App teams",
            tone: "teal",
            chips: ["Service Projects (App IAM only)", "Separate Dev / Staging / Prod billing & quotas"]
          }
        ]
      })
    })
  );

  put(
    "#gov-roles-map",
    mapFigure({
      title: "Which IAM role type and access control?",
      body: choices({
        question: "How tightly must you scope permissions?",
        columns: 4,
        options: [
          { when: "Legacy coarse roles (Owner, Editor, Viewer)", title: "Basic Roles (Avoid)", detail: "Too broad for production; fail least-privilege audits.", tone: "error" },
          { when: "Standard service-level duties (90% of use cases)", title: "Predefined Roles", detail: "Google-maintained and updated with new permissions.", tone: "green" },
          { when: "Predefined role is still too broad for a strict audit", title: "Custom Roles", detail: "Exact permissions list, but your team owns maintenance.", tone: "amber" },
          { when: "Temporary incident access or resource-name rules", title: "IAM Conditions + PAM", detail: "Grant roles only within a time window or tag/prefix match.", tone: "blue" }
        ]
      })
    })
  );

  put(
    "#gov-eval-map",
    mapFigure({
      title: "How Google Cloud evaluates an IAM request",
      body: pipeline(
        [
          { title: "Organization Policy & VPC-SC", tag: "Hard boundary", detail: "Resource constraints and API data perimeters block forbidden shapes or cross-project copies.", tone: "pink" },
          { title: "IAM Deny Policies", tag: "Explicit deny wins", detail: "Any matching Deny rule at Org, Folder, or Project blocks the action immediately.", tone: "error" },
          { title: "IAM Allow Policies (Union)", tag: "Additive downward", detail: "If any Allow binding (plus Conditions) matches at Org, Folder, Project, or Resource, allow.", tone: "green", pass: "No Allow binding matches → implicit deny" }
        ],
        { stopLabel: "Decides immediately", passLabel: "Passes check: next gate" }
      )
    })
  );

  put(
    "#gov-audit-map",
    mapFigure({
      title: "Cloud Audit Logs & compliance guardrails",
      body: choices({
        question: "What compliance or audit evidence do you need?",
        columns: 3,
        options: [
          { when: "Who changed IAM or created resources? (Free, 400d)", title: "Admin Activity & System Event", detail: "Always ON by default; cannot be disabled.", tone: "blue" },
          { when: "Who read GCS objects or queried SQL? (HIPAA/PCI)", title: "Data Access Audit Logs", detail: "OFF by default (except BigQuery); 30-day retention, billed.", tone: "amber" },
          { when: "EU residency + Google support visibility", title: "Assured Workloads + Access Transparency", detail: "Enforces regional boundaries and logs Google staff access.", tone: "violet" }
        ]
      }),
      footnote: "Memory hook: Admin & System = 400 days free ON; Policy Denied = 30d ON; Data Access = 30d paid OFF (except BigQuery)."
    })
  );
  put(
    "#gov-audit-map",
    foldAway("Cloud Audit Logs & Compliance tables", [
      renderResponsiveTable(GOVERNANCE_AUDIT_LOGS_TABLE),
      renderResponsiveTable(GOVERNANCE_COMPLIANCE_TABLE)
    ])
  );
}
