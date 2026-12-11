// Strings here are inserted with textContent/innerHTML: no angle brackets, no HTML entities.

export const STORAGE_GOALS = [
  "Choose object, file, block storage or a database for a given workload.",
  "Pick a Cloud Storage class, lifecycle rule or Autoclass from access patterns.",
  "Match a pipeline need to Dataflow, Dataproc, BigQuery, Pub/Sub, Data Fusion or Composer."
];

export const STORAGE_QUESTIONS = [
  {
    domain: "Section 1.3 • Storage",
    prompt: "A media app stores millions of user uploads in one Cloud Storage bucket. Some files are read daily, many are never read again, and nobody can predict which. The team wants storage costs to fall automatically without writing or tuning rules. What should the architect do?",
    options: [
      "Add a lifecycle rule that moves every object to Coldline after 30 days",
      "Create the bucket with Archive as the default storage class",
      "Enable Autoclass on the bucket",
      "Keep Standard storage and delete objects older than 90 days"
    ],
    answer: 2,
    rationale: "Autoclass transitions objects to colder classes when they are not accessed and is recommended when access patterns are unknown or unpredictable; it does not charge retrieval or early deletion fees outside enablement. The age-based lifecycle rule is the closest distractor, but it moves files that are still read often into Coldline, which has retrieval fees and a 90-day minimum storage duration."
  },
  {
    domain: "Section 1.3 • Storage",
    prompt: "A legacy application runs on several Compute Engine VMs that must all read and write the same files through an NFS mount. The company wants to move it without code changes and with the least operational overhead. Which storage option fits best?",
    options: [
      "A Filestore instance mounted by every VM",
      "A self-managed NFS server VM with a Persistent Disk attached",
      "A Local SSD on each VM, synced with a cron job",
      "A Cloud Storage bucket accessed through the JSON API"
    ],
    answer: 0,
    rationale: "Filestore instances are fully managed file servers that support NFS and many concurrent clients on the same file system. A self-managed NFS server VM would also work, but you patch, size and protect it yourself, which fails the least-overhead requirement. Local SSD is temporary storage, and the Cloud Storage API would require code changes."
  },
  {
    domain: "Section 1.3 • Data Processing",
    prompt: "A retailer runs hundreds of existing Apache Spark and Hive jobs on an on-premises Hadoop cluster. Leadership wants them on Google Cloud this quarter with as little redevelopment as possible. Which service should run the jobs?",
    options: [
      "Dataflow, after rewriting the jobs as Apache Beam pipelines",
      "Dataproc (now Managed Service for Apache Spark)",
      "Cloud Data Fusion, rebuilding each job in the visual designer",
      "Pub/Sub, publishing each job's input as messages"
    ],
    answer: 1,
    rationale: "Dataproc (Managed Service for Apache Spark) runs Spark, Hadoop and Hive and lets you move existing projects without redevelopment. Dataflow is the closest distractor: it is a strong choice for new batch and streaming pipelines, but it runs Apache Beam, so every Spark job would need a rewrite."
  }
];

export const STORAGE_CHEAT_SHEET = {
  title: "Storage, Databases & Data Processing",
  leftHeader: "Concept",
  rightHeader: "Exam rule",
  rows: [
    ["Object storage (Cloud Storage)", "Large-scale, durable storage for diverse data types. Choose the class by how often data is read."],
    ["Nearline, Coldline, Archive", "Read about monthly, at most quarterly, under once a year. Minimum storage 30, 90 and 365 days, plus retrieval fees."],
    ["Lifecycle rules vs Autoclass", "Known, age-based pattern: lifecycle rule (SetStorageClass or Delete). Unknown or unpredictable access: Autoclass."],
    ["File storage (Filestore)", "Fully managed NFS file servers shared by many VMs or GKE nodes."],
    ["Block storage", "Hyperdisk and Persistent Disk are durable and independent of the VM. Local SSD is temporary."],
    ["Data processing", "Pub/Sub ingests events. Dataflow runs new Beam batch and streaming pipelines. Dataproc runs existing Spark and Hadoop. Composer orchestrates."]
  ],
  traps: [
    "Local SSD data is lost if the VM stops, suspends, restarts, crashes or fails.",
    "Autoclass is not recommended if other Google Cloud services regularly read the bucket.",
    "Moving Spark jobs to Dataflow means rewriting them in Apache Beam; Dataproc avoids redevelopment."
  ]
};

export const STORAGE_TYPES_TABLE = {
  id: "storage-types-table",
  title: "Object vs File vs Block",
  caption: "Choosing between object, file and block storage on Google Cloud",
  headers: ["Type", "Service", "Choose it when", "Watch out"],
  rows: [
    ["Object", "Cloud Storage", "Large-scale, globally available, durable storage for diverse data types", "Pick the storage class by how often data is read"],
    ["File", "Filestore", "Many VMs or GKE nodes need the same files over NFS", "Pick a service tier, such as zonal or regional"],
    ["Block (durable)", "Hyperdisk, Persistent Disk", "VM disks that must survive stop or delete; high-IOPS work such as transaction processing", "Hyperdisk sets performance apart from size; Persistent Disk performance grows with capacity"],
    ["Block (temporary)", "Local SSD", "Temporary data you can afford to lose or rebuild", "Data is lost if the VM stops, suspends, restarts or fails"]
  ]
};

export const STORAGE_CLASSES_TABLE = {
  id: "storage-classes-table",
  title: "Cloud Storage classes (common exam set)",
  caption: "Cloud Storage classes by access frequency and minimum storage duration",
  headers: ["Class", "Read or modify about", "Minimum storage duration", "Retrieval fees"],
  rows: [
    ["Standard", "Frequently", "None", "None"],
    ["Nearline", "Once a month or less", "30 days", "Yes"],
    ["Coldline", "At most once a quarter", "90 days", "Yes"],
    ["Archive", "Less than once a year", "365 days", "Yes"]
  ]
};

export const DATA_PROCESSING_TABLE = {
  id: "data-processing-table",
  title: "Data processing: which service?",
  caption: "Choosing a Google Cloud data processing service by need",
  headers: ["Need", "Choose", "Why"],
  rows: [
    ["Ingest events and decouple producers from consumers", "Pub/Sub", "Asynchronous, scalable messaging; feed it to a stream processor such as Dataflow"],
    ["New batch or streaming pipeline that should autoscale", "Dataflow", "Unified stream and batch processing on Apache Beam; adds or removes worker VMs as needed"],
    ["Existing Spark, Hadoop or Hive jobs", "Dataproc (now Managed Service for Apache Spark)", "Move existing projects without redevelopment"],
    ["Data already in the warehouse; transform with SQL (ELT)", "BigQuery", "Fully managed, serverless warehouse; SQL, DML and streaming ingestion"],
    ["Build ETL pipelines in a visual designer", "Cloud Data Fusion", "Fully managed data integration on CDAP; design sources, transforms and sinks in a web UI"],
    ["Schedule and chain multi-step workflows across services", "Cloud Composer (now Managed Service for Apache Airflow)", "Fully managed Apache Airflow; workflows are DAGs of tasks"]
  ]
};
