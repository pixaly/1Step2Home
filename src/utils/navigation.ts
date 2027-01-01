import { CocRoadmapItem, CocRoadmapStep } from "../data/cocData";

export interface StepProgressSummary {
  completed: number;
  total: number;
  pct: number;
  isDone: boolean;
}

export interface PlainGuideLike {
  plainTitle?: string;
  whatThisMeans?: string;
  itemGuides?: Record<string, { shortTitle: string; plainTip: string }>;
}

export interface FilteredRoadmapStep {
  step: CocRoadmapStep;
  matchingItems: CocRoadmapItem[];
}

export function getStepProgress(
  step: CocRoadmapStep,
  checked: Record<string, boolean>
): StepProgressSummary {
  const total = step.items.length;
  const completed = step.items.filter((item) => Boolean(checked[item.id])).length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return {
    completed,
    total,
    pct,
    isDone: total > 0 && completed === total
  };
}

export function getNextIncompleteStepId(
  steps: CocRoadmapStep[],
  checked: Record<string, boolean>
): string {
  const nextIncomplete = steps.find((step) => step.items.some((item) => !checked[item.id]));
  return nextIncomplete ? nextIncomplete.id : (steps[0]?.id ?? "step1");
}

export function getAdjacentStepIds(
  steps: CocRoadmapStep[],
  currentStepId: string
): {
  prevId: string | null;
  nextId: string | null;
  currentIndex: number;
  totalSteps: number;
} {
  const currentIndex = steps.findIndex((s) => s.id === currentStepId);
  if (currentIndex === -1) {
    return {
      prevId: null,
      nextId: steps[1]?.id ?? null,
      currentIndex: 0,
      totalSteps: steps.length
    };
  }
  return {
    prevId: currentIndex > 0 ? steps[currentIndex - 1].id : null,
    nextId: currentIndex < steps.length - 1 ? steps[currentIndex + 1].id : null,
    currentIndex,
    totalSteps: steps.length
  };
}

export function filterRoadmapSteps(
  steps: CocRoadmapStep[],
  guides: Record<string, PlainGuideLike>,
  rawQuery: string
): FilteredRoadmapStep[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return steps.map((step) => ({ step, matchingItems: step.items }));
  }

  const results: FilteredRoadmapStep[] = [];
  for (const step of steps) {
    const guide = guides[step.id];
    const stepMatches =
      step.title.toLowerCase().includes(q) ||
      step.step.toLowerCase().includes(q) ||
      step.priorityLabel.toLowerCase().includes(q) ||
      (guide?.plainTitle?.toLowerCase().includes(q) ?? false) ||
      (guide?.whatThisMeans?.toLowerCase().includes(q) ?? false);

    const matchingItems = step.items.filter((item) => {
      const itemGuide = guide?.itemGuides?.[item.id];
      return (
        item.text.toLowerCase().includes(q) ||
        (itemGuide?.shortTitle.toLowerCase().includes(q) ?? false) ||
        (itemGuide?.plainTip.toLowerCase().includes(q) ?? false)
      );
    });

    if (stepMatches && matchingItems.length === 0) {
      results.push({ step, matchingItems: step.items });
    } else if (matchingItems.length > 0) {
      results.push({ step, matchingItems });
    }
  }
  return results;
}

export function shouldAutoStartFromSearch(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  return params.get("autostart") === "1";
}
