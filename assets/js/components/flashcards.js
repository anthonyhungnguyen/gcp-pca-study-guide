import { CONTRAST_FLASHCARDS } from "../data/flashcards.js";
import { loadFlashcards, saveFlashcards, clearFlashcards } from "../state.js";
import { renderCheatSheet } from "./cheat-sheet.js";

export function mountFlashcards(container) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Contrast Flashcards (A vs. B)</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          PCA questions test close comparisons—Spanner vs. Cloud SQL, VPC-SC vs. Cloud Armor, Flexible vs. Resource CUDs. Flip each card to test active recall, then mark it <strong>Needs Review</strong> or <strong>Mastered</strong>.
        </p>
      </header>

      <div id="flashcards-cheat-sheet"></div>

      <!-- Filter, Progress & Deck Controls -->
      <section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter flashcards">
            <button type="button" data-fc-filter="all" aria-pressed="true" class="fc-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">All (${CONTRAST_FLASHCARDS.length})</button>
            <button type="button" data-fc-filter="review" aria-pressed="false" class="fc-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">Needs Review</button>
            <button type="button" data-fc-filter="mastered" aria-pressed="false" class="fc-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer">Mastered</button>
          </div>

          <div class="flex items-center gap-2.5">
            <span id="fc-mastery-label" class="text-xs font-semibold tabular-nums text-[var(--muted-foreground)]">0 / ${CONTRAST_FLASHCARDS.length} Mastered</span>
            <button id="fc-shuffle-btn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Shuffle
            </button>
            <button id="fc-reset-btn" type="button" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90">
              Reset
            </button>
          </div>
        </div>

        <!-- Flashcard Stage -->
        <div id="fc-stage" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-5 sm:p-8 space-y-6"></div>
      </section>
    </article>
  `;

  container.querySelector("#flashcards-cheat-sheet").appendChild(renderCheatSheet("flashcards"));

  const filterBtns = Array.from(container.querySelectorAll(".fc-filter-btn"));
  const masteryLabel = container.querySelector("#fc-mastery-label");
  const shuffleBtn = container.querySelector("#fc-shuffle-btn");
  const resetBtn = container.querySelector("#fc-reset-btn");
  const stage = container.querySelector("#fc-stage");

  let statuses = loadFlashcards(); // { [id]: "mastered" | "review" }
  let deckOrder = CONTRAST_FLASHCARDS.map((c) => c.id);
  let activeFilter = "all";
  let currentIdx = 0;
  let isFlipped = false;

  const byId = Object.fromEntries(CONTRAST_FLASHCARDS.map((c) => [c.id, c]));

  function getFilteredIds() {
    return deckOrder.filter((id) => {
      const st = statuses[id] || "review";
      if (activeFilter === "mastered") return st === "mastered";
      if (activeFilter === "review") return st !== "mastered";
      return true;
    });
  }

  function updateCounts() {
    const masteredCount = CONTRAST_FLASHCARDS.filter((c) => statuses[c.id] === "mastered").length;
    const reviewCount = CONTRAST_FLASHCARDS.length - masteredCount;
    masteryLabel.textContent = `${masteredCount} / ${CONTRAST_FLASHCARDS.length} Mastered`;

    for (const btn of filterBtns) {
      const f = btn.dataset.fcFilter;
      if (f === "all") btn.textContent = `All (${CONTRAST_FLASHCARDS.length})`;
      else if (f === "review") btn.textContent = `Needs Review (${reviewCount})`;
      else btn.textContent = `Mastered (${masteredCount})`;

      const active = f === activeFilter;
      btn.setAttribute("aria-pressed", String(active));
      btn.style.backgroundColor = active ? "var(--primary)" : "var(--card)";
      btn.style.color = active ? "var(--primary-foreground)" : "var(--foreground)";
      btn.style.borderColor = active ? "var(--primary)" : "var(--border)";
    }
  }

  // Re-rendering replaces the stage's buttons, so the control that triggered the render
  // (identified by data-fc-control) is focused again afterwards.
  function renderStage(focusControl = null) {
    updateCounts();
    const list = getFilteredIds();
    stage.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "py-10 text-center space-y-3";
      empty.innerHTML = `
        <div class="text-base font-bold text-[var(--foreground)]">${activeFilter === "review" ? "All cards mastered!" : "No mastered cards yet"}</div>
        <p class="text-sm text-[var(--muted-foreground)]">Switch filter to review all cards or reset progress to drill again.</p>
      `;
      stage.appendChild(empty);
      if (focusControl) {
        const target = filterBtns.find((b) => b.dataset.fcFilter === activeFilter);
        if (target) target.focus();
      }
      return;
    }

    if (currentIdx >= list.length) currentIdx = 0;
    if (currentIdx < 0) currentIdx = list.length - 1;

    const cardData = byId[list[currentIdx]];
    const cardStatus = statuses[cardData.id] || "unrated";

    // Top metadata row
    const topMeta = document.createElement("div");
    topMeta.className = "flex flex-wrap items-center justify-between gap-2 text-xs";
    topMeta.innerHTML = `
      <span class="font-semibold text-[var(--primary)]">${cardData.category}</span>
      <span class="tabular-nums text-[var(--muted-foreground)]">Card ${currentIdx + 1} of ${list.length}</span>
    `;

    // Interactive Flip Card Button
    const cardBtn = document.createElement("button");
    cardBtn.type = "button";
    cardBtn.className = "w-full text-left bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 sm:p-7 min-h-[190px] flex flex-col justify-between gap-4 hover:border-[var(--primary)] transition-colors cursor-pointer";
    cardBtn.dataset.fcControl = "card";
    // The button's visible text (prompt or answer) is its accessible name; aria-pressed
    // exposes the flipped state instead of an aria-label that would hide the content.
    cardBtn.setAttribute("aria-pressed", String(isFlipped));

    const sideLabel = document.createElement("div");
    sideLabel.className = "flex items-center justify-between text-xs font-semibold text-[var(--muted-foreground)]";
    sideLabel.innerHTML = `
      <span>${isFlipped ? "DIFFERENTIATOR" : "CONTRAST PROMPT"}</span>
      <span>${cardStatus === "mastered" ? "Mastered" : cardStatus === "review" ? "Needs Review" : "Click to flip"}</span>
    `;
    sideLabel.firstElementChild.insertAdjacentHTML("afterend", `<span class="sr-only">: </span>`);

    const bodyEl = document.createElement("div");
    bodyEl.className = "space-y-3";
    if (!isFlipped) {
      const qEl = document.createElement("div");
      qEl.className = "text-lg sm:text-xl font-bold text-[var(--foreground)]";
      qEl.textContent = cardData.front;
      const hintEl = document.createElement("p");
      hintEl.className = "text-xs text-[var(--muted-foreground)]";
      hintEl.textContent = "Say the key difference out loud, then click or press Enter to reveal.";
      bodyEl.append(qEl, hintEl);
    } else {
      const aEl = document.createElement("p");
      aEl.className = "prose-measure text-base text-[var(--foreground)] font-medium";
      aEl.textContent = cardData.answer;
      const trigEl = document.createElement("div");
      trigEl.className = "text-xs text-[var(--muted-foreground)] pt-1";
      trigEl.innerHTML = `<strong>Exam Trigger:</strong> <code>${cardData.trigger}</code>`;
      bodyEl.append(aEl, trigEl);
    }

    cardBtn.append(sideLabel, bodyEl);
    cardBtn.addEventListener("click", () => {
      isFlipped = !isFlipped;
      renderStage("card");
    });

    // Controls Bar
    const controls = document.createElement("div");
    controls.className = "flex flex-wrap items-center justify-between gap-3 pt-1";

    const navGroup = document.createElement("div");
    navGroup.className = "flex items-center gap-2";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90";
    prevBtn.textContent = "← Previous";
    prevBtn.dataset.fcControl = "prev";
    prevBtn.addEventListener("click", () => {
      currentIdx = (currentIdx - 1 + list.length) % list.length;
      isFlipped = false;
      renderStage("prev");
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] cursor-pointer hover:opacity-90";
    nextBtn.textContent = "Next →";
    nextBtn.dataset.fcControl = "next";
    nextBtn.addEventListener("click", () => {
      currentIdx = (currentIdx + 1) % list.length;
      isFlipped = false;
      renderStage("next");
    });
    navGroup.append(prevBtn, nextBtn);

    const rateGroup = document.createElement("div");
    rateGroup.className = "flex items-center gap-2";

    const reviewBtn = document.createElement("button");
    reviewBtn.type = "button";
    reviewBtn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer";
    reviewBtn.style.borderColor = "var(--warning)";
    reviewBtn.style.color = "var(--warning)";
    reviewBtn.style.backgroundColor = "var(--card)";
    reviewBtn.textContent = "Needs Review";
    reviewBtn.dataset.fcControl = "review";
    reviewBtn.addEventListener("click", () => rateCard(cardData.id, "review", "review"));

    const masterBtn = document.createElement("button");
    masterBtn.type = "button";
    masterBtn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer";
    masterBtn.style.borderColor = "var(--success)";
    masterBtn.style.color = "var(--success)";
    masterBtn.style.backgroundColor = "var(--card)";
    masterBtn.textContent = "Mastered ✓";
    masterBtn.dataset.fcControl = "mastered";
    masterBtn.addEventListener("click", () => rateCard(cardData.id, "mastered", "mastered"));

    rateGroup.append(reviewBtn, masterBtn);
    controls.append(navGroup, rateGroup);
    stage.append(topMeta, cardBtn, controls);

    if (focusControl) {
      const target = stage.querySelector(`[data-fc-control="${focusControl}"]`);
      if (target) target.focus();
    }
  }

  // Rates a card and always moves on to the card that followed it, whether or not the
  // rated card stays in the current filter (no card is skipped, none repeats).
  function rateCard(cardId, status, focusControl) {
    const before = getFilteredIds();
    const oldPos = before.indexOf(cardId);
    statuses[cardId] = status;
    saveFlashcards(statuses);

    const after = getFilteredIds();
    if (after.length > 0) {
      const stillListed = after.indexOf(cardId);
      if (stillListed >= 0) {
        currentIdx = (stillListed + 1) % after.length;
      } else {
        // The rated card left the filtered list, so the card that followed it now sits at oldPos.
        currentIdx = oldPos >= 0 && oldPos < after.length ? oldPos : 0;
      }
    } else {
      currentIdx = 0;
    }
    isFlipped = false;
    renderStage(focusControl);
  }

  for (const btn of filterBtns) {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.fcFilter;
      currentIdx = 0;
      isFlipped = false;
      renderStage();
    });
  }

  shuffleBtn.addEventListener("click", () => {
    for (let i = deckOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deckOrder[i], deckOrder[j]] = [deckOrder[j], deckOrder[i]];
    }
    currentIdx = 0;
    isFlipped = false;
    renderStage();
  });

  resetBtn.addEventListener("click", () => {
    if (!window.confirm("Reset all flashcard ratings? This cannot be undone.")) return;
    statuses = {};
    clearFlashcards();
    activeFilter = "all";
    currentIdx = 0;
    isFlipped = false;
    renderStage();
  });

  renderStage();
}
