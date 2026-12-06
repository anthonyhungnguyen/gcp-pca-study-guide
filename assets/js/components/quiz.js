export function renderQuizList({ container, scoreEl, questions, answersState }) {
  function updateScore() {
    if (!scoreEl) return;
    const correct = answersState.reduce((acc, ans, idx) => acc + (ans === questions[idx].answer ? 1 : 0), 0);
    scoreEl.textContent = `Score: ${correct} / ${questions.length}`;
  }

  container.innerHTML = "";
  questions.forEach((q, qIdx) => {
    const item = document.createElement("article");
    item.className = "py-5 border-b border-[var(--card-border)] last:border-b-0 space-y-3";

    const header = document.createElement("div");
    header.className = "flex flex-wrap items-center justify-between gap-2 text-xs";

    const domainTag = document.createElement("span");
    domainTag.className = "font-semibold text-[var(--primary)]";
    domainTag.textContent = q.domain;

    const countTag = document.createElement("span");
    countTag.className = "text-[var(--muted-foreground)] tabular-nums";
    countTag.textContent = `Question ${qIdx + 1} of ${questions.length}`;
    header.append(domainTag, countTag);

    const promptEl = document.createElement("p");
    promptEl.className = "prose-measure font-medium text-[var(--foreground)]";
    promptEl.textContent = q.prompt;

    const optionsList = document.createElement("div");
    optionsList.className = "space-y-2 max-w-[70ch]";

    const feedback = document.createElement("div");
    feedback.className = "hidden max-w-[70ch] text-sm p-3.5 rounded-lg border bg-[var(--sidebar)]";

    function applyFeedback(optIdx) {
      const isCorrect = optIdx === q.answer;
      Array.from(optionsList.children).forEach((child, cIdx) => {
        child.style.borderColor = "";
        if (cIdx === q.answer) {
          child.style.borderColor = "var(--success)";
        } else if (cIdx === optIdx && !isCorrect) {
          child.style.borderColor = "var(--error)";
        }
      });

      feedback.classList.remove("hidden");
      feedback.style.borderColor = isCorrect ? "var(--success)" : "var(--error)";
      feedback.innerHTML = "";

      const status = document.createElement("div");
      status.className = "font-semibold mb-1";
      status.style.color = isCorrect ? "var(--success)" : "var(--error)";
      status.textContent = isCorrect
        ? "Correct!"
        : `Not quite — Correct answer is ${String.fromCharCode(65 + q.answer)}.`;

      const rationale = document.createElement("div");
      rationale.className = "text-[var(--foreground)]";
      rationale.textContent = q.rationale;
      feedback.append(status, rationale);
    }

    q.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "w-full text-left px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--sidebar)] text-sm transition-colors cursor-pointer flex items-start gap-2.5";

      const letterEl = document.createElement("span");
      letterEl.className = "font-semibold text-[var(--muted-foreground)] shrink-0";
      letterEl.textContent = `${String.fromCharCode(65 + optIdx)}.`;

      const textEl = document.createElement("span");
      textEl.textContent = optText;
      btn.append(letterEl, textEl);

      btn.addEventListener("click", () => {
        answersState[qIdx] = optIdx;
        applyFeedback(optIdx);
        updateScore();
      });

      optionsList.appendChild(btn);
    });

    if (answersState[qIdx] !== null && answersState[qIdx] !== undefined) {
      applyFeedback(answersState[qIdx]);
    }

    item.append(header, promptEl, optionsList, feedback);
    container.appendChild(item);
  });

  updateScore();
}
