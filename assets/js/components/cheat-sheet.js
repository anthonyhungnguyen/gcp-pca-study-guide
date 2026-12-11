import { CHEAT_SHEETS } from "../data/cheat-sheets.js";

function toMarkdown(sheet) {
  const lines = [
    `# PCA Quick Cheat Sheet: ${sheet.title}`,
    "",
    `| ${sheet.leftHeader} | ${sheet.rightHeader} |`,
    "| :--- | :--- |"
  ];
  for (const [left, right] of sheet.rows) {
    lines.push(`| ${left.replace(/\|/g, "\\|")} | ${right.replace(/\|/g, "\\|")} |`);
  }
  lines.push("", "## Watch-Out Traps", "");
  for (const trap of sheet.traps) {
    lines.push(`- ${trap}`);
  }
  return lines.join("\n");
}

export function renderCheatSheet(key, { defaultOpen = false } = {}) {
  const sheet = CHEAT_SHEETS[key];
  if (!sheet) return document.createDocumentFragment();

  const section = document.createElement("section");
  section.className = "accordion cheat-sheet-section";
  section.setAttribute("aria-label", `Quick Cheat Sheet: ${sheet.title}`);

  const details = document.createElement("details");
  details.className = "bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl overflow-hidden";
  if (defaultOpen) details.open = true;

  const summary = document.createElement("summary");
  summary.className = "px-4 py-3 justify-between";

  const titleSpan = document.createElement("span");
  titleSpan.className = "font-semibold text-sm flex-1 min-w-0 text-[var(--foreground)]";
  titleSpan.textContent = `Quick Cheat Sheet: ${sheet.title}`;

  const countSpan = document.createElement("span");
  countSpan.className = "text-xs font-medium shrink-0 text-[var(--muted-foreground)] tabular-nums";
  countSpan.textContent = `${sheet.rows.length} rules • ${sheet.traps.length} traps`;

  summary.append(titleSpan, countSpan);

  const body = document.createElement("div");
  body.className = "px-4 pb-4 pt-3 border-t border-[var(--card-border)] bg-[var(--background)] space-y-4";

  const actionRow = document.createElement("div");
  actionRow.className = "no-print flex flex-wrap items-center justify-between gap-2";

  const hint = document.createElement("span");
  hint.className = "text-xs text-[var(--muted-foreground)]";
  hint.textContent = "Exam-day rapid review summary for this page.";

  const btnGroup = document.createElement("div");
  btnGroup.className = "flex items-center gap-2 shrink-0";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] hover:opacity-90 cursor-pointer";
  copyBtn.textContent = "Copy Markdown";

  const copyStatus = document.createElement("span");
  copyStatus.className = "sr-only";
  copyStatus.setAttribute("aria-live", "polite");

  const recallBtn = document.createElement("button");
  recallBtn.type = "button";
  recallBtn.setAttribute("aria-pressed", "false");
  recallBtn.className = "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] hover:opacity-90 cursor-pointer";
  recallBtn.textContent = "Recall Mode (Blur)";

  copyBtn.addEventListener("click", async () => {
    const md = toMarkdown(sheet);
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(md);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = md;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      ta.remove();
    }
    copyBtn.textContent = copied ? "Copied!" : "Copy failed";
    copyStatus.textContent = copied ? "Cheat sheet copied to clipboard as Markdown." : "Copy failed.";
    setTimeout(() => {
      copyBtn.textContent = "Copy Markdown";
      copyStatus.textContent = "";
    }, 1800);
  });

  const printBtn = document.createElement("button");
  printBtn.type = "button";
  printBtn.className = "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] hover:opacity-90 cursor-pointer";
  printBtn.textContent = "Print";
  printBtn.addEventListener("click", () => window.print());

  btnGroup.append(recallBtn, copyBtn, printBtn, copyStatus);
  actionRow.append(hint, btnGroup);

  const listWrap = document.createElement("div");
  listWrap.className = "divide-y divide-[var(--card-border)] border-y border-[var(--card-border)]";

  const headerRow = document.createElement("div");
  headerRow.className = "hidden sm:grid sm:grid-cols-12 gap-3 py-2 text-xs font-semibold text-[var(--muted-foreground)]";
  const hLeft = document.createElement("div");
  hLeft.className = "sm:col-span-4";
  hLeft.textContent = sheet.leftHeader;
  const hRight = document.createElement("div");
  hRight.className = "sm:col-span-8";
  hRight.textContent = sheet.rightHeader;
  headerRow.append(hLeft, hRight);
  listWrap.appendChild(headerRow);

  // Each answer cell becomes a keyboard-operable toggle while Recall Mode is on. Blurred
  // answer text is hidden from assistive tech until revealed, so screen-reader users get
  // the same self-test as sighted users.
  const answerCells = [];
  let recallOn = false;

  function setCellState(cell, { blurred, revealed }) {
    const { answerEl, hintEl } = cell;
    const hidden = blurred && !revealed;
    answerEl.classList.toggle("cheat-blurred", blurred);
    answerEl.classList.toggle("revealed", blurred && revealed);
    if (hidden) answerEl.setAttribute("aria-hidden", "true");
    else answerEl.removeAttribute("aria-hidden");
    hintEl.textContent = hidden ? "Answer hidden. Press Enter or Space to reveal." : "";

    if (blurred) {
      cell.el.setAttribute("role", "button");
      cell.el.tabIndex = 0;
      cell.el.setAttribute("aria-expanded", String(revealed));
      cell.el.classList.add("cursor-pointer");
    } else {
      cell.el.removeAttribute("role");
      cell.el.removeAttribute("tabindex");
      cell.el.removeAttribute("aria-expanded");
      cell.el.classList.remove("cursor-pointer");
    }
    cell.revealed = revealed;
  }

  for (const [left, right] of sheet.rows) {
    const rowEl = document.createElement("div");
    rowEl.className = "grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 py-2.5 text-sm";

    const colLeft = document.createElement("div");
    colLeft.className = "sm:col-span-4 font-semibold text-[var(--foreground)]";
    colLeft.textContent = left;

    const colRight = document.createElement("div");
    colRight.className = "sm:col-span-8 text-[var(--muted-foreground)] rounded";

    const answerEl = document.createElement("span");
    answerEl.textContent = right;
    const hintEl = document.createElement("span");
    hintEl.className = "sr-only";
    colRight.append(answerEl, hintEl);

    const cell = { el: colRight, answerEl, hintEl, revealed: false };
    const toggleReveal = () => {
      if (!recallOn) return;
      setCellState(cell, { blurred: true, revealed: !cell.revealed });
    };
    colRight.addEventListener("click", toggleReveal);
    colRight.addEventListener("keydown", (event) => {
      if (!recallOn) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleReveal();
      }
    });
    answerCells.push(cell);

    rowEl.append(colLeft, colRight);
    listWrap.appendChild(rowEl);
  }

  recallBtn.addEventListener("click", () => {
    const next = recallBtn.getAttribute("aria-pressed") !== "true";
    recallBtn.setAttribute("aria-pressed", String(next));
    recallBtn.style.backgroundColor = next ? "var(--primary)" : "var(--secondary)";
    recallBtn.style.color = next ? "var(--primary-foreground)" : "var(--secondary-foreground)";
    recallBtn.style.borderColor = next ? "var(--primary)" : "var(--border)";
    recallBtn.textContent = next ? "Recall Mode: On (Click row)" : "Recall Mode (Blur)";
    recallOn = next;
    for (const cell of answerCells) {
      setCellState(cell, { blurred: next, revealed: false });
    }
  });

  const trapsWrap = document.createElement("div");
  trapsWrap.className = "space-y-1.5";

  const trapsHeading = document.createElement("div");
  trapsHeading.className = "text-xs font-semibold uppercase tracking-wide";
  trapsHeading.style.color = "var(--warning)";
  trapsHeading.textContent = "Watch-Out Traps";

  const trapsList = document.createElement("ul");
  trapsList.className = "list-disc pl-5 space-y-1.5 text-sm text-[var(--foreground)] prose-measure";
  for (const trap of sheet.traps) {
    const li = document.createElement("li");
    li.textContent = trap;
    trapsList.appendChild(li);
  }

  trapsWrap.append(trapsHeading, trapsList);
  body.append(actionRow, listWrap, trapsWrap);
  details.append(summary, body);
  section.appendChild(details);
  return section;
}
