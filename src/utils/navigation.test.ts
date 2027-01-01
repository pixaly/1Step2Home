import test from "node:test";
import assert from "node:assert/strict";
import { COC_ROADMAP_DATA } from "../data/cocData";
import {
  filterRoadmapSteps,
  getAdjacentStepIds,
  getNextIncompleteStepId,
  getStepProgress,
  shouldAutoStartFromSearch
} from "./navigation";

test("getStepProgress counts checked items and completion state", () => {
  const step1 = COC_ROADMAP_DATA[0];
  assert.deepEqual(getStepProgress(step1, {}), {
    completed: 0,
    total: 3,
    pct: 0,
    isDone: false
  });

  assert.deepEqual(
    getStepProgress(step1, {
      [step1.items[0].id]: true,
      [step1.items[1].id]: true,
      [step1.items[2].id]: true
    }),
    {
      completed: 3,
      total: 3,
      pct: 100,
      isDone: true
    }
  );
});

test("getNextIncompleteStepId finds the first step with unchecked items", () => {
  const step1 = COC_ROADMAP_DATA[0];
  const step2 = COC_ROADMAP_DATA[1];

  const allStep1Done: Record<string, boolean> = {};
  for (const item of step1.items) {
    allStep1Done[item.id] = true;
  }

  assert.equal(getNextIncompleteStepId(COC_ROADMAP_DATA, {}), "step1");
  assert.equal(getNextIncompleteStepId(COC_ROADMAP_DATA, allStep1Done), step2.id);
});

test("getAdjacentStepIds navigates backward and forward cleanly", () => {
  assert.deepEqual(getAdjacentStepIds(COC_ROADMAP_DATA, "step1"), {
    prevId: null,
    nextId: "step2",
    currentIndex: 0,
    totalSteps: 5
  });

  assert.deepEqual(getAdjacentStepIds(COC_ROADMAP_DATA, "step3"), {
    prevId: "step2",
    nextId: "step4",
    currentIndex: 2,
    totalSteps: 5
  });

  assert.deepEqual(getAdjacentStepIds(COC_ROADMAP_DATA, "step5"), {
    prevId: "step4",
    nextId: null,
    currentIndex: 4,
    totalSteps: 5
  });
});

test("filterRoadmapSteps matches plain-language terms and returns empty when unmatched", () => {
  const guides = {
    step1: {
      plainTitle: "Basic Paperwork & Permission",
      itemGuides: {
        coc_s1_inc: {
          shortTitle: "Proof of income or No-Income Form",
          plainTip: "Having zero income is okay."
        }
      }
    }
  };

  const incomeMatches = filterRoadmapSteps(COC_ROADMAP_DATA, guides, "No-Income");
  assert.equal(incomeMatches.length, 1);
  assert.equal(incomeMatches[0].step.id, "step1");
  assert.equal(incomeMatches[0].matchingItems[0].id, "coc_s1_inc");

  const emptyMatches = filterRoadmapSteps(COC_ROADMAP_DATA, guides, "xyznonexistentterm");
  assert.equal(emptyMatches.length, 0);
});

test("shouldAutoStartFromSearch detects autostart=1 query param", () => {
  assert.equal(shouldAutoStartFromSearch("?autostart=1"), true);
  assert.equal(shouldAutoStartFromSearch("?foo=bar&autostart=1"), true);
  assert.equal(shouldAutoStartFromSearch("?autostart=0"), false);
  assert.equal(shouldAutoStartFromSearch(""), false);
});
