import React, { useState, useEffect, useCallback } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  FileText,
  LogOut,
  Printer,
  RotateCcw,
  ShieldCheck
} from "lucide-react";
import logoImg from "./assets/images/logo_1step2home.jpg";
import {
  COC_ROADMAP_DATA,
  COC_TRACK_LABELS,
  COC_TRACK_OPTIONS,
  CocTrackKey
} from "./data/cocData";
import {
  buildProgressNote,
  clearBrowserStorageAndClipboard,
  formatCountdown,
  sanitizeText
} from "./utils/sanitize";
import { PrivacyGateModal } from "./components/PrivacyGateModal";
import { MythRealitySection } from "./components/MythRealitySection";
import { AdvocateNotesSection } from "./components/AdvocateNotesSection";
import { ClientPrepHandoutModal } from "./components/ClientPrepHandoutModal";

type TabId = "roadmap" | "myths" | "advocate";

const TABS: { id: TabId; label: string }[] = [
  { id: "roadmap", label: "1. Step-by-Step Housing Plan (CoC)" },
  { id: "myths", label: "2. Myth vs. Reality (2026–27)" },
  { id: "advocate", label: "3. Case Manager & Audit Notes" }
];

const STORAGE_KEYS = {
  ack: "1step2home_coc_ack_2027",
  checked: "1step2home_coc_checked_2027",
  track: "1step2home_coc_track_2027"
} as const;

