# Google Cloud Professional Cloud Architect (PCA) Study Guide

Interactive study guide covering the [Google Cloud Professional Cloud Architect exam](https://cloud.google.com/learn/certification/cloud-architect). Section numbering, weights and case studies follow the current official exam guide.

**Live site:** https://anthonyhungnguyen.github.io/gcp-pca-study-guide/

## Study Views

- **Exam Syllabus (`#syllabus`):** Domain weight distribution, topic search filter, Expand/Collapse All controls, and persistent progress checklists with 27 topics covering every official subsection (1.1–6.6).
- **Deep Dives (`#deep-dives`):** Twelve deep-dive labs. Eight cover Section 1 (every Section 1 exam bullet has a home) and four cover Sections 2–6. Each lab opens with three learning goals and a short quick check to try before reading:
  - **Requirements & Well-Architected Design (Sections 1.1, 1.2 & 1.5):** Functional vs. non-functional requirements, KPIs/ROI, integration patterns, design trade-offs, the Well-Architected Framework, Gemini Cloud Assist, and future improvements.
  - **Storage, Databases & Data Processing (Section 1.3):** Object, file, block and database choices, and data processing selection.
  - **Cloud-Native Networking & Load Balancing (Section 1.3):** VPC basics, firewalls, load balancer selection, and container networking.
  - **Google Cloud AI & ML Solutions (Section 1.3):** From prebuilt APIs to Gemini, RAG, tuning and custom training; Model Garden, agents and AI Hypercomputer.
  - **Business Goals & FinOps (Section 1.1):** 24-hour CUD/SUD/Spot load-curve visual, Build vs. Buy vs. Modify, TCO governance, discount simulator, and 5-step rightsizing playbook.
  - **Migration Strategy (Section 1.4):** 4-phase Assess → Plan → Deploy → Optimize planner, Lift-and-Shift vs. Replatform vs. Refactor vs. Strangler Fig matrix, cutover waves, and data transfer thresholds.
  - **HA, DR & Latency (Section 1.2):** Interactive RTO/RPO failover simulator, Cold/Warm/Hot/Active-Active cost vs. speed map, zonal/regional/multi-regional failover, and Cloud Run/MIG elasticity.
  - **Compute Selection (Section 1.3):** Interactive compute abstraction ladder matcher, control vs. simplicity map, decision flowchart, GKE Autopilot vs. Standard, Cloud Run, Functions, and Cloud Batch comparison.
  - **Hybrid Networking & Connectivity (Section 2.1):** Interactive hybrid & multi-VPC topology explorer (Dedicated/Partner Interconnect, HA VPN, Shared VPC, Peering, NCC, PSC/PGA).
  - **Security Perimeters & KMS (Section 3.1):** Defense-in-depth attack simulator (VPC-SC, Cloud Armor, IAP, Binary Authorization, Model Armor + DLP) and KMS encryption matrix.
  - **CI/CD, Migrations & Implementation (Sections 4 & 5):** Progressive delivery traffic visualizer (Canary, Blue/Green, Rolling) and DMS/Datastream/Transfer tooling matrix.
  - **SRE & Well-Architected Operations (Sections 6.1 & 6.2):** Interactive SLO & error budget burn calculator and Cloud Operations suite matrix.
- **Wizards & Matrices (`#wizards`):** Interactive branching pickers for Databases & Storage, Compute, and Hybrid Networking & Security with live visual path trails, 4 case-study presets, and responsive comparison tables.
- **Case Studies (`#cases`):** Bulleted environment and business/technical needs paraphrased from Google's official v6.1 case studies (with links to the PDFs), plus "Most likely tested" and "Watch out" study notes for **Altostrat Media**, **Cymbal Retail**, **EHR Healthcare**, and **KnightMotives Automotive**.
- **Contrast Flashcards (`#flashcards`):** 16 high-yield `A vs. B` contrast cards with flip-to-reveal and persisted `Needs Review / Mastered` tracking.
- **Practice Scenarios (`#practice`):** Eight cross-domain multiple-choice architecture scenarios with immediate explanations and live score tracking.
- **Per-Page Quick Cheat Sheets & Recall Mode:** Every view and deep-dive lab includes a collapsible Quick Cheat Sheet with **Recall Mode (Blur)** row-by-row self-testing, **Copy Markdown**, and **Print** actions.

## Project Structure

```text
index.html                  # App shell, navigation sidebar, and readiness header
assets/
  css/
    tailwind.css            # Generated Tailwind utilities (committed; run `npm run build:css`)
    tailwind.input.css      # Tailwind entry file
    styles.css              # Light/dark theme tokens, accordions, responsive tables, print styles
  js/
    main.js                 # Hash router, theme toggle, readiness bar, view bootstrapping
    state.js                # localStorage helpers with safe fallback
    data/
      sections.js           # 6 PCA exam domains and topic checklists
      deep-dives.js         # Deep dive topic registry (titles, section refs, learning goals)
      labs/                 # Content (goals, questions, cheat sheets) for the newer Section 1 labs
      cheat-sheets.js       # Per-page and per-lab quick cheat sheet summaries
      wizards.js            # Decision wizard trees and case-study presets
      matrices.js           # Storage, Compute, Network/Security, and FinOps matrices
      case-studies.js       # 4 official PCA case study profiles
      flashcards.js         # 16 A vs. B contrast flashcards
      quiz.js               # Practice scenarios and FinOps quick-check questions
    components/
      syllabus.js           # Syllabus view, filter, and accordion controls
      cheat-sheet.js        # Collapsible cheat sheet card with Recall Mode, Copy Markdown & Print
      deep-dives.js         # Deep Dive hub and topic selector
      deep-dives/
        finops.js           # Section 1.1 FinOps load curve, simulator, and quiz
        migration.js        # Section 1.4 migration strategy, cutover planner, and quiz
        resilience.js       # Section 1.2 HA/DR RTO-RPO simulator and latency engineering
        compute.js          # Section 1.3 Compute Selection matcher, charts, and decision tree
        networking.js       # Section 2.1 hybrid topology explorer and quiz
        security.js         # Section 3.1 defense-in-depth simulator, KMS, and quiz
        delivery.js         # Sections 4 & 5 progressive delivery visualizer and migrations
        requirements.js     # Sections 1.1, 1.2 & 1.5 requirements, Well-Architected Framework, future state
        storage.js          # Section 1.3 storage types and data processing
        cloudnet.js         # Section 1.3 VPC, firewalls, load balancing, container networking
        ai.js               # Section 1.3 AI & ML solution selection
        sre.js              # Sections 6.1–6.2 SLO error budget calculator and Cloud Ops
      wizards.js            # Decision wizard, path SVG, and shared responsive table renderer
      cases.js              # Case studies view
      flashcards.js         # Interactive A vs. B contrast flashcard deck
      quiz.js               # Reusable quiz list component
```

## Local Preview

ES modules require serving over HTTP rather than `file://`:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Styles

Tailwind utility classes are compiled into the committed `assets/css/tailwind.css`, so the site still deploys as plain static files. After adding or changing classes in `index.html` or `assets/js/**`, rebuild it:

```sh
npm install
npm run build:css
```
