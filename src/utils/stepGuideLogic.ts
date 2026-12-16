export interface StepGuideResponse {
  stepNumber: number;
  totalEstimatedSteps: number;
  instruction: string;
  actionButtonLabel: string;
  isCompleted: boolean;
}

export interface StepGuideTurn {
  role: 'user' | 'model';
  text: string;
}

export function sanitizeStepHistory(history: unknown): StepGuideTurn[] {
  if (!Array.isArray(history)) return [];
  return history
    .filter(
      (turn): turn is StepGuideTurn =>
        Boolean(turn) &&
        (turn.role === 'user' || turn.role === 'model') &&
        typeof turn.text === 'string' &&
        turn.text.trim().length > 0
    )
    .slice(-20)
    .map((turn) => ({
      role: turn.role,
      text: turn.text.trim(),
    }));
}

export function parseStepGuideResponse(rawText: string): StepGuideResponse {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Empty response received from the step-by-step guide.');
  }

  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(unfenced) as Record<string, unknown>;
  } catch {
    throw new Error('Unable to parse structured step response.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Step response must be a JSON object.');
  }

  const rawInstruction =
    typeof parsed.instruction === 'string' ? parsed.instruction.trim() : '';
  if (!rawInstruction) {
    throw new Error('Step response is missing an instruction.');
  }

  const rawStep = Number(parsed.stepNumber);
  const stepNumber =
    Number.isFinite(rawStep) && rawStep >= 1 ? Math.round(rawStep) : 1;

  const rawTotal = Number(parsed.totalEstimatedSteps);
  const totalEstimatedSteps =
    Number.isFinite(rawTotal) && rawTotal >= stepNumber
      ? Math.round(rawTotal)
      : stepNumber;

  const isCompleted = Boolean(parsed.isCompleted);

  const rawLabel =
    typeof parsed.actionButtonLabel === 'string'
      ? parsed.actionButtonLabel.trim()
      : '';
  const actionButtonLabel =
    rawLabel || (isCompleted ? 'Finish' : 'Done, Next Step');

  return {
    stepNumber,
    totalEstimatedSteps,
    instruction: rawInstruction,
    actionButtonLabel,
    isCompleted,
  };
}

export function buildNextStepPrompt(step: StepGuideResponse): string {
  return `Done with Step ${step.stepNumber}. Please give me the next step.`;
}

export function computeStepProgressPercent(
  stepNumber: number,
  totalEstimatedSteps: number,
  isCompleted: boolean
): number {
  if (isCompleted) return 100;
  const safeTotal = Math.max(1, totalEstimatedSteps);
  const safeStep = Math.min(Math.max(1, stepNumber), safeTotal);
  return Math.round((safeStep / safeTotal) * 100);
}
