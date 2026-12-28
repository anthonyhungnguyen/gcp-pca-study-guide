# Google Cloud Professional Cloud Architect (PCA) Study Guide

An interactive study guide for the [Google Cloud Professional Cloud Architect exam](https://cloud.google.com/learn/certification/cloud-architect). Section numbering, weights and case studies follow the current official exam guide.

**Live site:** https://anthonyhungnguyen.github.io/gcp-pca-study-guide/

> Unofficial study material, not affiliated with Google. Product facts in the labs were checked against Google Cloud documentation, but Google renames and changes products often. Check the official docs if something looks out of date.

## How to Study

The sidebar is a 21-step study path. Work through it top to bottom:

1. **Exam Syllabus:** see the six sections and their weights, then tick off topics as you learn them.
2. **Design & Plan (Section 1), steps 2–9:** eight labs. Section 1 is the largest part of the exam, and every one of its exam bullets is taught in one of these labs.
3. **Build & Operate (Sections 2–6), steps 10–17:** eight labs covering every remaining subsection across Sections 2–6.
4. **Apply & Test, steps 18–21:** decision wizards, the official case studies, contrast flashcards, practice scenarios, case-study sets and a 50-question timed mock exam.

Every lab follows the same pattern:

- **Learning goals:** three things you should be able to do by the end.
- **Quick Check: try these first.** Three exam-style questions, placed before the reading. Guess if you need to: every answer is explained, and the lab covers every question.
- **Quick Cheat Sheet:** a one-screen summary with **Recall Mode (Blur)** for self-testing.
- **Lab content:** concept maps, short decision rules and interactive tools. Full reference tables are folded away under the map that summarizes them.

### Remember it: Daily Review

Reading a lab once is not enough to recall it on exam day. **Daily Review** (top bar, with a count of cards due) turns the whole site into a spaced-repetition deck of 386 cards:

- cheat sheet rules, case study "most likely tested" pairs, flashcards and memory hooks, which you rate Again / Hard / Good;
- traps as true-or-false statements, and every lab and practice question as multiple choice, graded automatically.

Mock-only questions stay out of Daily Review until you miss one in a mock exam, so reviewing never spoils a mock.

A card you know comes back after 1, 3, 7, 14, 30, then 60 days; a card you miss comes back in the same session. Twenty new cards a day by default. Quick-check questions you get wrong in a lab are added to today's review automatically.

The **Signal drill** tab is a timed round of 10 exam phrases ("must survive a full region outage", "existing Spark jobs") where you pick the service each one points to. Missed phrases go into today's review.

Eight cheat sheets carry a **memory hook** for a list you must recall whole or in order: the Well-Architected pillars, the rightsizing playbook, DR tiers, migration phases, firewall evaluation order, the AI decision ladder, Cloud Audit Log defaults and Customer Care tiers.

Your progress, review schedule, flashcard ratings and theme are saved in the browser's `localStorage`.

## Exam Coverage

| Exam section | Weight | Labs |
|---|---|---|
| 1. Designing and planning a cloud solution architecture | ~25% | Requirements & Design, Business & FinOps, HA/DR & Latency, Compute Selection, Storage & Data, Cloud Networking, AI & ML, Migration Strategy |
| 2. Managing and provisioning a cloud solution infrastructure | ~17.5% | Hybrid Networking, Provisioning & IaC, MLOps & AI APIs |
| 3. Designing for security and compliance | ~17.5% | IAM & Compliance, Security & KMS |
| 4. Analyzing and optimizing technical and business processes | ~15% | CI/CD & Migrations, Processes & Readiness |
| 5. Managing implementation | ~12.5% | CI/CD & Migrations, Provisioning & IaC |
| 6. Ensuring solution and operations excellence | ~12.5% | SRE & Cloud Ops, CI/CD & Migrations, Processes & Readiness |

The syllabus has 27 topics covering every official subsection (1.1–6.6), and all 27 link directly to a matching lab.

## Study Views

### Daily Review (`#review`)

Spaced-repetition review of every card on the site, plus the timed Signal drill. See [Remember it](#remember-it-daily-review).

### Exam Syllabus (`#syllabus`)

Section weights, a topic search filter, Expand/Collapse All, and saved progress checklists.

### Design & Plan labs (Section 1)

- **Requirements & Well-Architected Design (1.1, 1.2, 1.5):**
  - Functional vs. non-functional requirements, KPIs and ROI
  - Integration patterns, design trade-offs, and when to deprecate
  - The six Well-Architected Framework pillars and Gemini Cloud Assist
  - Envisioning future improvements
- **Business Goals & FinOps (1.1):**
  - A 24-hour CUD/SUD/Spot load-curve visual and a discount simulator
  - Build vs. buy vs. modify
  - TCO governance and a 5-step rightsizing playbook
- **HA, DR & Latency (1.2):**
  - An RTO/RPO failover simulator
  - Cold/warm/hot/active-active cost vs. recovery speed
  - Zonal, regional and multi-regional failover
  - Backup and recovery, and elasticity
- **Compute Selection (1.3):**
  - A compute abstraction ladder matcher and a decision flowchart
  - GKE Autopilot vs. Standard, and Cloud Run vs. Cloud Run functions vs. Cloud Batch
  - Machine families, custom machine types, GPUs/TPUs and sole-tenant nodes
- **Storage, Databases & Data Processing (1.3):**
  - Choosing object, file, block or database storage
  - Cloud Storage classes, lifecycle rules and Autoclass
  - Dataflow vs. Dataproc vs. BigQuery vs. Pub/Sub
- **Cloud-Native Networking & Load Balancing (1.3):**
  - VPC and routing basics, and firewall rules and policies
  - Choosing a load balancer
  - GKE and Cloud Run networking
- **Google Cloud AI & ML Solutions (1.3):**
  - The decision ladder: prebuilt APIs → prompting Gemini → grounding with RAG → tuning → custom training
  - Model Garden, Agent Platform and AI Hypercomputer
- **Migration Strategy (1.4):**
  - An Assess → Plan → Deploy → Optimize planner
  - Lift-and-shift vs. replatform vs. refactor vs. strangler fig
  - Cutover and rollback, and data transfer thresholds
  - Dependency, network and testing plans, and license and cost impact

### Build & Operate labs (Sections 2–6)

- **Hybrid Networking & Connectivity (2.1):** a hybrid and multi-VPC topology explorer covering Dedicated/Partner Interconnect, HA VPN, Shared VPC, peering, NCC and PSC/PGA.
- **Storage, Compute Provisioning & Programmatic Tooling (2.2, 2.3 & 5.2):** Bucket Lock, UBLA, Turbo Replication, Backup and DR, MIGs, VM Manager, Google Cloud VMware Engine, Infrastructure Manager / Terraform state, gcloud local emulators and exponential backoff.
- **MLOps Pipelines, AI Hypercomputer & Prebuilt AI (2.4 & 2.5):** Agent Platform Pipelines, Feature Store, Model Monitoring, GPU/TPU consumption (Reservations, DWS Flex-start, Spot), Document AI, Gemini Enterprise / NotebookLM Enterprise and Model Garden.
- **IAM, Resource Hierarchy & Compliance (3.1 & 3.2):** Org/Folder/Project hierarchy, Basic vs. Predefined vs. Custom roles, IAM Deny & Conditions, separation of duties, Organization Policies, Cloud Audit Logs, Access Transparency, Assured Workloads, HIPAA, PCI-DSS and GDPR.
- **Security Perimeters & KMS (3.1):** a defense-in-depth attack simulator (VPC-SC, Cloud Armor, IAP, Binary Authorization, Model Armor and DLP) and a KMS encryption matrix.
- **CI/CD, Migrations & Implementation (4.1, 5.1 & 6.3):** a progressive delivery traffic visualizer (canary, blue/green, rolling) and a DMS/Datastream/transfer tooling matrix.
- **SRE & Well-Architected Operations (6.1 & 6.2):** Operational Excellence practices, an SLO and error budget burn calculator, and a Cloud Operations suite matrix.
- **Business Processes, Quality & Production Readiness (4.2 & 6.4–6.6):** change management and CCoE, CapEx-to-OpEx, Customer Care support tiers (TAM and Event Management), CI/CD quality gates and load, chaos and penetration testing.

### Apply & Test

- **Wizards & Matrices (`#wizards`):** branching pickers for databases and storage, compute, and hybrid networking and security. They show the decision path as you go and include 4 case-study presets and comparison tables.
- **Official Case Studies (`#cases`):** Altostrat Media, Cymbal Retail, EHR Healthcare and KnightMotives Automotive. Each shows today's environment and its business and technical needs as bullets, paraphrased from Google's v6.1 case study PDFs (linked). "Most likely tested" and "Watch out" study notes follow.
- **Contrast Flashcards (`#flashcards`):** 20 `A vs. B` cards with flip-to-reveal and saved `Needs Review / Mastered` tracking.
- **Practice & Mock Exam (`#practice`):** 22 standalone practice scenarios filterable by exam section, 16 official case-study questions with collapsible case reference cards, and a 50-question, 120-minute Timed Mock Exam with a per-section score breakdown.

The mock exam follows the real format: official section weights, 2 of the 4 case studies per attempt, and at least 5 multiple-select questions (no partial credit). It draws on a bank of 221 questions, 135 of which appear nowhere else on the site. Your first two mocks share no questions, and later ones start with whatever you have seen least. Options are shuffled each time.

Every view and lab has a Quick Cheat Sheet with **Recall Mode (Blur)**, **Copy Markdown** and **Print**.

## Project Structure

```text
index.html                  # App shell, study-path sidebar, readiness header
assets/
  css/
    tailwind.css            # Generated Tailwind utilities (committed; run `npm run build:css`)
    tailwind.input.css      # Tailwind entry file
    styles.css              # Light/dark theme tokens, accordions, responsive tables, print styles
  js/
    main.js                 # Hash router, study steps, theme toggle, readiness bar
    state.js                # localStorage helpers with safe fallback
    question.js             # Answer rules shared by single-choice and multiple-select questions
    mock-builder.js         # Picks the 50 mock exam questions
    review-store.js         # Daily Review schedule (Leitner boxes) and session building
    data/
      sections.js           # 6 exam sections, weights and 27 topic checklists
      deep-dives.js         # Lab registry: titles, section refs, summaries, learning goals
      labs/                 # Goals, quick-check questions, cheat sheets and tables for the
                            #   requirements, storage, cloudnet, ai, provisioning, mlops,
                            #   governance and operations labs
      quiz.js               # Practice scenarios (22) and quick-check questions for the other 8 labs
      mock-questions.js     # 135 questions used only by the mock exam, including multiple-select
      case-study-quiz.js    # 16 official v6.1 case-study MCQs (4 per case study)
      cheat-sheets.js       # Quick cheat sheets for every view and lab
      wizards.js            # Decision wizard trees and case-study presets
      matrices.js           # Comparison tables (storage, compute, network, DR, KMS, migration, ops)
      case-studies.js       # 4 official case study profiles
      flashcards.js         # 20 A vs. B contrast flashcards
      review-deck.js        # Builds the Daily Review deck from all of the data above
      signals.js            # Exam signal phrases for the Signal drill
      memory-hooks.js       # Mnemonics shown on eight cheat sheets
      trap-statements.js    # True and false versions of each cheat sheet trap
    components/
      deep-dives.js         # Lab hub; adds learning goals and moves the quick check to the top
      deep-dives/
        requirements.js     # 1.1, 1.2, 1.5 requirements, Well-Architected Framework, future state
        finops.js           # 1.1 FinOps load curve, simulator, rightsizing
        resilience.js       # 1.2 RTO/RPO simulator, failover, backup and recovery
        compute.js          # 1.3 compute matcher, decision tree, machine types
        storage.js          # 1.3 storage types and data processing
        cloudnet.js         # 1.3 VPC, firewalls, load balancing, container networking
        ai.js               # 1.3 AI and ML solution selection
        migration.js        # 1.4 migration strategy, cutover planner, licensing
        networking.js       # 2.1 hybrid topology explorer
        provisioning.js     # 2.2, 2.3 & 5.2 storage/compute provisioning, GCVE, IaC & tooling
        mlops.js            # 2.4 & 2.5 MLOps pipelines, AI Hypercomputer & prebuilt AI
        governance.js       # 3.1 & 3.2 IAM hierarchy, policies, compliance & Cloud Audit Logs
        security.js         # 3.1 defense-in-depth simulator and KMS
        delivery.js         # 4.1, 5.1 & 6.3 progressive delivery and migration tooling
        sre.js              # 6.1–6.2 operational excellence, SLO error budget calculator & Cloud Ops
        operations.js       # 4.2 & 6.4–6.6 business processes, Customer Care & production testing
      syllabus.js           # Syllabus view, filter and accordions
      cheat-sheet.js        # Cheat sheet card with Recall Mode, Copy Markdown and Print
      concept-maps.js       # HTML diagram blocks (flow, pipeline, choices, scale, ladder, layers, scope, versus)
      wizards.js            # Decision wizard, path SVG, shared responsive table renderer
      cases.js              # Case studies view
      flashcards.js         # Flashcard deck
      quiz.js               # Reusable quiz list (wrong answers are queued for review)
      practice.js           # Practice Scenarios, Case Study Sets and 50-question Timed Mock Exam
      review.js             # Daily Review and Signal drill view
```

## Local Preview

ES modules must be served over HTTP, not opened as `file://`:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Styles

Tailwind classes are compiled into the committed `assets/css/tailwind.css`, so the site deploys as plain static files with no build step. After adding or changing classes in `index.html` or `assets/js/**`, rebuild it:

```sh
npm install
npm run build:css
```

## Checking Questions

After editing any question, run:

```sh
npm test
```

It checks that every question is well formed, that correct answers can't be guessed from their length, and that generated mock exams match the blueprint. Keep wrong answers plausible and about as long as the right one.

## Adding a Lab

1. Add an entry to `DEEP_DIVES` in `assets/js/data/deep-dives.js` with an `id`, title, section ref, summary and three `goals`.
2. Write `assets/js/components/deep-dives/<id>.js` and register its renderer in `RENDERERS` in `assets/js/components/deep-dives.js`. The lab needs:
   - an `<article>` with a direct `<header>` child, where the learning goals are inserted;
   - a `<section>` containing an `<h2>`, then a `<p>`, then a `<div id="<id>-quiz-container">`. This section is moved to the top as the quick check.
3. Add a cheat sheet to `CHEAT_SHEETS` in `assets/js/data/cheat-sheets.js`, and a true and false statement for each of its traps in `assets/js/data/trap-statements.js` (traps without one are left out of Daily Review).
4. Add the sidebar link in `index.html` and the step in `STUDY_STEPS` in `assets/js/main.js`, then renumber the steps that follow.
5. If the lab's questions live in a new file under `assets/js/data/labs/`, add them to `quizCards()` in `assets/js/data/review-deck.js` so they appear in Daily Review.
6. Optionally, link syllabus topics to the lab with `deepDiveId` in `assets/js/data/sections.js`.
7. Run `npm run build:css`.

Strings in the data files are inserted as HTML, so don't put `<` or `>` in them.

GitHub Pages deploys the site from `main`.
