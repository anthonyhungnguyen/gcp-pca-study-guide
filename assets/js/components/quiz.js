import { recordQuizMiss } from "../review-store.js";

const letter = (idx) => String.fromCharCode(65 + idx);

export function renderQuizList({ container, scoreEl, questions, answersState }) {
  if (scoreEl) {
    scoreEl.setAttribute("aria-live", "polite");
    scoreEl.setAttribute("aria-atomic", "true");
  }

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
    promptEl.id = `${container.id || "quiz"}-q${qIdx}-prompt`;
    promptEl.textContent = q.prompt;

    const optionsList = document.createElement("div");
    optionsList.className = "space-y-2 max-w-[70ch]";
    optionsList.setAttribute("role", "group");
    optionsList.setAttribute("aria-labelledby", promptEl.id);

    // Feedback is a polite live region so the result is announced without moving focus.
    const feedback = document.createElement("div");
    feedback.className = "max-w-[70ch] text-sm rounded-lg";
    feedback.setAttribute("aria-live", "polite");
    feedback.setAttribute("aria-atomic", "true");

    const optionButtons = [];

    // Locks the question after the first answer and marks correct/incorrect with text and
    // an icon, not color alone. Options use aria-disabled (not disabled) so keyboard focus
    // stays on the chosen option instead of falling back to <body>.
    function applyFeedback(optIdx) {
      const isCorrect = optIdx === q.answer;
      optionButtons.forEach(({ btn, markEl, srEl }, cIdx) => {
        btn.setAttribute("aria-disabled", "true");
        btn.classList.remove("cursor-pointer", "hover:bg-[var(--sidebar)]");
        btn.classList.add("cursor-default");
        btn.style.borderColor = "";
        btn.style.borderWidth = "";
        markEl.textContent = "";
        srEl.textContent = "";
        if (cIdx === q.answer) {
          btn.style.borderColor = "var(--success)";
          btn.style.borderWidth = "2px";
          markEl.textContent = "✓";
          markEl.style.color = "var(--success)";
          srEl.textContent = cIdx === optIdx ? " (your answer, correct)" : " (correct answer)";
        } else if (cIdx === optIdx) {
          btn.style.borderColor = "var(--error)";
          btn.style.borderWidth = "2px";
          markEl.textContent = "✗";
          markEl.style.color = "var(--error)";
          srEl.textContent = " (your answer, incorrect)";
        } else {
          btn.style.opacity = "0.75";
        }
      });

      feedback.className = "max-w-[70ch] text-sm p-3.5 rounded-lg border bg-[var(--sidebar)]";
      feedback.style.borderColor = isCorrect ? "var(--success)" : "var(--error)";
      feedback.innerHTML = "";

      const status = document.createElement("div");
      status.className = "font-semibold mb-1";
      status.style.color = isCorrect ? "var(--success)" : "var(--error)";
      status.textContent = isCorrect
        ? `✓ Correct! The answer is ${letter(q.answer)}.`
        : `✗ Not quite. You chose ${letter(optIdx)}; the correct answer is ${letter(q.answer)}.`;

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
      letterEl.textContent = `${letter(optIdx)}.`;

      const textEl = document.createElement("span");
      textEl.className = "flex-1 min-w-0 break-words";
      textEl.textContent = optText;

      const srEl = document.createElement("span");
      srEl.className = "sr-only";

      const markEl = document.createElement("span");
      markEl.className = "font-bold shrink-0";
      markEl.setAttribute("aria-hidden", "true");

      btn.append(letterEl, textEl, srEl, markEl);

      btn.addEventListener("click", () => {
        if (answersState[qIdx] !== null && answersState[qIdx] !== undefined) return;
        answersState[qIdx] = optIdx;
        applyFeedback(optIdx);
        updateScore();
        // A missed question goes into today's Daily Review queue.
        if (optIdx !== q.answer) recordQuizMiss(q.prompt);
      });

      optionButtons.push({ btn, markEl, srEl });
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
