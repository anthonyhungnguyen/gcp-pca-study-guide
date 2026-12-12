import { MATRIX_TABLES } from "../../data/matrices.js";
import {
  STORAGE_QUESTIONS,
  STORAGE_TYPES_TABLE,
  DATA_PROCESSING_TABLE
} from "../../data/labs/storage.js";
import { renderResponsiveTable } from "../wizards.js";
import { renderQuizList } from "../quiz.js";
import { renderCheatSheet } from "../cheat-sheet.js";
import { mapFigure, choices, scale, flow, foldAway } from "../concept-maps.js";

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
        <div id="storage-lifecycle-mount"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">2. Choose the Database</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Start from the shape of the data and the query; the full selection matrix is folded below the map.</p>
        </div>
        <div id="storage-db-matrix-mount"></div>
      </section>

      <section class="pt-8 border-t border-[var(--card-border)] space-y-6">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">3. Choose the Data Processing Service</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Match the need, not the buzzword. Existing code is the strongest signal.</p>
        </div>
        <div id="storage-processing-mount"></div>
        <div id="storage-pipelines-mount"></div>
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
  mountStorageMaps(target, dbMatrix);

  renderQuizList({
    container: target.querySelector("#storage-quiz-container"),
    scoreEl: target.querySelector("#storage-quiz-score"),
    questions: STORAGE_QUESTIONS,
    answersState: new Array(STORAGE_QUESTIONS.length).fill(null)
  });
}

