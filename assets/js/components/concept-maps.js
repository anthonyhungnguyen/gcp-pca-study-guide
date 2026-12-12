// Small, reusable concept-map building blocks drawn with HTML and CSS rather than SVG, so they
// wrap on phones, follow the light/dark theme and read as plain lists to screen readers.
// Every function returns a DOM node; all text is set with textContent.

const TONES = {
  blue: "var(--chart-1)",
  teal: "var(--chart-2)",
  amber: "var(--chart-3)",
  violet: "var(--chart-4)",
  pink: "var(--chart-5)",
  green: "var(--chart-6)",
  muted: "var(--border)",
  error: "var(--error)",
  success: "var(--success)"
};

const toneColor = (tone) => TONES[tone] || TONES.blue;

// Literal class names so Tailwind's scanner compiles them.
const LG_COLS = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };
const SM_COLS = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4", 5: "sm:grid-cols-5" };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

// A decorative arrow that points down on phones and right from the sm breakpoint.
function arrow({ vertical = false } = {}) {
  const a = el("div", "concept-arrow flex items-center justify-center text-[var(--muted-foreground)] select-none shrink-0");
  a.setAttribute("aria-hidden", "true");
  if (vertical) {
    a.append(el("span", "text-lg leading-none", "↓"));
  } else {
    a.append(el("span", "text-lg leading-none sm:hidden", "↓"), el("span", "text-lg leading-none hidden sm:inline", "→"));
  }
  return a;
}

function box({ title, detail, tone, tag, small = false }) {
  const b = el("div", "rounded-r-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-2.5 border-l-4 space-y-0.5");
  b.style.borderLeftColor = toneColor(tone);
  if (tag) b.appendChild(el("div", "text-[11px] font-semibold uppercase tracking-wide text-[var(--muted-foreground)]", tag));
  b.appendChild(el("div", `${small ? "text-xs" : "text-sm"} font-semibold text-[var(--foreground)]`, title));
  if (detail) b.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", detail));
  return b;
}

// The card every map sits in: title, one-line takeaway, the drawing, optional footnote.
export function mapFigure({ title, caption, body, footnote }) {
  const fig = el("figure", "concept-map bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-5 space-y-4 m-0");
  const head = el("div", "space-y-1");
  head.appendChild(el("div", "text-[11px] font-semibold uppercase tracking-wide text-[var(--primary)]", "Concept map"));
  head.appendChild(el("h3", "text-base font-bold text-[var(--foreground)]", title));
  if (caption) head.appendChild(el("figcaption", "prose-measure text-sm text-[var(--muted-foreground)]", caption));
  fig.append(head, body);
  if (footnote) fig.appendChild(el("p", "text-xs text-[var(--muted-foreground)]", footnote));
  return fig;
}

// A chain of steps with arrows: horizontal from sm up, stacked on phones.
export function flow(steps, { label, vertical = false } = {}) {
  const list = el("ol", vertical ? "flex flex-col gap-1.5 list-none p-0 m-0" : "flex flex-col sm:flex-row sm:items-stretch gap-1.5 sm:gap-2 list-none p-0 m-0");
  if (label) list.setAttribute("aria-label", label);
  steps.forEach((step, i) => {
    const li = el("li", vertical ? "flex flex-col gap-1.5 min-w-0" : "flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 sm:flex-1 min-w-0");
    const b = box(step);
    if (!vertical) b.classList.add("sm:flex-1", "h-full");
    li.appendChild(b);
    if (i < steps.length - 1) li.appendChild(arrow({ vertical }));
    list.appendChild(li);
  });
  return list;
}

