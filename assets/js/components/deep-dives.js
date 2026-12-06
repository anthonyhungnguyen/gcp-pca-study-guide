import { DEEP_DIVES } from "../data/deep-dives.js";
import { renderFinopsDeepDive } from "./deep-dives/finops.js";
import { renderNetworkingDeepDive } from "./deep-dives/networking.js";
import { renderSecurityDeepDive } from "./deep-dives/security.js";
import { renderDeliveryDeepDive } from "./deep-dives/delivery.js";
import { renderSreDeepDive } from "./deep-dives/sre.js";

const RENDERERS = {
  finops: renderFinopsDeepDive,
  networking: renderNetworkingDeepDive,
  security: renderSecurityDeepDive,
  delivery: renderDeliveryDeepDive,
  sre: renderSreDeepDive
};

export function mountDeepDives(container, { onTopicChange } = {}) {
  let activeTopicId = "finops";

  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold">Deep Dive Topics</h2>
          <span class="text-xs text-[var(--muted-foreground)]">Interactive labs across all 6 PCA exam sections</span>
        </div>
        <div id="deep-dive-pills" class="flex flex-wrap gap-2"></div>
      </div>
      <div id="deep-dive-body"></div>
    </div>
  `;

  const pillsEl = container.querySelector("#deep-dive-pills");
  const bodyEl = container.querySelector("#deep-dive-body");

  function renderPills() {
    pillsEl.innerHTML = "";
    for (const item of DEEP_DIVES) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = item.id === activeTopicId;
      btn.className = "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer";
      btn.style.backgroundColor = isActive ? "var(--primary)" : "var(--secondary)";
      btn.style.color = isActive ? "var(--primary-foreground)" : "var(--secondary-foreground)";
      btn.style.borderColor = isActive ? "var(--primary)" : "var(--border)";
      btn.textContent = `${item.title} (${item.sectionRef})`;
      btn.addEventListener("click", () => {
        selectTopic(item.id);
        if (onTopicChange) onTopicChange(item.id);
      });
      pillsEl.appendChild(btn);
    }
  }

  function selectTopic(topicId) {
    const found = DEEP_DIVES.find((d) => d.id === topicId) || DEEP_DIVES[0];
    activeTopicId = found.id;
    renderPills();
    const renderFn = RENDERERS[found.id] || renderFinopsDeepDive;
    renderFn(bodyEl);
  }

  selectTopic(activeTopicId);

  return {
    openTopic(topicId) {
      selectTopic(topicId);
    }
  };
}
