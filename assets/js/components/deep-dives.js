import { DEEP_DIVES } from "../data/deep-dives.js";
import { renderFinopsDeepDive } from "./deep-dives/finops.js";
import { renderMigrationDeepDive } from "./deep-dives/migration.js";
import { renderResilienceDeepDive } from "./deep-dives/resilience.js";
import { renderComputeDeepDive } from "./deep-dives/compute.js";
import { renderNetworkingDeepDive } from "./deep-dives/networking.js";
import { renderSecurityDeepDive } from "./deep-dives/security.js";
import { renderDeliveryDeepDive } from "./deep-dives/delivery.js";
import { renderSreDeepDive } from "./deep-dives/sre.js";
import { renderRequirementsDeepDive } from "./deep-dives/requirements.js";
import { renderStorageDeepDive } from "./deep-dives/storage.js";
import { renderCloudNetDeepDive } from "./deep-dives/cloudnet.js";
import { renderAiDeepDive } from "./deep-dives/ai.js";
import { renderProvisioningDeepDive } from "./deep-dives/provisioning.js";
import { renderMlopsDeepDive } from "./deep-dives/mlops.js";
import { renderGovernanceDeepDive } from "./deep-dives/governance.js";
import { renderOperationsDeepDive } from "./deep-dives/operations.js";

const RENDERERS = {
  requirements: renderRequirementsDeepDive,
  storage: renderStorageDeepDive,
  cloudnet: renderCloudNetDeepDive,
  ai: renderAiDeepDive,
  finops: renderFinopsDeepDive,
  migration: renderMigrationDeepDive,
  resilience: renderResilienceDeepDive,
  compute: renderComputeDeepDive,
  networking: renderNetworkingDeepDive,
  provisioning: renderProvisioningDeepDive,
  mlops: renderMlopsDeepDive,
  governance: renderGovernanceDeepDive,
  security: renderSecurityDeepDive,
  delivery: renderDeliveryDeepDive,
  sre: renderSreDeepDive,
  operations: renderOperationsDeepDive
};

// Puts "what you'll learn" under the lab header and moves the lab's quiz up to just
// after it, so learners try the questions first (pretesting) and then read.
function addLearningScaffold(bodyEl, topic) {
  const header = bodyEl.querySelector("article > header");
  if (!header || !Array.isArray(topic.goals) || topic.goals.length === 0) return;

  const goalsEl = document.createElement("section");
  goalsEl.className = "bg-[var(--sidebar)] border border-[var(--card-border)] rounded-xl p-4 sm:p-5 space-y-2";
  goalsEl.setAttribute("aria-labelledby", `${topic.id}-goals-heading`);
  const goalsHeading = document.createElement("h2");
  goalsHeading.id = `${topic.id}-goals-heading`;
  goalsHeading.className = "text-base font-bold";
  goalsHeading.textContent = "After this lab you should be able to:";
  const goalsList = document.createElement("ol");
  goalsList.className = "list-decimal pl-5 space-y-1 text-sm text-[var(--foreground)]";
  for (const goal of topic.goals) {
    const li = document.createElement("li");
    li.textContent = goal;
    goalsList.appendChild(li);
  }
  goalsEl.append(goalsHeading, goalsList);
  header.after(goalsEl);

  const quizSection = bodyEl.querySelector('[id$="-quiz-container"]')?.closest("section");
  if (!quizSection) return;
  const quizHeading = quizSection.querySelector("h2");
  if (quizHeading) quizHeading.textContent = "Quick Check: try these first";
  const quizIntro = quizHeading?.nextElementSibling;
  if (quizIntro?.tagName === "P") {
    quizIntro.textContent = "Answer before reading. Guessing is fine: each answer is explained, and the sections below cover every question.";
  }
  quizSection.classList.remove("pt-8", "border-t");
  goalsEl.after(quizSection);
}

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
      addLearningScaffold(bodyEl, found);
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
