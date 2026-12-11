import { DEEP_DIVES } from "../data/deep-dives.js";
import { renderFinopsDeepDive } from "./deep-dives/finops.js";
import { renderMigrationDeepDive } from "./deep-dives/migration.js";
import { renderResilienceDeepDive } from "./deep-dives/resilience.js";
import { renderComputeDeepDive } from "./deep-dives/compute.js";
import { renderNetworkingDeepDive } from "./deep-dives/networking.js";
import { renderSecurityDeepDive } from "./deep-dives/security.js";
import { renderDeliveryDeepDive } from "./deep-dives/delivery.js";
import { renderSreDeepDive } from "./deep-dives/sre.js";

const RENDERERS = {
  finops: renderFinopsDeepDive,
  migration: renderMigrationDeepDive,
  resilience: renderResilienceDeepDive,
  compute: renderComputeDeepDive,
  networking: renderNetworkingDeepDive,
  security: renderSecurityDeepDive,
  delivery: renderDeliveryDeepDive,
  sre: renderSreDeepDive
};

export function mountDeepDives(container) {
  let activeTopicId = null;

  container.innerHTML = `<div id="deep-dive-body"></div>`;
  const bodyEl = container.querySelector("#deep-dive-body");

  function selectTopic(topicId) {
    const found = DEEP_DIVES.find((d) => d.id === topicId && RENDERERS[d.id]) || DEEP_DIVES[0];
    if (activeTopicId === found.id) return;
    activeTopicId = found.id;
    try {
      RENDERERS[found.id](bodyEl);
    } catch (err) {
      console.error(`Failed to render deep dive "${found.id}"`, err);
      bodyEl.innerHTML = "";
      const h1 = document.createElement("h1");
      h1.className = "text-2xl font-bold";
      h1.textContent = "This lab failed to load";
      bodyEl.appendChild(h1);
    }
  }

  selectTopic("finops");

  return {
    openTopic(topicId) {
      selectTopic(topicId);
    }
  };
}