// An ordered evaluation pipeline: each stage can decide (and stop) or pass to the next one.
export function pipeline(stages, { stopLabel = "Match: decide and stop", passLabel = "No match: next step" } = {}) {
  const wrap = el("div", "space-y-1");
  const legend = el("div", "flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--muted-foreground)] pb-2");
  const stop = el("span", "inline-flex items-center gap-1.5");
  const dot = el("span", "inline-block w-2.5 h-2.5 rounded-full");
  dot.style.background = "var(--primary)";
  stop.append(dot, el("span", "", stopLabel));
  const pass = el("span", "inline-flex items-center gap-1.5");
  pass.append(el("span", "", "↓"), el("span", "", passLabel));
  legend.append(stop, pass);
  wrap.appendChild(legend);

  const list = el("ol", "list-none p-0 m-0 space-y-1");
  stages.forEach((stage, i) => {
    const li = el("li", "space-y-1");
    const row = el("div", "flex items-stretch gap-3");
    const badge = el("div", "shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[var(--primary-foreground)]", stage.badge || String(i + 1));
    badge.style.background = stage.muted ? "var(--muted-foreground)" : toneColor(stage.tone);
    badge.setAttribute("aria-hidden", "true");
    const b = box({ title: stage.title, detail: stage.detail, tone: stage.muted ? "muted" : stage.tone, tag: stage.tag });
    b.classList.add("flex-1", "min-w-0");
    if (stage.muted) b.classList.add("border-dashed");
    row.append(badge, b);
    li.appendChild(row);
    if (i < stages.length - 1) {
      const pass = el("div", "flex items-center gap-3 text-xs text-[var(--muted-foreground)]");
      pass.setAttribute("aria-hidden", "true");
      const stem = el("div", "w-9 flex justify-center", "↓");
      pass.append(stem, el("span", "", stage.pass || passLabel));
      li.appendChild(pass);
    }
    list.appendChild(li);
  });
  wrap.appendChild(list);
  return wrap;
}

// One question and the answer it leads to for each case. An option may carry a custom body node.
export function choices({ question, options, columns = 0 }) {
  const wrap = el("div", "space-y-2");
  if (question) {
    const q = el("div", "inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-sm font-semibold text-[var(--foreground)]");
    q.append(el("span", "text-[var(--primary)]", "?"), el("span", "", question));
    wrap.appendChild(q);
  }
  const cols = columns || Math.min(options.length, 4);
  const grid = el("ul", `grid grid-cols-1 sm:grid-cols-2 ${LG_COLS[cols] || ""} gap-2 list-none p-0 m-0`);
  for (const opt of options) {
    const li = el("li", "rounded-b-lg border border-[var(--card-border)] bg-[var(--card)] p-3 border-t-4 space-y-1.5 min-w-0");
    li.style.borderTopColor = toneColor(opt.tone);
    li.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", opt.when));
    const result = el("div", "flex items-start gap-1.5 text-sm font-semibold text-[var(--foreground)]");
    const arr = el("span", "shrink-0", "→");
    arr.style.color = toneColor(opt.tone);
    arr.setAttribute("aria-hidden", "true");
    result.append(arr, el("span", "", opt.title));
    li.appendChild(result);
    if (opt.detail) li.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", opt.detail));
    if (opt.body) li.appendChild(opt.body);
    grid.appendChild(li);
  }
  wrap.appendChild(grid);
  return wrap;
}

