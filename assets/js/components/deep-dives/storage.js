import { MATRIX_TABLES } from "../../data/matrices.js";
import {
  STORAGE_QUESTIONS,
  STORAGE_TYPES_TABLE,
  STORAGE_CLASSES_TABLE,
  DATA_PROCESSING_TABLE
} from "../../data/labs/storage.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";

export function renderStorageDeepDive(target) {
  const dbMatrix = MATRIX_TABLES.find((t) => t.id === "storage-table");

  target.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-5 border-b border-[var(--card-border)] pb-6">
        <div class="space-y-2">
          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Storage, Databases &amp; Data Processing (Section 1.3)</h1>
          <p class="prose-measure text-[var(--muted-foreground)]">
            <strong>The Big Idea:</strong> Start from how the data is accessed: objects over an API, shared files over NFS, or disks attached to a VM. Then pick the cheapest class or database that meets that pattern, and the processing service that matches the code you already have.
          </p>
        </div>
      </header>

      <div id="storage-cheat-sheet"></div>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">1. Choose the Storage Type</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Ask who reads the data and how: many clients through an API, many VMs through a shared mount, or a VM through an attached disk.</p>
        </div>
        <div id="storage-types-mount"></div>
        <div id="storage-classes-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Lifecycle Rules or Autoclass?</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Predictable, age-based access:</strong> a lifecycle rule with <code>SetStorageClass</code> or <code>Delete</code> when an object reaches an <code>age</code>.</li>
            <li><strong class="text-[var(--foreground)]">Unknown or mixed access:</strong> Autoclass moves objects that are not accessed to colder classes, without retrieval or early deletion fees outside enablement charges.</li>
            <li><strong class="text-[var(--foreground)]">Skip Autoclass</strong> when other Google Cloud services regularly read the bucket.</li>
          </ul>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">2. Choose the Database</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Use the site's selection matrix, then apply these tie-breakers.</p>
        </div>
        <div id="storage-db-matrix-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Database Decision Rules</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Managed relational database on MySQL, PostgreSQL or SQL Server:</strong> Cloud SQL.</li>
            <li><strong class="text-[var(--foreground)]">Relational with global strong consistency across regions:</strong> Spanner.</li>
            <li><strong class="text-[var(--foreground)]">Huge single-keyed data at low latency (time series, IoT):</strong> Bigtable. It is not a traditional relational database.</li>
            <li><strong class="text-[var(--foreground)]">Analytics over large datasets with SQL:</strong> BigQuery.</li>
          </ul>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">3. Choose the Data Processing Service</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Match the need, not the buzzword. Existing code is the strongest signal.</p>
        </div>
        <div id="storage-processing-mount"></div>
        <div class="prose-measure space-y-2 text-sm">
          <h3 class="text-base font-semibold">Batch vs. Streaming</h3>
          <ul class="list-disc pl-5 space-y-1.5 text-[var(--muted-foreground)]">
            <li><strong class="text-[var(--foreground)]">Streaming:</strong> Pub/Sub ingests events, Dataflow processes them, and results land in BigQuery or Bigtable.</li>
            <li><strong class="text-[var(--foreground)]">Batch:</strong> files land in Cloud Storage, then Dataflow, Dataproc or a BigQuery load and SQL transform runs on a schedule set by Cloud Composer.</li>
          </ul>
        </div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 class="text-xl font-bold">Quick Recall Check</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Practice storage classes, file storage and Spark migration choices.</p>
          </div>
          <span id="storage-quiz-score" class="text-sm font-semibold tabular-nums" aria-live="polite">Score: 0 / ${STORAGE_QUESTIONS.length}</span>
        </div>
        <div id="storage-quiz-container"></div>
      </section>
    </article>
  `;

  target.querySelector("#storage-cheat-sheet").appendChild(renderCheatSheet("storage"));
  target.querySelector("#storage-types-mount").appendChild(renderResponsiveTable(STORAGE_TYPES_TABLE));
  target.querySelector("#storage-classes-mount").appendChild(renderResponsiveTable(STORAGE_CLASSES_TABLE));
  if (dbMatrix) {
    target.querySelector("#storage-db-matrix-mount").appendChild(renderResponsiveTable({ ...dbMatrix, id: "storage-lab-db-table" }));
  }
  target.querySelector("#storage-processing-mount").appendChild(renderResponsiveTable(DATA_PROCESSING_TABLE));

  renderQuizList({
    container: target.querySelector("#storage-quiz-container"),
    scoreEl: target.querySelector("#storage-quiz-score"),
    questions: STORAGE_QUESTIONS,
    answersState: new Array(STORAGE_QUESTIONS.length).fill(null)
  });
}
