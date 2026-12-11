import { MATRIX_TABLES } from "../data/matrices.js";
import { WIZARD_TREES, WIZARD_PRESETS } from "../data/wizards.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function renderResponsiveTable(tableDef) {
  const wrapper = document.createElement("div");
  wrapper.className = "space-y-2.5";

  const heading = document.createElement("h3");
  heading.className = "text-base sm:text-lg font-bold text-[var(--foreground)]";
  heading.textContent = tableDef.title;

  const region = document.createElement("div");
  region.tabIndex = 0;
  region.setAttribute("role", "region");
  region.setAttribute("aria-labelledby", `${tableDef.id}-caption`);
  region.className = "table-wrapper";

  const table = document.createElement("table");
  table.className = "pca-table text-xs sm:text-sm";

  const caption = document.createElement("caption");
  caption.id = `${tableDef.id}-caption`;
  caption.className = "sr-only";
  caption.textContent = tableDef.caption;

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const h of tableDef.headers) {
    const th = document.createElement("th");
    th.className = "px-3.5 py-2.5 font-semibold";
    th.textContent = h;
    headRow.appendChild(th);
  }
  thead.appendChild(headRow);

  const tbody = document.createElement("tbody");
  for (const row of tableDef.rows) {
    const tr = document.createElement("tr");
    row.forEach((cell, idx) => {
      if (idx === 0) {
        const th = document.createElement("th");
        th.scope = "row";
        th.className = "px-3.5 py-2.5 font-semibold";
        th.textContent = cell;
        tr.appendChild(th);
      } else {
        const td = document.createElement("td");
        td.className = "px-3.5 py-2.5";
        // Column label shown in the stacked mobile layout (see .pca-table td[data-label]).
        td.dataset.label = tableDef.headers[idx] || "";
        td.textContent = cell;
        tr.appendChild(td);
      }
    });
    tbody.appendChild(tr);
  }

  table.append(caption, thead, tbody);
  region.appendChild(table);
  wrapper.append(heading, region);
  return wrapper;
}

