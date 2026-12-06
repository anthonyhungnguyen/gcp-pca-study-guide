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
    const found = DEEP_DIVES.find((d) => d.id === topicId) || DEEP_DIVES[0];
    if (activeTopicId === found.id) return;
    activeTopicId = found.id;
    const renderFn = RENDERERS[found.id] || renderFinopsDeepDive;
    renderFn(bodyEl);
  }

  selectTopic("finops");

  return {
    openTopic(topicId) {
      selectTopic(topicId);
    }
  };
}
