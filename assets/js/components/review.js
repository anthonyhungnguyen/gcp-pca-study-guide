import { getReviewDeck } from "../data/review-deck.js";
import { chosenIndexes, correctIndexes, formatLetters, isAnswered, isCorrect, isMulti, toggleOption } from "../question.js";
import { SIGNALS, SIGNAL_CATEGORIES } from "../data/signals.js";
import {
  NEW_PER_DAY_OPTIONS,
  buildSession,
  clearReview,
  countDue,
  countLearned,
  formatDays,
  loadReview,
  newIntroducedToday,
  previewDays,
  queueForToday,
  rateCard,
  saveReview,
  shuffle,
  signalCardId,
  today
} from "../review-store.js";

const BTN = "px-3.5 py-2 rounded-lg text-sm font-semibold border cursor-pointer transition-colors";
const BTN_PRIMARY = `${BTN} bg-[var(--primary)] text-[var(--primary-foreground)] border-[var(--primary)] hover:opacity-90`;
const BTN_SECONDARY = `${BTN} bg-[var(--secondary)] text-[var(--secondary-foreground)] border-[var(--border)] hover:opacity-90`;
const OPTION_BTN = "w-full text-left px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] text-sm transition-colors cursor-pointer flex items-start gap-2.5";
const DRILL_LENGTH = 10;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(label, className, onClick) {
  const b = el("button", className, label);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

function isTyping(target) {
  return target && (target.tagName === "INPUT" || target.tagName === "SELECT" || target.tagName === "TEXTAREA");
}

export function mountReview(container) {
  container.innerHTML = `
    <article class="space-y-8">
      <header class="space-y-2 border-b border-[var(--card-border)] pb-6">
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">Daily Review</h1>
        <p class="prose-measure text-[var(--muted-foreground)]">
          A few minutes a day of recalling, not re-reading. Cards come from every cheat sheet, trap, quiz question, case study and flashcard on this site. Miss one and you see it again before the session ends; each time you know it, the gap grows: 1, 3, 7, 14, 30, then 60 days. Questions you miss in a lab land here too.
        </p>
      </header>

      <div role="tablist" aria-label="Review mode" class="flex gap-2 border-b border-[var(--card-border)]">
        <button type="button" role="tab" id="review-tab-daily" aria-controls="review-panel-daily" aria-selected="true" class="review-tab px-3 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer">Daily review</button>
        <button type="button" role="tab" id="review-tab-drill" aria-controls="review-panel-drill" aria-selected="false" tabindex="-1" class="review-tab px-3 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer">Signal drill</button>
      </div>

      <section id="review-panel-daily" role="tabpanel" aria-labelledby="review-tab-daily" class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p id="review-stats" class="text-sm text-[var(--muted-foreground)] tabular-nums"></p>
          <div class="flex items-center gap-3">
            <label class="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
              New cards per day
              <select id="review-new-per-day" class="px-2 py-1 rounded-md border border-[var(--input-border)] bg-[var(--background)] text-[var(--foreground)] text-sm"></select>
            </label>
            <button id="review-reset-btn" type="button" class="text-xs font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline cursor-pointer">Reset</button>
          </div>
        </div>
        <div id="review-stage" tabindex="-1" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-5 sm:p-7 space-y-5 outline-none"></div>
        <p class="text-xs text-[var(--muted-foreground)]">Keys: Space shows the answer, then Space again rates Good (or 1 / 2 / 3 for Again / Hard / Good); T / F answer true-or-false cards; 1–4 pick an option.</p>
      </section>

      <section id="review-panel-drill" role="tabpanel" aria-labelledby="review-tab-drill" class="space-y-5" hidden>
        <p class="prose-measure text-sm text-[var(--muted-foreground)]">
          The exam mostly asks you to spot a phrase and name the service. Ten phrases per round, as fast as you can. Phrases you miss are added to today's review.
        </p>
        <div id="drill-stage" tabindex="-1" class="bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-5 sm:p-7 space-y-5 outline-none"></div>
      </section>
    </article>
  `;

  const deck = getReviewDeck();
  const statsEl = container.querySelector("#review-stats");
  const perDaySelect = container.querySelector("#review-new-per-day");
  const stage = container.querySelector("#review-stage");
  const drillStage = container.querySelector("#drill-stage");
  const tabs = Array.from(container.querySelectorAll(".review-tab"));
  const panels = {
    "review-tab-daily": container.querySelector("#review-panel-daily"),
    "review-tab-drill": container.querySelector("#review-panel-drill")
  };

  // ---------- Tabs ----------
  function selectTab(tab, { focus = false } = {}) {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      t.style.borderColor = on ? "var(--primary)" : "transparent";
      t.style.color = on ? "var(--foreground)" : "var(--muted-foreground)";
      panels[t.id].hidden = !on;
    }
    if (focus) tab.focus();
    if (tab.id === "review-tab-drill" && !drill.active) renderDrillStart();
    // Back on the daily tab after finishing: pick up cards the drill just queued.
    if (tab.id === "review-tab-daily" && (!current || current.phase === "done")) startSession();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const next = tabs[(i + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next, { focus: true });
    });
  });

  // ---------- Daily review ----------
  let state = loadReview();
  let queue = [];
  let position = 0;
  let total = 0;
  let current = null; // { card, phase: "front" | "back" | "answered", keys: {} }
  const againCounts = new Map();

  for (const n of NEW_PER_DAY_OPTIONS) {
    const opt = el("option", "", String(n));
    opt.value = String(n);
    perDaySelect.appendChild(opt);
  }
  perDaySelect.value = String(state.newPerDay);
  perDaySelect.addEventListener("change", () => {
    state = loadReview();
    state.newPerDay = Number(perDaySelect.value);
    saveReview(state);
    startSession();
  });

  function updateStats() {
    const due = countDue(state, deck);
    const learned = countLearned(state, deck);
    statsEl.textContent = `Due: ${due} · New today: ${newIntroducedToday(state)} of ${state.newPerDay} · Learned: ${learned} of ${deck.filter((c) => !c.onlyWhenMissed || state.cards[c.id]).length}`;
  }

  function startSession() {
    state = loadReview();
    queue = buildSession(state, deck);
    position = 0;
    total = queue.length;
    againCounts.clear();
    updateStats();
    renderCard();
  }

  function cardHeader(card) {
    const row = el("div", "flex flex-wrap items-center justify-between gap-2 text-xs");
    row.append(
      el("span", "font-semibold text-[var(--primary)]", card.source),
      el("span", "text-[var(--muted-foreground)] tabular-nums", `Card ${Math.min(position + 1, total)} of ${total}`)
    );
    return row;
  }

  container.querySelector("#review-reset-btn").addEventListener("click", () => {
    if (!window.confirm("Reset your Daily Review schedule and drill best score? This cannot be undone.")) return;
    clearReview();
    startSession();
  });

  function finishCard(rating) {
    const card = current.card;
    // Re-read storage first: a lab quiz or the drill may have queued cards since this one was shown.
    state = loadReview();
    rateCard(state, card.id, rating);
    saveReview(state);
    if (rating === "again") {
      const n = (againCounts.get(card.id) || 0) + 1;
      againCounts.set(card.id, n);
      // Show a missed card once more at the end of today's session.
      if (n <= 1) {
        queue.push(card);
        total += 1;
      }
    }
    position += 1;
    updateStats();
    renderCard({ focus: true });
  }

  function renderDone() {
    current = null;
    stage.innerHTML = "";
    const tomorrow = (() => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d;
    })();
    const tKey = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
    const stillDue = countDue(state, deck);
    const dueTomorrow = deck.filter((c) => state.cards[c.id] && state.cards[c.id].d <= tKey && state.cards[c.id].d > today()).length;
    const allNewSeen = deck.every((c) => state.cards[c.id]);
    stage.append(
      el("h2", "text-lg font-bold", stillDue ? `${stillDue} card${stillDue === 1 ? "" : "s"} still due` : total ? "Done for today" : "Nothing due right now"),
      el(
        "p",
        "text-sm text-[var(--muted-foreground)]",
        `${dueTomorrow} card${dueTomorrow === 1 ? "" : "s"} due tomorrow.` +
          (allNewSeen ? " You have seen every card in the deck." : " Raise \"New cards per day\" if you want more today.")
      )
    );
    const actions = el("div", "flex flex-wrap gap-2");
    if (stillDue) {
      const again = button(`Review ${stillDue} more`, BTN_PRIMARY, () => {
        startSession();
        stage.focus();
      });
      actions.appendChild(again);
      current = { card: null, phase: "done", keys: { " ": () => again.click() } };
    }
    actions.appendChild(button("Try the signal drill", stillDue ? BTN_SECONDARY : BTN_PRIMARY, () => selectTab(tabs[1], { focus: true })));
    stage.appendChild(actions);
  }

  function renderCard({ focus = false } = {}) {
    if (position >= queue.length) {
      renderDone();
      if (focus) stage.focus();
      return;
    }
    const card = queue[position];
    current = { card, phase: "front", keys: {} };
    stage.innerHTML = "";
    stage.appendChild(cardHeader(card));
    if (card.kind === "recall") renderRecall(card);
    else if (card.kind === "truefalse") renderTrueFalse(card);
    else renderChoice(card);
    if (focus) stage.focus();
  }

  function renderRecall(card) {
    stage.append(
      el("p", "text-xs uppercase tracking-wide text-[var(--muted-foreground)]", card.prompt),
      el("p", "text-lg font-semibold text-[var(--foreground)] prose-measure", card.front)
    );
    const answerWrap = el("div", "space-y-4");
    answerWrap.setAttribute("aria-live", "polite");
    const actions = el("div", "flex flex-wrap gap-2");
    const reveal = button("Show answer", BTN_PRIMARY, () => showBack());
    actions.appendChild(reveal);
    stage.append(answerWrap, actions);
    current.keys = { " ": () => showBack() };

    function showBack() {
      if (current.phase !== "front") return;
      current.phase = "back";
      answerWrap.appendChild(el("p", "prose-measure text-[var(--foreground)] border-l-4 pl-3 border-[var(--primary)]", card.back));
      actions.innerHTML = "";
      const ratings = [
        ["again", "Again", "1"],
        ["hard", "Hard", "2"],
        ["good", "Good", "3"]
      ];
      for (const [rating, label, key] of ratings) {
        const when = formatDays(previewDays(state, card.id, rating));
        const b = button(`${label} · ${when}`, rating === "good" ? BTN_PRIMARY : BTN_SECONDARY, () => finishCard(rating));
        b.setAttribute("aria-keyshortcuts", key);
        actions.appendChild(b);
      }
      current.keys = { 1: () => finishCard("again"), 2: () => finishCard("hard"), 3: () => finishCard("good") };
      actions.lastChild.focus();
    }
  }

  function gradedFeedback(isCorrect, headline, detail) {
    const box = el("div", "max-w-[70ch] text-sm p-3.5 rounded-lg border bg-[var(--background)] space-y-1");
    box.style.borderColor = isCorrect ? "var(--success)" : "var(--error)";
    const status = el("div", "font-semibold", `${isCorrect ? "✓ Correct." : "✗ Not quite."} ${headline}`);
    status.style.color = isCorrect ? "var(--success)" : "var(--error)";
    box.append(status, el("div", "text-[var(--foreground)]", detail));
    return box;
  }

  function addNext(actions, rating) {
    actions.innerHTML = "";
    const next = button("Next", BTN_PRIMARY, () => finishCard(rating));
    next.setAttribute("aria-keyshortcuts", "Space");
    actions.appendChild(next);
    current.keys = { " ": () => finishCard(rating) };
    next.focus();
  }

  function renderTrueFalse(card) {
    const showTrue = Math.random() < 0.5;
    const statement = showTrue ? card.t : card.f;
    stage.append(
      el("p", "text-xs uppercase tracking-wide text-[var(--muted-foreground)]", "True or false?"),
      el("p", "text-lg font-semibold text-[var(--foreground)] prose-measure", statement)
    );
    const feedback = el("div");
    feedback.setAttribute("aria-live", "polite");
    const actions = el("div", "flex flex-wrap gap-2");
    const answer = (saysTrue) => {
      if (current.phase !== "front") return;
      current.phase = "answered";
      const correct = saysTrue === showTrue;
      feedback.appendChild(
        gradedFeedback(correct, `This statement is ${showTrue ? "true" : "false"}.`, card.explanation)
      );
      addNext(actions, correct ? "good" : "again");
    };
    const tBtn = button("True", BTN_SECONDARY, () => answer(true));
    const fBtn = button("False", BTN_SECONDARY, () => answer(false));
    tBtn.setAttribute("aria-keyshortcuts", "T");
    fBtn.setAttribute("aria-keyshortcuts", "F");
    actions.append(tBtn, fBtn);
    stage.append(feedback, actions);
    current.keys = { t: () => answer(true), f: () => answer(false) };
  }

  function renderChoice(card) {
    const q = card.question;
    stage.appendChild(el("p", "text-base font-medium text-[var(--foreground)] prose-measure", q.prompt));
    const options = el("div", "space-y-2 max-w-[70ch]");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", "Answer options");
    const feedback = el("div");
    feedback.setAttribute("aria-live", "polite");
    const actions = el("div", "flex flex-wrap gap-2");
    const buttons = q.options.map((text, i) => {
      const b = el("button", OPTION_BTN);
      b.type = "button";
      b.setAttribute("aria-keyshortcuts", String(i + 1));
      b.append(el("span", "font-semibold text-[var(--muted-foreground)] shrink-0", `${String.fromCharCode(65 + i)}.`), el("span", "flex-1", text));
      b.addEventListener("click", () => pick(i));
      options.appendChild(b);
      return b;
    });
    let given = null;
    function pick(i) {
      if (current.phase !== "front") return;
      given = toggleOption(q, given, i);
      const chosen = chosenIndexes(given);
      if (isMulti(q)) {
        buttons.forEach((b, j) => {
          const on = chosen.includes(j);
          b.setAttribute("aria-pressed", String(on));
          b.style.borderColor = on ? "var(--primary)" : "";
          b.style.borderWidth = on ? "2px" : "";
        });
      }
      // Multiple-select questions are graded once the last required option is picked.
      if (!isAnswered(q, given)) return;
      current.phase = "answered";
      const correct = isCorrect(q, given);
      const right = correctIndexes(q);
      buttons.forEach((b, j) => {
        b.setAttribute("aria-disabled", "true");
        b.classList.remove("cursor-pointer");
        if (right.includes(j)) {
          b.style.borderColor = "var(--success)";
          b.style.borderWidth = "2px";
          b.appendChild(el("span", "font-bold", "✓"));
        } else if (chosen.includes(j)) {
          b.style.borderColor = "var(--error)";
          b.style.borderWidth = "2px";
          b.appendChild(el("span", "font-bold", "✗"));
        }
      });
      feedback.appendChild(gradedFeedback(correct, `The answer is ${formatLetters(right)}.`, q.rationale));
      addNext(actions, correct ? "good" : "again");
    }
    stage.append(options, feedback, actions);
    current.keys = Object.fromEntries(q.options.map((_, i) => [String(i + 1), () => pick(i)]));
  }

  // ---------- Signal drill ----------
  const drill = { active: false, items: [], index: 0, correct: 0, missed: [], start: 0, timer: null, keys: {} };
  const categoryAnswers = {};
  for (const s of SIGNALS) (categoryAnswers[s.category] ||= new Set()).add(s.answer);

  function stopTimer() {
    if (drill.timer) clearInterval(drill.timer);
    drill.timer = null;
  }

  function renderDrillStart() {
    stopTimer();
    drill.active = false;
    drill.keys = {};
    drillStage.innerHTML = "";
    const best = loadReview().drillBest;
    drillStage.append(
      el("h2", "text-lg font-bold", "Signal drill"),
      el(
        "p",
        "text-sm text-[var(--muted-foreground)]",
        best ? `Best round: ${best.score}/${DRILL_LENGTH} in ${best.seconds.toFixed(1)} s.` : `${SIGNALS.length} phrases in the pool. Your best round is saved.`
      )
    );
    const row = el("div", "flex flex-wrap items-end gap-3");
    const label = el("label", "flex flex-col gap-1 text-sm text-[var(--muted-foreground)]", "Topic");
    const select = el("select", "px-2 py-1.5 rounded-md border border-[var(--input-border)] bg-[var(--background)] text-[var(--foreground)] text-sm");
    select.appendChild(Object.assign(el("option", "", "All topics"), { value: "all" }));
    for (const [key, name] of Object.entries(SIGNAL_CATEGORIES)) {
      select.appendChild(Object.assign(el("option", "", name), { value: key }));
    }
    label.appendChild(select);
    const start = button("Start round", BTN_PRIMARY, () => startDrill(select.value));
    row.append(label, start);
    drillStage.appendChild(row);
    drill.keys = { " ": () => startDrill(select.value) };
  }

  function startDrill(category) {
    const pool = SIGNALS.filter((s) => category === "all" || s.category === category);
    drill.items = shuffle(pool).slice(0, DRILL_LENGTH);
    drill.index = 0;
    drill.correct = 0;
    drill.missed = [];
    drill.active = true;
    drill.start = performance.now();
    stopTimer();
    renderDrillQuestion();
    drillStage.focus();
  }

  function elapsed() {
    return (performance.now() - drill.start) / 1000;
  }

  function renderDrillQuestion() {
    if (drill.index >= drill.items.length) return renderDrillEnd();
    const item = drill.items[drill.index];
    const others = shuffle([...categoryAnswers[item.category]].filter((a) => a !== item.answer)).slice(0, 3);
    const choices = shuffle([item.answer, ...others]);

    drillStage.innerHTML = "";
    const head = el("div", "flex items-center justify-between text-xs tabular-nums");
    const timerEl = el("span", "text-[var(--muted-foreground)]", `${elapsed().toFixed(1)} s`);
    timerEl.setAttribute("aria-hidden", "true");
    head.append(el("span", "font-semibold text-[var(--primary)]", `${drill.index + 1} / ${drill.items.length} · ${SIGNAL_CATEGORIES[item.category]}`), timerEl);
    stopTimer();
    drill.timer = setInterval(() => (timerEl.textContent = `${elapsed().toFixed(1)} s`), 100);

    const cue = el("p", "text-lg font-semibold text-[var(--foreground)] prose-measure", item.cue);
    const options = el("div", "grid gap-2 sm:grid-cols-2");
    options.setAttribute("role", "group");
    options.setAttribute("aria-label", "Pick the service");
    const feedback = el("div", "text-sm");
    feedback.setAttribute("aria-live", "polite");
    const actions = el("div", "flex gap-2");

    let answered = false;
    const buttons = choices.map((choice, i) => {
      const b = el("button", OPTION_BTN);
      b.type = "button";
      b.setAttribute("aria-keyshortcuts", String(i + 1));
      b.append(el("span", "font-semibold text-[var(--muted-foreground)] shrink-0", String(i + 1)), el("span", "flex-1", choice));
      b.addEventListener("click", () => pick(i));
      options.appendChild(b);
      return b;
    });

    function advance() {
      drill.index += 1;
      renderDrillQuestion();
      drillStage.focus();
    }

    function pick(i) {
      if (answered) return;
      answered = true;
      const correct = choices[i] === item.answer;
      buttons.forEach((b, j) => {
        b.setAttribute("aria-disabled", "true");
        if (choices[j] === item.answer) {
          b.style.borderColor = "var(--success)";
          b.style.borderWidth = "2px";
        } else if (j === i) {
          b.style.borderColor = "var(--error)";
          b.style.borderWidth = "2px";
        }
      });
      if (correct) {
        drill.correct += 1;
        feedback.textContent = "✓ Correct";
        feedback.style.color = "var(--success)";
        drill.keys = {};
        setTimeout(advance, 600);
      } else {
        drill.missed.push(item);
        queueForToday(signalCardId(item.cue));
        feedback.textContent = `✗ It's ${item.answer}.`;
        feedback.style.color = "var(--error)";
        const next = button("Next", BTN_PRIMARY, advance);
        next.setAttribute("aria-keyshortcuts", "Space");
        actions.appendChild(next);
        drill.keys = { " ": advance };
        next.focus();
      }
    }

    drillStage.append(head, cue, options, feedback, actions);
    drill.keys = Object.fromEntries(choices.map((_, i) => [String(i + 1), () => pick(i)]));
  }

  function renderDrillEnd() {
    stopTimer();
    drill.active = false;
    const seconds = elapsed();
    const reviewState = loadReview();
    const prev = reviewState.drillBest;
    const isBest = drill.items.length === DRILL_LENGTH && (!prev || drill.correct > prev.score || (drill.correct === prev.score && seconds < prev.seconds));
    if (isBest) {
      reviewState.drillBest = { score: drill.correct, seconds };
      saveReview(reviewState);
    }
    drillStage.innerHTML = "";
    drillStage.append(
      el("h2", "text-lg font-bold", `${drill.correct} / ${drill.items.length} in ${seconds.toFixed(1)} s${isBest ? " · new best" : ""}`)
    );
    if (drill.missed.length) {
      drillStage.appendChild(el("p", "text-sm text-[var(--muted-foreground)]", "Missed (added to today's review):"));
      const list = el("ul", "list-disc pl-5 space-y-1 text-sm");
      for (const m of drill.missed) {
        const li = el("li");
        li.append(el("span", "text-[var(--foreground)]", m.cue), el("span", "text-[var(--muted-foreground)]", " → "), el("strong", "", m.answer));
        list.appendChild(li);
      }
      drillStage.appendChild(list);
    }
    const actions = el("div", "flex flex-wrap gap-2");
    actions.append(button("Another round", BTN_PRIMARY, renderDrillStart));
    drillStage.appendChild(actions);
    drill.keys = { " ": renderDrillStart };
    stateRefreshFromStorage();
  }

  function stateRefreshFromStorage() {
    // The drill writes missed cards straight to storage; keep the daily view in sync.
    state = loadReview();
    updateStats();
  }

  // ---------- Keyboard shortcuts ----------
  document.addEventListener("keydown", (event) => {
    if (container.hidden || event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return;
    const onDrill = !panels["review-tab-drill"].hidden;
    const keys = onDrill ? drill.keys : current?.keys;
    if (!keys) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    // Let a focused button handle Space/Enter itself, except the tab that is already selected:
    // activating it again does nothing, so Space goes to the card instead.
    const onSelectedTab = event.target.getAttribute?.("aria-selected") === "true";
    if ((key === " " || key === "Enter") && event.target.tagName === "BUTTON" && !onSelectedTab) return;
    const action = keys[key];
    if (!action) return;
    event.preventDefault();
    action();
  });

  window.addEventListener("review:changed", stateRefreshFromStorage);

  selectTab(tabs[0]); // also starts today's session

  return {
    refresh() {
      // Called when the view is shown again: pick up cards queued from labs or another tab.
      if (!current || current.phase === "front" || current.phase === "done") startSession();
    }
  };
}