function mountStorageMaps(target, dbMatrix) {
  const put = (id, node) => target.querySelector(id).appendChild(node);

  put(
    "#storage-types-mount",
    mapFigure({
      title: "Who reads the data, and how?",
      caption: "The access path picks the storage type before anything else.",
      body: choices({
        columns: 3,
        options: [
          { when: "Many clients through an API; any data type, any scale", title: "Cloud Storage", detail: "Object. Pick the class by how often data is read.", tone: "blue" },
          { when: "Many VMs or GKE nodes share the same files over NFS", title: "Filestore", detail: "File. Fully managed NFS server.", tone: "teal" },
          { when: "A VM's disk that must survive stop or delete", title: "Hyperdisk or Persistent Disk", detail: "Block, durable and independent of the VM.", tone: "violet" },
          { when: "Scratch data you can lose or rebuild", title: "Local SSD", detail: "Block, temporary: lost if the VM stops, restarts or fails.", tone: "amber" },
          { when: "Records you query by key or with SQL", title: "A database", detail: "See step 2 below.", tone: "green" }
        ]
      })
    })
  );
  put("#storage-types-mount", foldAway("Object vs. file vs. block table", [renderResponsiveTable(STORAGE_TYPES_TABLE)]));

  put(
    "#storage-classes-mount",
    mapFigure({
      title: "Cloud Storage classes: the colder, the cheaper to keep and the dearer to read",
      body: scale({
        from: "Read often",
        to: "Read under once a year",
        items: [
          { title: "Standard", meta: ["Read frequently", "No minimum duration", "No retrieval fee"], tone: "blue" },
          { title: "Nearline", meta: ["About once a month", "30-day minimum", "Retrieval fee"], tone: "teal" },
          { title: "Coldline", meta: ["At most once a quarter", "90-day minimum", "Retrieval fee"], tone: "amber" },
          { title: "Archive", meta: ["Less than once a year", "365-day minimum", "Retrieval fee"], tone: "pink" }
        ]
      }),
      footnote: "Minimums: 30, 90, 365. Each is roughly the read interval the class is built for."
    })
  );

  put(
    "#storage-lifecycle-mount",
    mapFigure({
      title: "Lifecycle rule or Autoclass?",
      body: choices({
        question: "Do you know when objects go cold?",
        columns: 3,
        options: [
          { when: "Yes: access drops with age", title: "Lifecycle rule", detail: "SetStorageClass or Delete when an object reaches an age.", tone: "blue" },
          { when: "No: access is unknown or mixed", title: "Autoclass", detail: "Moves objects that are not accessed to colder classes, without retrieval or early deletion fees outside enablement charges.", tone: "green" },
          { when: "Other Google Cloud services read the bucket regularly", title: "Skip Autoclass", detail: "Not recommended for buckets other services read often.", tone: "error" }
        ]
      })
    })
  );

  put(
    "#storage-db-matrix-mount",
    mapFigure({
      title: "Which database? Match the shape of the data and the query",
      body: choices({
        columns: 3,
        options: [
          { when: "Relational on MySQL, PostgreSQL or SQL Server, in one region", title: "Cloud SQL", tone: "blue" },
          { when: "Enterprise PostgreSQL, Oracle migration or mixed transactions and analytics (HTAP)", title: "AlloyDB for PostgreSQL", tone: "violet" },
          { when: "Relational with global strong consistency and writes in several regions", title: "Spanner", detail: "Up to 99.999% availability.", tone: "pink" },
          { when: "Huge single-keyed data at low latency: time series, IoT", title: "Bigtable", detail: "Not a relational database.", tone: "amber" },
          { when: "Analytics over large datasets with SQL", title: "BigQuery", detail: "Serverless data warehouse.", tone: "teal" },
          { when: "Mobile or web JSON documents, live updates, offline sync", title: "Firestore", detail: "Add Memorystore for a sub-millisecond cache.", tone: "green" }
        ]
      })
    })
  );
  if (dbMatrix) {
    put("#storage-db-matrix-mount", foldAway("Full database selection matrix", [renderResponsiveTable({ ...dbMatrix, id: "storage-lab-db-table" })]));
  }

  put(
    "#storage-processing-mount",
    mapFigure({
      title: "Which processing service? Existing code is the strongest signal",
      body: choices({
        columns: 3,
        options: [
          { when: "Ingest events; decouple producers from consumers", title: "Pub/Sub", tone: "blue" },
          { when: "New batch or streaming pipeline that autoscales", title: "Dataflow", detail: "Runs Apache Beam.", tone: "teal" },
          { when: "Existing Spark, Hadoop or Hive jobs", title: "Dataproc", detail: "Now Managed Service for Apache Spark. No rewrite.", tone: "amber" },
          { when: "Data already in the warehouse; transform with SQL (ELT)", title: "BigQuery", tone: "violet" },
          { when: "Build ETL in a visual designer", title: "Cloud Data Fusion", tone: "pink" },
          { when: "Schedule and chain multi-step workflows", title: "Cloud Composer", detail: "Now Managed Service for Apache Airflow; DAGs of tasks.", tone: "green" }
        ]
      })
    })
  );
  put("#storage-processing-mount", foldAway("Data processing table", [renderResponsiveTable(DATA_PROCESSING_TABLE)]));

  const pipelines = document.createElement("div");
  pipelines.className = "space-y-3";
  const label = (text) => {
    const d = document.createElement("div");
    d.className = "text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]";
    d.textContent = text;
    return d;
  };
  pipelines.append(
    label("Streaming"),
    flow(
      [
        { title: "Pub/Sub", detail: "Ingests events", tone: "blue" },
        { title: "Dataflow", detail: "Processes the stream", tone: "teal" },
        { title: "BigQuery or Bigtable", detail: "Analytics or low-latency serving", tone: "violet" }
      ],
      { label: "Streaming pipeline" }
    ),
    label("Batch"),
    flow(
      [
        { title: "Cloud Storage", detail: "Files land", tone: "blue" },
        { title: "Dataflow, Dataproc or a BigQuery load", detail: "Transform on a schedule", tone: "amber" },
        { title: "BigQuery", detail: "Query with SQL", tone: "violet" }
      ],
      { label: "Batch pipeline" }
    )
  );
  put(
    "#storage-pipelines-mount",
    mapFigure({
      title: "Batch vs. streaming pipelines",
      body: pipelines,
      footnote: "Cloud Composer schedules and chains the batch steps."
    })
  );
}
