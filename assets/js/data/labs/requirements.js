// Sources checked: docs.cloud.google.com/architecture/framework, /gemini/docs/cloud-assist/overview,
// /cloud-assist/design-application, /pubsub/docs/overview, /apigee/docs/api-platform/get-started/what-apigee,
// /storage-transfer/docs/overview, /datastream/docs/overview, /pubsub/docs/ordering, /pubsub/docs/subscription-properties.
// Strings are inserted with textContent: write "and", not HTML entities, and avoid angle brackets.

export const REQUIREMENTS_GOALS = [
  "Separate functional from non-functional requirements and tie them to KPIs",
  "Choose sync API, async messaging, batch transfer or CDC for an integration",
  "Review a design against the six Well-Architected Framework pillars"
];

export const REQUIREMENTS_QUESTIONS = [
  {
    domain: "Requirements Check 1",
    prompt: "A product owner gives you the backlog for a new invoicing app: users can export invoices as PDF; exports finish in under 5 seconds for 95% of requests; invoice data must stay in the EU; users can filter invoices by date. Which items are non-functional requirements that should shape the architecture first?",
    options: [
      "PDF export and date filtering, because they define what users can do",
      "The 5-second export target and EU data residency, because they limit region, capacity and service choices",
      "All four equally, because every backlog item is a requirement",
      "Only EU data residency, because performance targets belong in the SLA rather than the requirements"
    ],
    answer: 1,
    rationale: "A latency target and a residency rule describe how well and where the system must run, so they are non-functional and they constrain region, scaling and product choices. PDF export and filtering are functional. The closest distractor (residency only) is wrong because a measurable performance target is a non-functional requirement too; an SLA is only the external promise built on top of it."
  },
  {
    domain: "Integration Check",
    prompt: "An order service must notify billing, shipping and analytics every time an order is placed. Checkout must not slow down, and the shipping system is sometimes offline for maintenance. Which integration pattern fits best?",
    options: [
      "Call the three services synchronously from checkout through Apigee",
      "Write a nightly CSV of orders and move it with Storage Transfer Service",
      "Publish an order event to a Pub/Sub topic with one subscription per consumer",
      "Replicate the orders database into BigQuery with Datastream and let each team query it"
    ],
    answer: 2,
    rationale: "Pub/Sub decouples the service producing messages from the services processing them: checkout publishes once and returns, and shipping's subscription retains messages for its retention duration so it can catch up after maintenance. Synchronous calls through Apigee (closest distractor) make checkout wait on, and fail with, the slowest downstream system; Apigee manages and secures APIs but does not remove that coupling. A nightly file is too slow, and CDC into BigQuery serves analytics, not billing or shipping."
  },
  {
    domain: "Disposition Check",
    prompt: "During a migration assessment you find an on-premises reporting app used by 12 people. A BI tool the company already pays for produces the same reports, and the app runs on an operating system that is out of vendor support. What is the best disposition?",
    options: [
      "Deprecate it: move users to the existing BI tool, archive the data under the retention policy, then decommission",
      "Lift and shift it to Compute Engine first, then decide after the data center exit",
      "Refactor it into Cloud Run services so it becomes cloud-native",
      "Leave it on premises indefinitely because it has few users"
    ],
    answer: 0,
    rationale: "The function is already covered by a tool the company pays for, usage is small and the platform is unsupported, so retiring it gives the best return. Lift-and-shift (closest distractor) spends migration effort and carries the unsupported OS into the cloud for an app with no future. Refactoring costs even more, and leaving it on premises keeps the support risk."
  }
];

export const REQUIREMENTS_INTEGRATION_TABLE = {
  id: "requirements-integration-table",
  title: "Integration and Data Movement Patterns",
  caption: "Choosing an integration pattern for external systems and data movement",
  headers: ["Pattern", "Choose when", "Google Cloud example", "Watch out"],
  rows: [
    ["Synchronous API", "The caller needs an answer now (partner, mobile or web client)", "Apigee: API proxies with security, rate limiting, quotas and analytics", "Caller fails or slows when the backend does"],
    ["Asynchronous messaging", "The producer must not wait, or several systems react to one event", "Pub/Sub: decouples producers from consumers", "Make consumers idempotent; in-order delivery needs ordering keys"],
    ["Batch file transfer", "Large periodic files and hours of delay are acceptable", "Storage Transfer Service: on-premises or other clouds to Cloud Storage", "Data is only as fresh as the last run"],
    ["Change data capture", "Keep a copy of an operational database in sync for analytics", "Datastream: serverless CDC, for example into BigQuery", "Copies rows, not business events"]
  ]
};

export const REQUIREMENTS_CHEAT_SHEET = {
  title: "Requirements & Well-Architected Design",
  leftHeader: "Concept",
  rightHeader: "Exam rule",
  rows: [
    ["Functional vs non-functional", "Functional = what the system does. Non-functional = how well and where (latency, availability, residency, cost). Non-functional ones usually decide the architecture."],
    ["Business continuity plan", "Keeps the business running: people, processes, suppliers, communications. DR is its technical part (see the HA, DR and Latency lab)."],
    ["Integration choice", "Need an answer now: sync API (Apigee). Producer must not wait or many consumers: Pub/Sub. Large periodic files: Storage Transfer Service. Database copy for analytics: Datastream."],
    ["Deprecate (retire)", "Low value, duplicated elsewhere or unsupported: retire it, keep data per retention rules, and do not migrate it."],
    ["Well-Architected pillars", "Operational excellence; Security, privacy, and compliance; Reliability; Cost optimization; Performance optimization; Sustainability."],
    ["Gemini Cloud Assist", "AI help in the console: suggests architectures and Terraform with Application Design Center, runs investigations, answers cost questions."]
  ],
  traps: [
    "Counting VMs migrated is activity, not success: tie KPIs to a business outcome such as conversion rate or cost per order.",
    "Do not pick the most powerful design; pick the simplest one that meets the stated non-functional requirements.",
    "Chaining synchronous calls couples availability: if the producer must not wait, use messaging."
  ]
};
