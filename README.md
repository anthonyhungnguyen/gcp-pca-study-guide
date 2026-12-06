# Google Cloud Professional Cloud Architect (PCA) Study Guide

Interactive study guide covering the [Google Cloud Professional Cloud Architect Exam Guide](https://cloud.google.com/learn/certification/guides/cloud-architect).

**Live site:** https://anthonyhungnguyen.github.io/gcp-pca-study-guide/

## Study Views

- **Exam Syllabus (`#syllabus`):** Domain weight distribution, topic search filter, Expand/Collapse All controls, and persistent progress checklists across Sections 1–6.
- **Deep Dives (`#deep-dives`):** Modular deep-dive hub starting with **Business Goals & FinOps** (interactive 24-hour CUD/SUD/Spot load-curve mental model, Build vs. Buy vs. Modify framework, TCO governance, discount simulator, 5-step rightsizing playbook, and FinOps quick checks).
- **Wizards & Matrices (`#wizards`):** Interactive branching pickers for Databases & Storage, Compute, and Hybrid Networking & Security with live visual path trails, 4 case-study presets, and responsive comparison tables.
- **Case Studies (`#cases`):** Business goals, constraints, recommended GCP stacks, and exam traps for **Altostrat Media**, **Cymbal Retail**, **EHR Healthcare**, and **KnightMotives Automotive**.
- **Practice Scenarios (`#practice`):** Eight cross-domain multiple-choice architecture scenarios with immediate explanations and live score tracking.

## Project Structure

```text
index.html                  # App shell, navigation sidebar, and readiness header
assets/
  css/
    styles.css              # Light/dark theme tokens, accessible tabs, accordions, responsive tables
  js/
    main.js                 # Hash router, theme toggle, readiness bar, view bootstrapping
    state.js                # localStorage helpers with safe fallback
    data/
      sections.js           # 6 PCA exam domains and topic checklists
      deep-dives.js         # Deep dive topic registry
      wizards.js            # Decision wizard trees and case-study presets
      matrices.js           # Storage, Compute, Network/Security, and FinOps matrices
      case-studies.js       # 4 official PCA case study profiles
      quiz.js               # Practice scenarios and FinOps quick-check questions
    components/
      syllabus.js           # Syllabus view, filter, and accordion controls
      deep-dives.js         # Deep Dive hub, FinOps load-curve SVG, and simulator
      wizards.js            # Decision wizard, path SVG, and shared responsive table renderer
      cases.js              # Case studies view
      quiz.js               # Reusable quiz list component
```

## Local Preview

ES modules require serving over HTTP rather than `file://`:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
