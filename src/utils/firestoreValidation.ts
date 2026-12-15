import { detectSensitivePii } from './navigatorLogic';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;
export const MAX_ID_LENGTH = 128;

export const MAX_COMPLETED_STEPS = 10;
export const MAX_PREP_ITEMS = 30;
export const MAX_ORDER_ITEMS = 30;
export const MAX_HANDOFF_CHECKS = 30;
export const MAX_HOMEFIRST_CHECKS = 30;
export const MAX_CHECK_ID_LENGTH = 64;

export const NOTE_TITLE_MIN = 1;
export const NOTE_TITLE_MAX = 120;
export const NOTE_BODY_MIN = 1;
export const NOTE_BODY_MAX = 1000;

export const NOTE_CATEGORIES = ['renewal', 'rentcafe', 'handoff', 'general'] as const;
export type WorkflowNoteCategory = (typeof NOTE_CATEGORIES)[number];

export const NOTE_STATUSES = ['active', 'archived'] as const;
export type WorkflowNoteStatus = (typeof NOTE_STATUSES)[number];

export interface UserProgressData {
  completedSteps: number[];
  checkedPrepItems: number[];
  checkedOrderItems: number[];
  handoffChecks: string[];
  homefirstChecks: string[];
}

export interface WorkflowNoteRecord {
  id: string;
  userId: string;
  title: string;
  body: string;
  category: WorkflowNoteCategory;
  status: WorkflowNoteStatus;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface WorkflowNoteDraft {
  title: string;
  body: string;
  category: WorkflowNoteCategory;
}

export function isValidFirestoreId(id: string): boolean {
  return (
    typeof id === 'string' &&
    id.length >= 1 &&
    id.length <= MAX_ID_LENGTH &&
    VALID_ID_REGEX.test(id)
  );
}

function sanitizeIntArray(values: unknown, maxLen: number): number[] {
  if (!Array.isArray(values)) return [];
  const seen = new Set<number>();
  const result: number[] = [];
  for (const val of values) {
    if (typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= 1000) {
      if (!seen.has(val)) {
        seen.add(val);
        result.push(val);
        if (result.length >= maxLen) break;
      }
    }
  }
  return result.sort((a, b) => a - b);
}

function sanitizeStringIdArray(values: unknown, maxLen: number): string[] {
  if (!Array.isArray(values)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const val of values) {
    if (typeof val === 'string') {
      const trimmed = val.trim().slice(0, MAX_CHECK_ID_LENGTH);
      if (trimmed.length >= 1 && !seen.has(trimmed)) {
        seen.add(trimmed);
        result.push(trimmed);
        if (result.length >= maxLen) break;
      }
    }
  }
  return result.sort();
}

export function sanitizeUserProgress(input: Partial<UserProgressData>): UserProgressData {
  return {
    completedSteps: sanitizeIntArray(input.completedSteps, MAX_COMPLETED_STEPS),
    checkedPrepItems: sanitizeIntArray(input.checkedPrepItems, MAX_PREP_ITEMS),
    checkedOrderItems: sanitizeIntArray(input.checkedOrderItems, MAX_ORDER_ITEMS),
    handoffChecks: sanitizeStringIdArray(input.handoffChecks, MAX_HANDOFF_CHECKS),
    homefirstChecks: sanitizeStringIdArray(input.homefirstChecks, MAX_HOMEFIRST_CHECKS),
  };
}

export function serializeProgressFingerprint(progress: UserProgressData): string {
  const clean = sanitizeUserProgress(progress);
  return JSON.stringify(clean);
}

export function mergeUserProgress(
  local: UserProgressData,
  remote: UserProgressData
): UserProgressData {
  return sanitizeUserProgress({
    completedSteps: [...local.completedSteps, ...remote.completedSteps],
    checkedPrepItems: [...local.checkedPrepItems, ...remote.checkedPrepItems],
    checkedOrderItems: [...local.checkedOrderItems, ...remote.checkedOrderItems],
    handoffChecks: [...local.handoffChecks, ...remote.handoffChecks],
    homefirstChecks: [...local.homefirstChecks, ...remote.homefirstChecks],
  });
}

export function validateWorkflowNoteDraft(
  draft: WorkflowNoteDraft
): { ok: true; value: WorkflowNoteDraft } | { ok: false; error: string } {
  const title = draft.title.trim();
  const body = draft.body.trim();

  if (title.length < NOTE_TITLE_MIN) {
    return { ok: false, error: 'Please enter a short note title.' };
  }
  if (title.length > NOTE_TITLE_MAX) {
    return { ok: false, error: `Title must be ${NOTE_TITLE_MAX} characters or fewer.` };
  }
  if (body.length < NOTE_BODY_MIN) {
    return { ok: false, error: 'Please enter note details before saving.' };
  }
  if (body.length > NOTE_BODY_MAX) {
    return { ok: false, error: `Note details must be ${NOTE_BODY_MAX} characters or fewer.` };
  }
  if (!NOTE_CATEGORIES.includes(draft.category)) {
    return { ok: false, error: 'Please select a valid note category.' };
  }

  const piiTitle = detectSensitivePii(title);
  const piiBody = detectSensitivePii(body);
  if (piiTitle.hasPii || piiBody.hasPii) {
    return {
      ok: false,
      error:
        'Zero-PII protection: remove any SSN, date of birth, or password before saving a note. Enter personal identifiers only on portal.scchousingauthority.org.',
    };
  }

  return {
    ok: true,
    value: {
      title,
      body,
      category: draft.category,
    },
  };
}

export function createSafeNoteId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `note_${rand}`.slice(0, MAX_ID_LENGTH);
}