export default function App() {
  const [acknowledged, setAcknowledged] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.ack) === "true";
    } catch {
      return false;
    }
  });
  const [activeTab, setActiveTab] = useState<TabId>("roadmap");
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEYS.checked);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [cocTrack, setCocTrack] = useState<CocTrackKey>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEYS.track);
      if (saved === "general" || saved === "psh" || saved === "rrh" || saved === "th") {
        return saved;
      }
      return "general";
    } catch {
      return "general";
    }
  });
  const [barrierNote, setBarrierNote] = useState<string>("");
  const [piiWarning, setPiiWarning] = useState<boolean>(false);
  const [includeAllPending, setIncludeAllPending] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [secondsLeft, setSecondsLeft] = useState<number>(900);
  const [showPrepHandout, setShowPrepHandout] = useState<boolean>(false);

  const resetCheckboxesOnly = useCallback(() => {
    setChecked({});
    try {
      sessionStorage.setItem(STORAGE_KEYS.checked, JSON.stringify({}));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const wipeSession = useCallback(() => {
    setChecked({});
    setCocTrack("general");
    setBarrierNote("");
    setPiiWarning(false);
    setIncludeAllPending(false);
    setCopyStatus("idle");
    setSecondsLeft(900);
    setShowPrepHandout(false);
    setAcknowledged(false);
    setActiveTab("roadmap");
    void clearBrowserStorageAndClipboard();
  }, []);

  // Persist to tab-only sessionStorage (wipes automatically when tab closes)
  useEffect(() => {
    if (!acknowledged) return;
    try {
      sessionStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(checked));
      sessionStorage.setItem(STORAGE_KEYS.track, cocTrack);
    } catch (e) {
      console.error("Session storage unavailable", e);
    }
  }, [acknowledged, checked, cocTrack]);

  // 15-Minute Shared Kiosk Inactivity Auto-Wipe
  useEffect(() => {
    if (!acknowledged) return;

    const resetTimer = () => setSecondsLeft(900);
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keydown", resetTimer);
    window.addEventListener("click", resetTimer);

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          wipeSession();
          return 900;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
      clearInterval(interval);
    };
  }, [acknowledged, wipeSession]);

  const handleAcknowledge = () => {
    try {
      sessionStorage.setItem(STORAGE_KEYS.ack, "true");
    } catch {
      // Ignore storage errors
    }
    setSecondsLeft(900);
    setAcknowledged(true);
  };

  const toggleItem = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBarrierChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const cleaned = sanitizeText(raw);
    setPiiWarning(cleaned !== raw);
    setBarrierNote(cleaned);
  };

  const allItems = COC_ROADMAP_DATA.flatMap((g) => g.items);
  const completedCount = allItems.filter((i) => checked[i.id]).length;
  const progressPct = Math.round((completedCount / allItems.length) * 100);

  const today = new Date().toLocaleDateString("en-CA");
  const doneList = allItems.filter((i) => checked[i.id]).map((i) => `[x] ${i.text}`);
  const pendingList = allItems.filter((i) => !checked[i.id]).map((i) => `[ ] ${i.text}`);

  const {
    noteText: generatedNote,
    totalPending,
    shownPending,
    hiddenPending,
    isTruncated
  } = buildProgressNote({
    dateStr: today,
    trackLabel: COC_TRACK_LABELS[cocTrack],
    totalItems: allItems.length,
    doneItems: doneList,
    pendingItems: pendingList,
    barrierNote,
    includeAllPending
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedNote);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("failed");
      setTimeout(() => setCopyStatus("idle"), 4000);
    }
  };

  if (!acknowledged) {
    return <PrivacyGateModal onAcknowledge={handleAcknowledge} />;
  }

  return (
    <>
    <div id="app-workspace-shell" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Top Privacy & Kiosk Auto-Wipe Banner */}
      <div className="no-print bg-amber-950 text-amber-50 px-4 py-2.5 text-xs sm:text-sm border-b border-amber-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span>
              <strong>Privacy Protection On</strong> — Do not type names, SSNs, DOBs, or ID numbers.
              Tab auto-clears in{" "}
              <strong className="font-mono tabular-nums">{formatCountdown(secondsLeft)}</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={wipeSession}
            className="inline-flex items-center gap-1.5 bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Quick Exit &amp; Wipe Screen</span>
          </button>
        </div>
      </div>

      {/* Header & Hero */}
      <header className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-7 sm:py-9">
          {/* Clean Top Bar Contract: Brand wordmark + utility actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#f5f6f7] border border-white/15 overflow-hidden shadow-sm shrink-0 flex items-center justify-center">
                <img
                  src={logoImg}
                  alt="1Step2Home logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-bold text-xl tracking-tight text-white whitespace-nowrap shrink-0">
                1Step2Home
              </span>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setShowPrepHandout(true)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-blue-600 hover:bg-blue-500 text-white font-semibold px-3.5 py-2 min-h-[40px] rounded-lg border border-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Client Check-In Prep Handout</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-slate-100 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Checklist</span>
              </button>
              <button
                type="button"
                onClick={resetCheckboxesOnly}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-rose-950/80 hover:bg-rose-900 text-rose-100 px-3.5 py-2 min-h-[40px] rounded-lg border border-rose-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Checkboxes Only</span>
              </button>
            </div>
          </div>

          <div className="pt-6">
            <p className="text-xs font-medium text-blue-300 tracking-wide">
              Independent Housing Prep Companion · Santa Clara County (CA-500 CoC) · 2026–2027
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight text-balance">
              Step-by-Step Housing Prep Guide (Audit-Prep)
            </h1>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Plain-language steps to get ready for Santa Clara County housing programs (HUD CoC /
              24 CFR Part 578), local priority matching (CES / Clarity HMIS / MyConnectSV), survivor
              protections (VAWA), and supportive, rapid re-housing, or transitional housing
              paperwork (PH-PSH, PH-RRH, TH).
            </p>

            {/* Progress Bar */}
            <div className="mt-6 bg-slate-800/80 border border-slate-700 rounded-xl p-4 sm:p-5 max-w-2xl">
              <div className="flex flex-wrap justify-between items-center gap-2 text-sm mb-2.5">
                <span className="font-semibold text-slate-100">
                  Your Housing Prep Progress (CoC Readiness)
                </span>
                <span className="font-bold text-blue-300 tabular-nums">
                  {progressPct}% Complete ({completedCount}/{allItems.length} Steps)
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Housing prep plan readiness progress"
                className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden"
              >
                <div
                  className="bg-blue-500 h-2.5 rounded-full transition-all duration-200"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav
        aria-label="Workspace Sections"
        className="no-print bg-white border-b border-slate-200 sticky top-0 z-20"
      >
        <div
          role="tablist"
          className="max-w-5xl mx-auto px-4 flex flex-wrap gap-1.5 py-2 text-xs sm:text-sm font-medium"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-2 min-h-[40px] rounded-lg text-left leading-snug transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-semibold border border-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6 flex-1 w-full">
        {/* TAB 1: 5-STEP CoC HOUSING PLAN */}
        {activeTab === "roadmap" && (
          <section
            id="panel-roadmap"
            role="tabpanel"
            aria-labelledby="tab-roadmap"
            className="space-y-6"
          >
            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  Santa Clara County Housing Prep &amp; Priority Guide (2026–2027 CA-500 CoC)
                </h2>
                <p className="text-sm text-slate-700 mt-1">
                  Check off steps as they are confirmed inside the official county system (Clarity
                  HMIS / MyConnectSV) for HUD-funded housing programs (24 CFR Part 578).
                </p>
              </div>
              <div className="shrink-0 w-full sm:w-auto">
                <label
                  htmlFor="coc-track-select"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Housing Program Type (CoC Track)
                </label>
                <select
                  id="coc-track-select"
                  value={cocTrack}
                  onChange={(e) => setCocTrack(e.target.value as CocTrackKey)}
                  className="w-full sm:w-auto min-h-[40px] text-sm bg-white border border-blue-300 rounded-lg pl-3 pr-8 py-1.5 text-slate-800 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {COC_TRACK_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-5">
              {COC_ROADMAP_DATA.map((group) => {
                const groupDone = group.items.filter((i) => checked[i.id]).length;
                return (
                  <div
                    key={group.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                      <div>
                        <p className="text-xs font-semibold text-blue-700">
                          {group.step} · {group.priorityLabel}
                        </p>
                        <h3 className="font-bold text-slate-900 text-lg mt-0.5">{group.title}</h3>
                      </div>
                      <span className="text-xs font-medium text-slate-500 tabular-nums">
                        {groupDone}/{group.items.length} verified
                      </span>
                    </div>
                    <div className="space-y-2 mt-3.5">
                      {group.items.map((item) => {
                        const isChecked = !!checked[item.id];
                        return (
                          <label
                            key={item.id}
                            className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors min-h-[44px] ${
                              isChecked
                                ? "border-slate-200 bg-slate-50/80"
                                : "border-slate-100 hover:bg-slate-50"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleItem(item.id)}
                              className="mt-0.5 h-4 w-4 rounded accent-blue-600 shrink-0"
                            />
                            <span
                              className={`text-sm leading-relaxed ${
                                isChecked ? "line-through text-slate-400" : "text-slate-800"
                              }`}
                            >
                              {item.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* PII-Filtered Action Note & HMIS Copy Box */}
            <div className="no-print bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-5">
              <div>
                <label
                  htmlFor="barrier-note-input"
                  className="block font-bold text-slate-900 text-sm mb-2"
                >
                  Next-Step Note (No names, phones, emails, DOBs, or personal details)
                </label>
                <div
                  role="note"
                  className="mb-2.5 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed"
                >
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Privacy Reminder:</strong> Auto-redaction only catches{" "}
                    <strong>SSNs, phone numbers, emails, DOBs, and ID numbers</strong>—it does{" "}
                    <strong>not</strong> catch names, shelter names, or other personal details.
                  </span>
                </div>
                <input
                  id="barrier-note-input"
                  type="text"
                  value={barrierNote}
                  onChange={handleBarrierChange}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder="Example: Waiting on letter confirming long-term or repeated time unhoused (separate from medical/disability form); follow-up Tuesday."
                  className="w-full min-h-[42px] text-sm border border-slate-300 rounded-lg px-3.5 py-2 text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                />
                {piiWarning && (
                  <p
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-rose-700 font-semibold"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Privacy Guard Triggered: A potential SSN, phone number, email, DOB, or ID
                      number was automatically hidden to protect your privacy.
                    </span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Copy-Ready Case Note Template (HMIS Progress Note)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Copy and paste into the county system (Clarity HMIS). Only enter names or
                    personal records inside your authorized, secure agency database (24 CFR §
                    578.103(b)).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copyStatus === "copied" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : copyStatus === "failed" ? (
                    <>
                      <AlertCircle className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      <span>Clipboard Blocked — Select &amp; Copy Below</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Note Text</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                <label className="inline-flex items-center gap-2.5 cursor-pointer font-medium text-slate-800 select-none">
                  <input
                    type="checkbox"
                    checked={includeAllPending}
                    onChange={(e) => setIncludeAllPending(e.target.checked)}
                    className="h-4 w-4 rounded accent-blue-600 shrink-0"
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
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs sm:text-sm font-mono text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
            </div>
          </section>
        )}

        {/* TAB 2: MYTH VS REALITY */}
        {activeTab === "myths" && (
          <div id="panel-myths" role="tabpanel" aria-labelledby="tab-myths">
            <MythRealitySection />
          </div>
        )}

        {/* TAB 3: ADVOCATE & AUDIT NOTES */}
        {activeTab === "advocate" && (
          <div id="panel-advocate" role="tabpanel" aria-labelledby="tab-advocate">
            <AdvocateNotesSection />
          </div>
        )}
      </main>

      {/* Creator IP, Non-Affiliation & Legal Disclaimer Footer */}
      <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-8 text-xs space-y-2.5 leading-relaxed">
          <p className="text-slate-100 font-semibold">
            © 2026–2027 1Step2Home — Independent Personal Creation &amp; Educational Readiness
            Companion
          </p>
          <p>
            <strong className="text-slate-200">Non-Affiliation &amp; No Endorsement:</strong>{" "}
            1Step2Home is an independently developed workflow and educational tool. It is not
            affiliated with, sponsored by, endorsed by, or an official system of the County of Santa
            Clara Office of Supportive Housing (OSH), the San José/Santa Clara City &amp; County
            Continuum of Care (CA-500), Bitfocus Clarity HMIS, HUD, or any specific nonprofit
            service provider. All agency names referenced are used strictly for descriptive,
            educational navigation context.
          </p>
          <p>
            <strong className="text-slate-200">No Legal, Financial, or Medical Advice:</strong>{" "}
            Information provided here is for general educational CoC workflow guidance only and does
            not constitute legal advice, create an attorney-client or case-management relationship,
            or guarantee housing placement. Always verify current 24 CFR Part 578 rules, active
            federal NOFO notices, CA-500 CoC Written Standards, and official forms directly through
            authorized agencies or qualified legal counsel.
          </p>
          <p>
            <strong className="text-slate-200">
              Privacy Protection On (Zero-PII, 24 CFR § 578.103(b) &amp; VAWA Confidentiality):
            </strong>{" "}
            No personal data is collected, transmitted, or stored on external servers. Session data
            clears automatically when this tab closes or after 15 minutes of inactivity.
          </p>
        </div>
      </footer>
    </div>

    <ClientPrepHandoutModal
      isOpen={showPrepHandout}
      onClose={() => setShowPrepHandout(false)}
    />
    </>
  );
}