export function mountWizardsAndMatrices(container) {
  container.innerHTML = `
    <article class="space-y-10">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Architecture Decision Wizards &amp; Matrices</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          Step through architectural constraints to isolate the right Google Cloud service and understand why look-alike distractors fail on the exam, or scan the side-by-side comparison tables below.
        </p>
      </header>

      <div id="wizards-cheat-sheet"></div>

      <!-- Interactive Decision Wizard Panel -->
      <section id="decision-wizard-card" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-bold">Interactive Decision Wizard</h2>
            <p class="text-sm text-[var(--muted-foreground)]">Choose a domain or replay a Case Study preset.</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button id="wizard-back-btn" type="button" disabled class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              ← Back
            </button>
            <button id="wizard-reset-btn" type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Start Over
            </button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Decision Wizard Domain">
          <button type="button" data-wizard-domain="db" aria-pressed="true" class="wizard-domain-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">
            Database &amp; Storage Picker
          </button>
          <button type="button" data-wizard-domain="compute" aria-pressed="false" class="wizard-domain-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">
            Compute Picker
          </button>
          <button type="button" data-wizard-domain="netsec" aria-pressed="false" class="wizard-domain-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">
            Hybrid Network &amp; Security Picker
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2 text-xs">
          <span class="font-semibold text-[var(--muted-foreground)]">Case Study Presets:</span>
          ${Object.entries(WIZARD_PRESETS).map(([key, preset]) => `
            <button type="button" data-wizard-preset="${key}" class="px-2.5 py-1 rounded-md bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer">
              ${preset.label}
            </button>
          `).join("")}
        </div>

        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="wizard-path-svg" viewBox="0 0 760 76" class="w-full min-w-[560px] h-auto" role="img" aria-label="Decision wizard path visualization"></svg>
        </div>

        <div id="wizard-stage" class="space-y-3"></div>
      </section>

      <!-- Visual Database & Storage Flowchart -->
      <section class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 space-y-3">
        <div class="space-y-1">
          <h2 class="text-lg font-bold">At-a-Glance: Database &amp; Storage Decision Tree</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Memorize this full branching map to pick among all 8 storage and database options in seconds.</p>
        </div>
        <div class="w-full overflow-x-auto bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-3">
          <svg id="db-flowchart-svg" viewBox="0 0 740 300" class="w-full min-w-[600px] h-auto" role="img" aria-label="Complete Google Cloud database and storage decision flowchart"></svg>
        </div>
      </section>

      <!-- Full Reference Comparison Matrices -->
      <section class="pt-8 border-t border-[var(--card-border)] space-y-8">
        <div class="space-y-1">
          <h2 class="text-xl font-bold">Full Reference Matrices</h2>
          <p class="prose-measure text-sm text-[var(--muted-foreground)]">Compare scale, consistency, latency, and typical exam triggers across core GCP services.</p>
        </div>
        <div id="matrices-list" class="space-y-8"></div>
      </section>
    </article>
  `;

  container.querySelector("#wizards-cheat-sheet").appendChild(renderCheatSheet("wizards"));
  const matricesList = container.querySelector("#matrices-list");
  for (const tableDef of MATRIX_TABLES) {
    matricesList.appendChild(renderResponsiveTable(tableDef));
  }

  const wizardDomainBtns = Array.from(container.querySelectorAll(".wizard-domain-btn"));
  const wizardBackBtn = container.querySelector("#wizard-back-btn");
  const wizardResetBtn = container.querySelector("#wizard-reset-btn");
  const wizardPathSvg = container.querySelector("#wizard-path-svg");
  const wizardStage = container.querySelector("#wizard-stage");

  let wizardState = { domain: "db", history: [] };

  function currentWizardNodeId() {
    const tree = WIZARD_TREES[wizardState.domain];
    if (wizardState.history.length === 0) return tree.start;
    return wizardState.history[wizardState.history.length - 1].next;
  }

  function renderWizardSvg(currentNode) {
    const svgNS = "http://www.w3.org/2000/svg";
    wizardPathSvg.innerHTML = "";
    const tree = WIZARD_TREES[wizardState.domain];
    const steps = [{ label: tree.rootLabel, active: wizardState.history.length === 0 }];

    wizardState.history.forEach((h, idx) => {
      const short = h.choiceLabel.length > 20 ? h.choiceLabel.slice(0, 19) + "…" : h.choiceLabel;
      steps.push({ label: short, active: idx === wizardState.history.length - 1 && !currentNode.service });
    });
    if (currentNode.service) {
      steps.push({ label: currentNode.service, active: true, isLeaf: true });
    }

    const stepW = Math.min(175, Math.floor((760 - 20) / Math.max(steps.length, 1)) - 14);
    steps.forEach((st, idx) => {
      const x = 10 + idx * (stepW + 18);
      const y = 16;
      const h = 44;

      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(stepW));
      rect.setAttribute("height", String(h));
      rect.setAttribute("rx", "8");
      rect.setAttribute("fill", st.isLeaf ? "var(--primary)" : "var(--sidebar)");
      rect.setAttribute("stroke", st.active ? "var(--primary)" : "var(--border)");
      rect.setAttribute("stroke-width", st.active ? "2" : "1");
      wizardPathSvg.appendChild(rect);

      const text = document.createElementNS(svgNS, "text");
      text.setAttribute("x", String(x + stepW / 2));
      text.setAttribute("y", String(y + 26));
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("font-size", "12");
      text.setAttribute("font-weight", st.active ? "700" : "500");
      text.setAttribute("fill", st.isLeaf ? "var(--primary-foreground)" : "var(--foreground)");
      text.textContent = st.label.length > 22 ? st.label.slice(0, 21) + "…" : st.label;
      wizardPathSvg.appendChild(text);

      if (idx < steps.length - 1) {
        const arrow = document.createElementNS(svgNS, "text");
        arrow.setAttribute("x", String(x + stepW + 9));
        arrow.setAttribute("y", String(y + 27));
        arrow.setAttribute("text-anchor", "middle");
        arrow.setAttribute("font-size", "14");
        arrow.setAttribute("fill", "var(--muted-foreground)");
        arrow.textContent = "→";
        wizardPathSvg.appendChild(arrow);
      }
    });
  }

  // focusStage: after a re-render that destroyed the focused control, move focus to the
  // new step's heading so keyboard users continue from the right place.
  function renderWizard({ focusStage = false } = {}) {
    for (const btn of wizardDomainBtns) {
      const active = btn.dataset.wizardDomain === wizardState.domain;
      btn.setAttribute("aria-pressed", String(active));
      btn.style.backgroundColor = active ? "var(--primary)" : "var(--card)";
      btn.style.color = active ? "var(--primary-foreground)" : "var(--foreground)";
      btn.style.borderColor = active ? "var(--primary)" : "var(--border)";
    }
    wizardBackBtn.disabled = wizardState.history.length === 0;

    const tree = WIZARD_TREES[wizardState.domain];
    const nodeId = currentWizardNodeId();
    const node = tree.nodes[nodeId];
    renderWizardSvg(node);

    wizardStage.innerHTML = "";
    if (node.service) {
      const card = document.createElement("div");
      card.className = "p-4 rounded-xl bg-[var(--card)] border-2 space-y-2.5";
      card.style.borderColor = "var(--success)";

      const topRow = document.createElement("div");
      topRow.className = "flex flex-wrap items-center justify-between gap-2";
      const badge = document.createElement("span");
      badge.className = "text-xs font-semibold";
      badge.style.color = "var(--success)";
      badge.textContent = "Recommended GCP Service";

      const stepsBadge = document.createElement("span");
      stepsBadge.className = "text-xs text-[var(--muted-foreground)] tabular-nums";
      stepsBadge.textContent = `${wizardState.history.length} step${wizardState.history.length === 1 ? "" : "s"}`;
      topRow.append(badge, stepsBadge);

      const title = document.createElement("h3");
      title.className = "text-lg font-bold text-[var(--foreground)]";
      title.tabIndex = -1;
      title.dataset.wizardFocus = "";
      title.textContent = node.service;

      const whyP = document.createElement("p");
      whyP.className = "prose-measure text-sm text-[var(--foreground)]";
      whyP.innerHTML = `<strong>Why it wins:</strong> ${node.why}`;

      const distP = document.createElement("p");
      distP.className = "prose-measure text-sm text-[var(--muted-foreground)]";
      distP.innerHTML = `<strong>Common Exam Distractor &amp; Why It Fails:</strong> ${node.distractor}`;

      const sigDiv = document.createElement("div");
      sigDiv.className = "text-xs pt-1 text-[var(--muted-foreground)]";
      sigDiv.innerHTML = `<strong>Exam Signal Keywords:</strong> <code>${node.signals}</code>`;

      card.append(topRow, title, whyP, distP, sigDiv);
      wizardStage.appendChild(card);
    } else {
      const qHeading = document.createElement("h3");
      qHeading.className = "text-base font-semibold text-[var(--foreground)]";
      qHeading.tabIndex = -1;
      qHeading.dataset.wizardFocus = "";
      qHeading.textContent = `Step ${wizardState.history.length + 1}: ${node.question}`;
      wizardStage.appendChild(qHeading);

      const grid = document.createElement("div");
      grid.className = "grid grid-cols-1 sm:grid-cols-2 gap-2.5";
      for (const ch of node.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "text-left p-3.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors cursor-pointer space-y-1";

        const lbl = document.createElement("div");
        lbl.className = "text-sm font-semibold text-[var(--foreground)]";
        lbl.textContent = ch.label;

        const hint = document.createElement("div");
        hint.className = "text-xs text-[var(--muted-foreground)]";
        hint.textContent = ch.hint;

        btn.append(lbl, hint);
        btn.addEventListener("click", () => {
          wizardState.history.push({ nodeId, choiceLabel: ch.label, next: ch.next });
          renderWizard({ focusStage: true });
        });
        grid.appendChild(btn);
      }
      wizardStage.appendChild(grid);
    }

    if (focusStage) {
      const target = wizardStage.querySelector("[data-wizard-focus]");
      if (target) target.focus();
    }
  }

  for (const btn of wizardDomainBtns) {
    btn.addEventListener("click", () => {
      wizardState = { domain: btn.dataset.wizardDomain, history: [] };
      renderWizard();
    });
  }

  wizardBackBtn.addEventListener("click", () => {
    if (wizardState.history.length > 0) {
      wizardState.history.pop();
      // Back becomes disabled at the first step; move focus into the stage in that case.
      renderWizard({ focusStage: wizardState.history.length === 0 });
    }
  });

  wizardResetBtn.addEventListener("click", () => {
    wizardState.history = [];
    renderWizard();
  });

  for (const presetBtn of container.querySelectorAll("[data-wizard-preset]")) {
    presetBtn.addEventListener("click", () => {
      const p = WIZARD_PRESETS[presetBtn.dataset.wizardPreset];
      if (!p) return;
      const tree = WIZARD_TREES[p.domain];
      const history = [];
      p.path.forEach((nId, idx) => {
        const nextId = idx + 1 < p.path.length ? p.path[idx + 1] : p.leaf;
        const matchChoice = tree.nodes[nId].choices.find((c) => c.next === nextId);
        history.push({ nodeId: nId, choiceLabel: matchChoice ? matchChoice.label : nextId, next: nextId });
      });
      wizardState = { domain: p.domain, history };
      renderWizard();
    });
  }

  renderWizard();

  // Render At-a-Glance Database Flowchart SVG
  const dbSvg = container.querySelector("#db-flowchart-svg");
  const dNS = "http://www.w3.org/2000/svg";
  const dAdd = (tag, attrs, text) => {
    const el = document.createElementNS(dNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = text;
    dbSvg.appendChild(el);
    return el;
  };
  const dBox = (x, y, w, h, label, isLeaf = false, color = "var(--border)") => {
    dAdd("rect", {
      x, y, width: w, height: h, rx: 7,
      fill: isLeaf ? "var(--sidebar)" : "var(--card)",
      stroke: isLeaf ? color : "var(--border)",
      "stroke-width": isLeaf ? 2 : 1.3
    });
    dAdd("text", {
      x: x + w / 2, y: y + h / 2 + 4, "text-anchor": "middle",
      "font-size": 12, "font-weight": isLeaf ? "700" : "600",
      fill: isLeaf ? color : "var(--foreground)"
    }, label);
  };
  const dLine = (x1, y1, x2, y2, lbl, lx, ly) => {
    dAdd("line", { x1, y1, x2, y2, stroke: "var(--border)", "stroke-width": 1.5 });
    if (lbl) dAdd("text", { x: lx, y: ly, "text-anchor": "middle", "font-size": 12, fill: "var(--muted-foreground)" }, lbl);
  };

  // Root
  dBox(12, 128, 128, 36, "Data Workload?");
  // Level 1 branches
  dLine(140, 146, 200, 32, "Object", 168, 82);
  dBox(200, 14, 146, 36, "Cloud Storage", true, "var(--chart-1)");

  dLine(140, 146, 200, 82, "Cache", 174, 114);
  dBox(200, 64, 146, 36, "Memorystore", true, "var(--chart-2)");

  dLine(140, 146, 200, 132, "OLAP", 174, 136);
  dBox(200, 114, 146, 36, "BigQuery", true, "var(--chart-4)");

  dLine(140, 146, 200, 214, "OLTP", 168, 192);
  dBox(200, 196, 130, 36, "Relational SQL?");

  // SQL vs NoSQL
  dLine(330, 214, 390, 152, "Yes", 358, 174);
  dBox(390, 134, 130, 36, "Global Writes?");

  dLine(330, 214, 390, 256, "No", 358, 246);
  dBox(390, 238, 130, 36, "Access Pattern?");

  // SQL leaves
  dLine(520, 152, 578, 88, "Global", 548, 110);
  dBox(578, 70, 150, 34, "Cloud Spanner", true, "var(--chart-1)");

  dLine(520, 152, 578, 134, "Fast PG", 548, 138);
  dBox(578, 116, 150, 34, "AlloyDB", true, "var(--chart-2)");

  dLine(520, 152, 578, 180, "Reg. SQL", 548, 174);
  dBox(578, 162, 150, 34, "Cloud SQL", true, "var(--chart-3)");

  // NoSQL leaves
  dLine(520, 256, 578, 228, "IoT QPS", 548, 234);
  dBox(578, 212, 150, 34, "Cloud Bigtable", true, "var(--chart-4)");

  dLine(520, 256, 578, 274, "Mobile", 548, 276);
  dBox(578, 258, 150, 34, "Firestore", true, "var(--chart-6)");
}
