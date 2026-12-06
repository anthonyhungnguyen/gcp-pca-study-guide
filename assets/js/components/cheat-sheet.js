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
  details.className = "bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden";
  if (defaultOpen) details.open = true;

  const summary = document.createElement("summary");
  summary.className = "px-4 py-3 bg-[var(--sidebar)] border-b border-[var(--card-border)] justify-between";

  const titleSpan = document.createElement("span");
  titleSpan.className = "font-semibold text-sm flex-1 min-w-0";
  titleSpan.textContent = `Quick Cheat Sheet: ${sheet.title}`;

  const countSpan = document.createElement("span");
  countSpan.className = "px-2 py-0.5 rounded-full text-xs font-semibold shrink-0 border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] tabular-nums";
  countSpan.textContent = `${sheet.rows.length} rules • ${sheet.traps.length} traps`;

  summary.append(titleSpan, countSpan);

  const body = document.createElement("div");
  body.className = "p-4 space-y-4";

  // Action bar (Copy Markdown & Print)
  const actionRow = document.createElement("div");
  actionRow.className = "no-print flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--card-border)]";

  const hint = document.createElement("span");
  hint.className = "text-xs text-[var(--muted-foreground)]";
  hint.textContent = "Exam-day rapid review summary for this page.";

  const btnGroup = document.createElement("div");
  btnGroup.className = "flex items-center gap-2 shrink-0";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] hover:opacity-90 cursor-pointer";
  copyBtn.textContent = "Copy Markdown";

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
    setTimeout(() => {
      copyBtn.textContent = "Copy Markdown";
    }, 1800);
  });

  const printBtn = document.createElement("button");
  printBtn.type = "button";
  printBtn.className = "px-2.5 py-1 rounded-md text-xs font-semibold bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] hover:opacity-90 cursor-pointer";
  printBtn.textContent = "Print";
  printBtn.addEventListener("click", () => window.print());

  btnGroup.append(copyBtn, printBtn);
  actionRow.append(hint, btnGroup);

  // Clean 2-column responsive cheat sheet list/table
  const listWrap = document.createElement("div");
  listWrap.className = "divide-y divide-[var(--card-border)] border border-[var(--card-border)] rounded-lg overflow-hidden";

  const headerRow = document.createElement("div");
  headerRow.className = "hidden sm:grid sm:grid-cols-12 gap-3 px-3 py-2 bg-[var(--sidebar)] text-xs font-semibold text-[var(--muted-foreground)]";
  const hLeft = document.createElement("div");
  hLeft.className = "sm:col-span-4";
  hLeft.textContent = sheet.leftHeader;
  const hRight = document.createElement("div");
  hRight.className = "sm:col-span-8";
  hRight.textContent = sheet.rightHeader;
  headerRow.append(hLeft, hRight);
  listWrap.appendChild(headerRow);

  for (const [left, right] of sheet.rows) {
    const rowEl = document.createElement("div");
    rowEl.className = "grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3 px-3 py-2.5 text-xs sm:text-sm bg-[var(--background)]";

    const colLeft = document.createElement("div");
    colLeft.className = "sm:col-span-4 font-semibold text-[var(--foreground)]";
    colLeft.textContent = left;

    const colRight = document.createElement("div");
    colRight.className = "sm:col-span-8 text-[var(--muted-foreground)]";
    colRight.textContent = right;

    rowEl.append(colLeft, colRight);
    listWrap.appendChild(rowEl);
  }

  // Watch-Out Traps section
  const trapsWrap = document.createElement("div");
  trapsWrap.className = "pt-2 border-t border-[var(--card-border)] space-y-1.5";

  const trapsHeading = document.createElement("div");
  trapsHeading.className = "text-xs font-semibold uppercase tracking-wide";
  trapsHeading.style.color = "var(--warning)";
  trapsHeading.textContent = "Watch-Out Traps";

  const trapsList = document.createElement("ul");
  trapsList.className = "list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--foreground)]";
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
