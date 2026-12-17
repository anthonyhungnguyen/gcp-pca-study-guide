import { renderCheatSheet } from "../cheat-sheet.js";
import { renderQuizList } from "../quiz.js";
import { renderResponsiveTable } from "../wizards.js";
import {
  PROVISIONING_QUESTIONS,
  PROVISIONING_STORAGE_CONTROLS_TABLE,
  PROVISIONING_TOOLING_TABLE
} from "../../data/labs/provisioning.js";
import { mapFigure, choices, flow, versus, foldAway } from "../concept-maps.js";

export function renderProvisioningDeepDive(target) {
  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Storage, Compute Provisioning &amp; Programmatic Tooling (Sections 2.2, 2.3 &amp; 5.2)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Enforce storage governance at the bucket boundary, automate compute fleets with MIGs or Infrastructure Manager (or lift vSphere intact to GCVE), and test offline with gcloud emulators before deploying via resilient SDKs.
          </p>
        </div>
      </header>

      <div id="provisioning-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Storage Governance &amp; Replication (Section 2.2)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Provision buckets for compliance, uniform IAM access, and predictable cross-region RPO before data lands.</p>
        </div>
        <div id="prov-storage-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Compute Provisioning, Patching &amp; IaC (Section 2.3)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Match the provisioning mechanism to whether you are scaling stateless VMs, patching OS fleets, or moving VMware estates intact.</p>
        </div>
        <div id="prov-compute-map"></div>
        <div id="prov-iac-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Programmatic Access, Emulators &amp; API Resilience (Section 5.2)</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Keep local development and CI fast and zero-cost with SDK emulators, and protect production API callers against transient throttling.</p>
        </div>
        <div id="prov-tooling-map"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice Bucket Lock, VMware Engine, local emulators, and Terraform state safety.</p>
          </div>
          <span id="provisioning-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${PROVISIONING_QUESTIONS.length}</span>
        </div>
        <div id="provisioning-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#provisioning-cheat-sheet").appendChild(renderCheatSheet("provisioning"));
  mountProvisioningMaps(target);

  renderQuizList({
    container: target.querySelector("#provisioning-quiz-container"),
    scoreEl: target.querySelector("#provisioning-quiz-score"),
    questions: PROVISIONING_QUESTIONS,
    answersState: new Array(PROVISIONING_QUESTIONS.length).fill(null)
  });
}

function mountProvisioningMaps(target) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#prov-storage-map",
    mapFigure({
      title: "Bucket governance: pick the right protection for the threat",
      body: choices({
        question: "What must the bucket guarantee?",
        columns: 4,
        options: [
          { when: "No per-object ACL drift; IAM only", title: "Uniform bucket-level access", detail: "Required by many enterprise Org Policies.", tone: "blue" },
          { when: "SEC/FINRA WORM: even Project Owners cannot delete early", title: "Retention Policy + Bucket Lock", detail: "Permanent once locked; Object Holds pause single-object deletion.", tone: "pink" },
          { when: "15-minute cross-region RPO target for objects", title: "Dual-region + Turbo Replication", detail: "Default async replication carries no RPO SLA.", tone: "teal" },
          { when: "Centralized VM, SQL & SAP backup vaulting", title: "Backup and DR Service", detail: "Application-consistent backups with immutable vaults.", tone: "violet" }
        ]
      })
    })
  );
  put("#prov-storage-map", foldAway("Storage governance & replication table", [renderResponsiveTable(PROVISIONING_STORAGE_CONTROLS_TABLE)]));

  put(
    "#prov-compute-map",
    mapFigure({
      title: "Compute provisioning & fleet management",
      body: choices({
        question: "What kind of compute fleet are you provisioning?",
        columns: 3,
        options: [
          { when: "Stateless VMs scaling across zones in one region", title: "Regional MIG + Instance Template", detail: "Add health checks for autohealing and predictive or metric autoscaling.", tone: "blue" },
          { when: "Patching OS packages and tracking inventory across VMs", title: "VM Manager (OS Config)", detail: "Automates OS patch jobs, OS policies, and vulnerability inventory.", tone: "teal" },
          { when: "Urgent exit of VMware vSphere/NSX VMs with zero re-architecture", title: "Google Cloud VMware Engine (GCVE)", detail: "Dedicated bare-metal vSphere stack; migrate live via VMware HCX.", tone: "amber" }
        ]
      })
    })
  );

  put(
    "#prov-iac-map",
    mapFigure({
      title: "Terraform: self-managed vs. Infrastructure Manager",
      body: versus(
        {
          title: "Self-managed Terraform + GCS backend",
          badge: "Your CI runner",
          tone: "blue",
          pros: ["Runs inside your existing GitHub Actions or Cloud Build pipeline", "GCS backend provides built-in state locking and Object Versioning"],
          cons: ["You manage runner auth (use WIF, not JSON keys) and state bucket setup"]
        },
        {
          title: "Infrastructure Manager",
          badge: "Managed GCP service",
          tone: "green",
          pros: ["Executes Terraform blueprints natively inside Google Cloud", "Manages state, preview, and Cloud Build execution automatically"],
          cons: ["GCP-scoped rather than a multi-cloud CI runner"]
        },
        { verdict: "Never commit terraform.tfstate to Git—store state in a versioned Cloud Storage bucket or let Infrastructure Manager own it." }
      )
    })
  );

  put(
    "#prov-tooling-map",
    mapFigure({
      title: "Developer inner loop to resilient production API calls",
      body: flow(
        [
          { title: "Local Emulators", detail: "Pub/Sub, Spanner, Firestore, Bigtable at $0", tone: "green" },
          { title: "Cloud Code / Shell", detail: "Pre-auth SDK, gcloud, bq, gcloud storage", tone: "blue" },
          { title: "Client Libraries + ADC", detail: "Never hardcode service account keys", tone: "violet" },
          { title: "Exponential Backoff", detail: "Truncated retry + jitter on 429 / 503", tone: "amber" }
        ],
        { label: "Programmatic development and runtime flow" }
      )
    })
  );
  put("#prov-tooling-map", foldAway("Programmatic tooling reference table", [renderResponsiveTable(PROVISIONING_TOOLING_TABLE)]));
}
