// Pure Zero-PII sanitization, progress note formatting, and ephemeral session helpers

export const INACTIVITY_LIMIT_MS = 15 * 60 * 1000; // 15 minutes
export const DEFAULT_PENDING_NOTE_LIMIT = 4;

// Strips accidental SSNs, phone numbers, emails, DOBs, and HMIS/Clarity/numeric IDs
export function sanitizeText(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/\b\d{3}[-.\s]\d{2}[-.\s]\d{4}\b/g, "[REDACTED-SSN]")
    .replace(
      /\b(?:hmis|client|clarity)\s*(?:(?:id|#)\s*:?|:)?\s*(?=[A-Za-z0-9-]*\d)[A-Za-z0-9-]{4,}\b/gi,
      "[REDACTED-ID]"
    )
    .replace(/\b\d{9}\b/g, "[REDACTED-ID]")
    .replace(
      /(?:\+?1[-.\s]?)?(?:\(\d{3}\)|\b\d{3})[-.\s]?\d{3}[-.\s]?\d{4}\b/g,
      "[REDACTED-PHONE]"
    )
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[REDACTED-EMAIL]")
    .replace(
      /\b(?:0?[1-9]|1[0-2])[\/\-](?:0?[1-9]|[12]\d|3[01])[\/\-](?:19|20)\d{2}\b/g,
      "[REDACTED-DOB]"
    );
}

export function formatCountdown(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export interface ProgressNoteInput {
  dateStr: string;
  trackLabel: string;
  totalItems: number;
  doneItems: string[];
  pendingItems: string[];
  barrierNote: string;
  includeAllPending: boolean;
  pendingLimit?: number;
}

export interface ProgressNoteResult {
  noteText: string;
  totalPending: number;
  shownPending: number;
  hiddenPending: number;
  isTruncated: boolean;
}

export function buildProgressNote({
  dateStr,
  trackLabel,
  totalItems,
  doneItems,
  pendingItems,
  barrierNote,
  includeAllPending,
  pendingLimit = DEFAULT_PENDING_NOTE_LIMIT
}: ProgressNoteInput): ProgressNoteResult {
  const completedCount = doneItems.length;
  const progressPct = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;
  const totalPending = pendingItems.length;

  const isTruncated = !includeAllPending && totalPending > pendingLimit;
  const visiblePending = isTruncated ? pendingItems.slice(0, pendingLimit) : pendingItems;
  const hiddenPending = isTruncated ? totalPending - visiblePending.length : 0;

  let nextActionBody: string;
  if (totalPending === 0) {
    nextActionBody = "- All core CoC housing plan steps complete; ready for lease-up.";
  } else {
    nextActionBody = visiblePending.join("\n");
    if (hiddenPending > 0) {
      nextActionBody += `\n... (${hiddenPending} more unchecked item${hiddenPending === 1 ? "" : "s"} hidden)`;
    }
  }

  const sanitizedBarrier = sanitizeText(barrierNote).trim();
  const noteText =
    `HOUSING PREP UPDATE (CA-500 CoC · ${dateStr}) | Program: ${trackLabel}\n` +
    `Progress: ${completedCount}/${totalItems} steps checked (${progressPct}%).\n` +
    `COMPLETED:\n${doneItems.length ? doneItems.join("\n") : "- None recorded yet"}\n` +
    `NEXT STEPS:\n${nextActionBody}` +
    (sanitizedBarrier ? `\nNEXT-STEP NOTE (NO PERSONAL DETAILS):\n- ${sanitizedBarrier}` : "");

  return {
    noteText,
    totalPending,
    shownPending: visiblePending.length,
    hiddenPending,
    isTruncated
  };
}

export async function clearBrowserStorageAndClipboard(): Promise<void> {
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText("");
    }
  } catch {
    // Clipboard clear may be blocked without focus/permission
  }
}
