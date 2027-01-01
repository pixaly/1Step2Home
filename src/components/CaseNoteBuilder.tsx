import React from "react";
import { AlertCircle, AlertTriangle, Check, Copy } from "lucide-react";

interface CaseNoteBuilderProps {
  barrierNote: string;
  onBarrierChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  piiWarning: boolean;
  includeAllPending: boolean;
  onToggleIncludeAllPending: (checked: boolean) => void;
  totalPending: number;
  shownPending: number;
  hiddenPending: number;
  isTruncated: boolean;
  generatedNote: string;
  copyStatus: "idle" | "copied" | "failed";
  onCopy: () => void;
}

export function CaseNoteBuilder({
  barrierNote,
  onBarrierChange,
  piiWarning,
  includeAllPending,
  onToggleIncludeAllPending,
  totalPending,
  shownPending,
  hiddenPending,
  isTruncated,
  generatedNote,
  copyStatus,
  onCopy
}: CaseNoteBuilderProps) {
  return (
    <section
      id="case-note-builder"
      aria-labelledby="case-note-heading"
      className="no-print scroll-mt-16 bg-white border border-slate-200 rounded-xl p-5 sm:p-7 shadow-xs space-y-5"
    >
      <div className="border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold text-blue-700">
          Optional Shareable Summary · Zero-PII Protected
        </p>
        <h2 id="case-note-heading" className="text-xl font-bold text-slate-900 mt-1">
          Create a Copy-Ready Update for Your Case Manager
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          Use this optional box to add a general reminder and copy your checklist progress into the
          county system (Clarity HMIS) during a meeting.
        </p>
      </div>

      <div>
        <label
          htmlFor="barrier-note-input"
          className="block font-semibold text-slate-900 text-sm mb-2"
        >
          Next-Step Reminder (No names, phones, emails, DOBs, or ID numbers)
        </label>
        <div
          role="note"
          className="mb-3 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed"
        >
          <AlertTriangle
            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <span>
            <strong>Privacy Reminder:</strong> Auto-redaction catches{" "}
            <strong>SSNs, phone numbers, emails, DOBs, and ID numbers</strong>—it does{" "}
            <strong>not</strong> catch names, shelter names, or personal details.
          </span>
        </div>
        <input
          id="barrier-note-input"
          type="text"
          value={barrierNote}
          onChange={onBarrierChange}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Example: Waiting on letter confirming long-term time unhoused; follow-up Tuesday."
          className="w-full min-h-[44px] text-sm bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        />
        {piiWarning && (
          <p
            role="alert"
            className="mt-2 flex items-center gap-1.5 text-xs text-rose-700 font-semibold"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Privacy Guard Triggered: A potential SSN, phone number, email, DOB, or ID number was
              automatically hidden to protect your privacy.
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200">
        <div>
          <h3 className="font-bold text-slate-900 text-base">
            Copy-Ready Case Note Template (HMIS Progress Note)
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Only enter names or personal records inside your authorized, secure agency database (24
            CFR § 578.103(b)).
          </p>
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 min-h-[42px] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {copyStatus === "copied" ? (
            <>
              <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : copyStatus === "failed" ? (
            <>
              <AlertCircle className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>Clipboard Blocked — Copy Below</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Note Text</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
        <label className="inline-flex items-center gap-2.5 cursor-pointer font-medium text-slate-800 select-none min-h-[28px]">
          <input
            type="checkbox"
            checked={includeAllPending}
            onChange={(e) => onToggleIncludeAllPending(e.target.checked)}
            className="h-4 w-4 rounded accent-blue-700 shrink-0"
          />
          <span>Include all remaining unchecked items ({totalPending})</span>
        </label>
        <span className="text-slate-600 tabular-nums font-medium">
          {totalPending === 0
            ? "0 unchecked items remaining (0 hidden)"
            : isTruncated
              ? `Showing ${shownPending} of ${totalPending} unchecked (${hiddenPending} hidden)`
              : `Showing all ${totalPending} unchecked (0 hidden)`}
        </span>
      </div>

      <textarea
        rows={includeAllPending ? Math.min(18, Math.max(7, totalPending + 6)) : 8}
        readOnly
        aria-label="Generated HMIS progress note template"
        value={generatedNote}
        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs sm:text-sm font-mono text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      />
    </section>
  );
}