// A small labelled grid, e.g. exposure by scope. cells[r][c] is a string or null (not offered).
export function miniGrid({ rowLabels, colLabels, cells, tone }) {
  const table = el("table", "w-full text-xs border-collapse mt-1");
  const thead = el("thead");
  const hr = el("tr");
  hr.appendChild(el("th", "p-1"));
  for (const c of colLabels) hr.appendChild(el("th", "p-1 text-left font-semibold text-[var(--muted-foreground)]", c));
  thead.appendChild(hr);
  const tbody = el("tbody");
  rowLabels.forEach((r, ri) => {
    const tr = el("tr");
    tr.appendChild(el("th", "p-1 pr-2 text-left font-semibold text-[var(--muted-foreground)] whitespace-nowrap align-top", r));
    colLabels.forEach((_, ci) => {
      const v = cells[ri][ci];
      const td = el("td", "p-1 align-top");
      const chip = el("div", "rounded-md px-1.5 py-1 leading-snug", v || "Not offered");
      if (v) {
        chip.classList.add("bg-[var(--sidebar)]", "text-[var(--foreground)]", "border");
        chip.style.borderColor = toneColor(tone);
      } else {
        chip.classList.add("text-[var(--muted-foreground)]", "border", "border-dashed", "border-[var(--border)]");
      }
      td.appendChild(chip);
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.append(thead, tbody);
  return table;
}

// A left-to-right scale (for example how often data is read) with one column per item.
export function scale({ from, to, items }) {
  const wrap = el("div", "space-y-2");
  const axis = el("div", "flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)]");
  const bar = el("div", "flex-1 h-1.5 rounded-full");
  bar.style.background = "linear-gradient(90deg, var(--chart-1), var(--chart-2), var(--chart-3), var(--chart-5))";
  bar.setAttribute("aria-hidden", "true");
  axis.append(el("span", "", from), bar, el("span", "", to));
  const grid = el("ol", `grid grid-cols-2 ${SM_COLS[items.length] || "sm:grid-cols-4"} gap-2 list-none p-0 m-0`);
  for (const item of items) {
    const li = el("li", "rounded-b-lg border border-[var(--card-border)] bg-[var(--card)] p-2.5 border-t-4 space-y-1");
    li.style.borderTopColor = toneColor(item.tone);
    li.appendChild(el("div", "text-sm font-semibold text-[var(--foreground)]", item.title));
    for (const m of item.meta || []) li.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", m));
    grid.appendChild(li);
  }
  wrap.append(axis, grid);
  return wrap;
}

// Rising steps: each rung costs more than the one below. Stacks on phones, climbs from md up.
export function staircase(steps, { axisLabel } = {}) {
  const wrap = el("div", "space-y-2");
  const list = el("ol", "flex flex-col md:flex-row md:items-end gap-2 list-none p-0 m-0");
  const tones = ["green", "teal", "blue", "violet", "pink"];
  steps.forEach((step, i) => {
    const li = el("li", "md:flex-1 min-w-0 flex flex-col");
    const card = el("div", "rounded-b-lg border border-[var(--card-border)] bg-[var(--card)] p-2.5 border-t-4 space-y-1 flex-1");
    card.style.borderTopColor = toneColor(step.tone || tones[i % tones.length]);
    const head = el("div", "flex items-baseline gap-1.5");
    head.append(el("span", "text-xs font-bold text-[var(--muted-foreground)]", String(i + 1)), el("span", "text-sm font-semibold text-[var(--foreground)]", step.title));
    card.appendChild(head);
    if (step.when) card.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", step.when));
    if (step.tools) card.appendChild(el("div", "text-xs text-[var(--foreground)]", step.tools));
    if (step.up) {
      const up = el("div", "text-xs text-[var(--muted-foreground)] pt-1 border-t border-[var(--card-border)]");
      if (i === steps.length - 1) up.textContent = step.up;
      else up.append(el("span", "font-semibold", "Climb when: "), document.createTextNode(step.up));
      card.appendChild(up);
    }
    // The riser: each rung sits higher than the last on wide screens.
    const riser = el("div", "hidden md:block rounded-b-md");
    riser.style.height = `${(i + 1) * 14}px`;
    riser.style.background = toneColor(step.tone || tones[i % tones.length]);
    riser.style.opacity = "0.35";
    riser.setAttribute("aria-hidden", "true");
    li.append(card, riser);
    list.appendChild(li);
  });
  wrap.appendChild(list);
  if (axisLabel) {
    const axis = el("div", "flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)]");
    const bar = el("div", "flex-1 h-px bg-[var(--border)]");
    bar.setAttribute("aria-hidden", "true");
    axis.append(el("span", "", axisLabel[0]), bar, el("span", "", axisLabel[1]));
    wrap.appendChild(axis);
  }
  return wrap;
}

// Horizontal bands stacked top to bottom, with an optional band running down the side.
export function layers(rows, { side } = {}) {
  const wrap = el("div", `grid grid-cols-1 ${side ? "md:grid-cols-[1fr_11rem]" : ""} gap-2`);
  const stack = el("ol", "list-none p-0 m-0 space-y-1.5");
  for (const row of rows) {
    const li = el("li", "rounded-r-lg border border-[var(--card-border)] bg-[var(--card)] p-2.5 border-l-4 sm:flex sm:items-start sm:gap-3");
    li.style.borderLeftColor = toneColor(row.tone);
    const label = el("div", "sm:w-40 shrink-0 space-y-0.5 pb-1 sm:pb-0");
    label.appendChild(el("div", "text-sm font-semibold text-[var(--foreground)]", row.label));
    if (row.sub) label.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", row.sub));
    const chips = el("div", "flex flex-wrap gap-1.5");
    for (const item of row.items) chips.appendChild(el("span", "rounded-md bg-[var(--sidebar)] border border-[var(--card-border)] px-2 py-0.5 text-xs text-[var(--foreground)]", item));
    li.append(label, chips);
    stack.appendChild(li);
  }
  wrap.appendChild(stack);
  if (side) {
    const s = el("div", "rounded-lg border-2 border-dashed p-2.5 space-y-1.5 bg-[var(--card)]");
    s.style.borderColor = toneColor(side.tone || "error");
    s.appendChild(el("div", "text-sm font-semibold text-[var(--foreground)]", side.label));
    if (side.sub) s.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", side.sub));
    for (const item of side.items) s.appendChild(el("div", "text-xs text-[var(--foreground)]", item));
    wrap.appendChild(s);
  }
  return wrap;
}

// Nested boxes showing what lives inside what (for example a global VPC holding regional subnets).
export function scopeBox(node, depth = 0) {
  const b = el("div", `rounded-lg border-2 p-2.5 space-y-2 ${depth === 0 ? "bg-[var(--card)]" : "bg-[var(--sidebar)]"} ${node.dashed ? "border-dashed" : ""}`);
  b.style.borderColor = toneColor(node.tone || "muted");
  const head = el("div", "flex flex-wrap items-baseline gap-x-2 gap-y-0.5");
  head.appendChild(el("span", "text-sm font-semibold text-[var(--foreground)]", node.title));
  if (node.tag) {
    const tag = el("span", "text-[11px] font-semibold uppercase tracking-wide", node.tag);
    tag.style.color = toneColor(node.tone || "muted");
    head.appendChild(tag);
  }
  b.appendChild(head);
  if (node.detail) b.appendChild(el("div", "text-xs text-[var(--muted-foreground)]", node.detail));
  if (node.chips && node.chips.length) {
    const chips = el("div", "flex flex-wrap gap-1.5");
    for (const c of node.chips) chips.appendChild(el("span", "rounded-md bg-[var(--background)] border border-[var(--card-border)] px-2 py-0.5 text-xs text-[var(--foreground)]", c));
    b.appendChild(chips);
  }
  if (node.children && node.children.length) {
    const kids = el("div", `grid grid-cols-1 ${node.children.length > 1 ? "sm:grid-cols-2" : ""} gap-2`);
    for (const child of node.children) kids.appendChild(scopeBox(child, depth + 1));
    b.appendChild(kids);
  }
  return b;
}

// "This maps to that" rows: a source on the left, what it creates or means on the right.
export function mapping(rows, { leftHeader, rightHeader } = {}) {
  const wrap = el("div", "space-y-1.5");
  if (leftHeader || rightHeader) {
    const head = el("div", "hidden sm:grid grid-cols-[1fr_auto_1fr] gap-2 text-xs font-semibold text-[var(--muted-foreground)] px-1");
    head.append(el("span", "", leftHeader || ""), el("span", "w-5"), el("span", "", rightHeader || ""));
    wrap.appendChild(head);
  }
  const list = el("ul", "list-none p-0 m-0 space-y-1.5");
  for (const row of rows) {
    const li = el("li", "grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-1 sm:gap-2");
    const left = box({ title: row.from, detail: row.fromDetail, tone: row.tone, small: true });
    const right = box({ title: row.to, detail: row.note, tone: row.tone, small: true });
    li.append(left, arrow(), right);
    list.appendChild(li);
  }
  wrap.appendChild(list);
  return wrap;
}

// Two options side by side with what each is good and bad at, plus a one-line verdict.
export function versus(a, b, { verdict } = {}) {
  const wrap = el("div", "space-y-2");
  const grid = el("div", "grid grid-cols-1 sm:grid-cols-2 gap-2");
  for (const side of [a, b]) {
    const card = el("div", "rounded-b-lg border border-[var(--card-border)] bg-[var(--card)] p-3 border-t-4 space-y-1.5");
    card.style.borderTopColor = toneColor(side.tone);
    const head = el("div", "flex flex-wrap items-baseline gap-2");
    head.appendChild(el("span", "text-sm font-semibold text-[var(--foreground)]", side.title));
    if (side.badge) {
      const badge = el("span", "text-[11px] font-semibold uppercase tracking-wide", side.badge);
      badge.style.color = toneColor(side.tone);
      head.appendChild(badge);
    }
    card.appendChild(head);
    const list = el("ul", "list-none p-0 m-0 space-y-1 text-xs");
    for (const p of side.pros || []) list.appendChild(mark("+", p, "var(--success)"));
    for (const c of side.cons || []) list.appendChild(mark("−", c, "var(--error)"));
    card.appendChild(list);
    grid.appendChild(card);
  }
  wrap.appendChild(grid);
  if (verdict) wrap.appendChild(el("p", "text-sm font-semibold text-[var(--foreground)]", verdict));
  return wrap;
}

function mark(symbol, text, color) {
  const li = el("li", "flex gap-1.5 text-[var(--foreground)]");
  const s = el("span", "font-bold shrink-0 w-3", symbol);
  s.style.color = color;
  s.setAttribute("aria-hidden", "true");
  const sr = el("span", "sr-only", symbol === "+" ? "Strength: " : "Weakness: ");
  li.append(s, sr, el("span", "", text));
  return li;
}

// A choice and the pillars it pushes up or down.
export function tradeoffs(rows) {
  const list = el("ul", "list-none p-0 m-0 space-y-1.5");
  for (const row of rows) {
    const li = el("li", "rounded-lg border border-[var(--card-border)] bg-[var(--card)] p-2.5 sm:flex sm:items-center sm:gap-3");
    li.appendChild(el("div", "text-sm font-semibold text-[var(--foreground)] sm:w-48 shrink-0 pb-1 sm:pb-0", row.choice));
    const effects = el("div", "flex flex-wrap gap-1.5");
    for (const [label, dir] of row.effects) {
      const chip = el("span", "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs text-[var(--foreground)] bg-[var(--sidebar)]");
      const good = dir === "up";
      chip.style.borderColor = good ? "var(--success)" : "var(--error)";
      const sym = el("span", "font-bold", good ? "▲" : "▼");
      sym.style.color = good ? "var(--success)" : "var(--error)";
      sym.setAttribute("aria-hidden", "true");
      chip.append(sym, el("span", "sr-only", good ? "improves " : "worsens "), el("span", "", label));
      effects.appendChild(chip);
    }
    li.appendChild(effects);
    list.appendChild(li);
  }
  return list;
}

// Folds reference material (full tables, edge cases) away under a map so the page stays short.
export function foldAway(summaryText, nodes) {
  const wrap = el("div", "accordion");
  const details = el("details", "rounded-lg border border-[var(--card-border)] bg-[var(--card)]");
  const summary = el("summary", "px-3 py-2 text-sm font-semibold text-[var(--foreground)]", summaryText);
  const body = el("div", "p-3 pt-1 space-y-4");
  for (const n of nodes) body.appendChild(n);
  details.append(summary, body);
  wrap.appendChild(details);
  return wrap;
}
