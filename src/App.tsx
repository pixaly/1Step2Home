import React, { useState, useEffect, useCallback } from "react";
import { Check, Copy, LogOut, Printer, RotateCcw, ShieldCheck, AlertCircle } from "lucide-react";
import logoImg from "./assets/images/logo_1step2home.jpg";
import {
  ROADMAP_DATA,
  SITE_LABELS,
  SITE_OPTIONS,
  SiteContextKey
} from "./data/housingData";
import { formatCountdown, sanitizeText } from "./utils/sanitize";
import { PrivacyGateModal } from "./components/PrivacyGateModal";
import { RentCafeSimulator } from "./components/RentCafeSimulator";
import { MythRealitySection } from "./components/MythRealitySection";
import { AdvocateNotesSection } from "./components/AdvocateNotesSection";

type TabId = "roadmap" | "simulator" | "myths" | "advocate";

const TABS: { id: TabId; label: string }[] = [
  { id: "roadmap", label: "1. 5-Step Housing Plan" },
  { id: "simulator", label: "2. SCCHA RentCafé Simulator" },
  { id: "myths", label: "3. Myth vs. Reality (2026–27)" },
  { id: "advocate", label: "4. Advocate & Audit Notes" }
];

export default function App() {
  const [acknowledged, setAcknowledged] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem("1step2home_ack_2027") === "true";
    } catch {
      return false;
    }
  });
  const [activeTab, setActiveTab] = useState<TabId>("roadmap");
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = sessionStorage.getItem("1step2home_checked_2027");
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [siteContext, setSiteContext] = useState<SiteContextKey>(() => {
    try {
      const saved = sessionStorage.getItem("1step2home_site_2027");
      if (saved === "general" || saved === "arena" || saved === "eih" || saved === "motel") {
        return saved;
      }
      return "general";
    } catch {
      return "general";
    }
  });
  const [barrierNote, setBarrierNote] = useState<string>("");
  const [piiWarning, setPiiWarning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(900);

  // Simulator state
  const [simVouchers, setSimVouchers] = useState<string[]>([]);
  const [simContact, setSimContact] = useState<string>("none");
  const [simRenewal, setSimRenewal] = useState<string>("unknown");
  const [simDocs, setSimDocs] = useState<string>("missing");

  const wipeSession = useCallback((silent = false) => {
    setChecked({});
    setSiteContext("general");
    setBarrierNote("");
    setPiiWarning(false);
    setSimVouchers([]);
    setSimContact("none");
    setSimRenewal("unknown");
    setSimDocs("missing");
    setSecondsLeft(900);
    try {
      sessionStorage.clear();
      localStorage.clear();
      if (silent) {
        sessionStorage.setItem("1step2home_ack_2027", "true");
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    if (!silent) {
      setAcknowledged(false);
      setActiveTab("roadmap");
    }
  }, []);

  // Persist to tab-only sessionStorage (wipes automatically when tab closes)
  useEffect(() => {
    if (!acknowledged) return;
    try {
      sessionStorage.setItem("1step2home_checked_2027", JSON.stringify(checked));
      sessionStorage.setItem("1step2home_site_2027", siteContext);
    } catch (e) {
      console.error("Session storage unavailable", e);
    }
  }, [acknowledged, checked, siteContext]);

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
          wipeSession(false);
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
      sessionStorage.setItem("1step2home_ack_2027", "true");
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

  const toggleSimVoucher = (val: string) => {
    setSimVouchers((prev) =>
      prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]
    );
  };

  const resetSimulator = () => {
    setSimVouchers([]);
    setSimContact("none");
    setSimRenewal("unknown");
    setSimDocs("missing");
  };

  const allItems = ROADMAP_DATA.flatMap((g) => g.items);
  const completedCount = allItems.filter((i) => checked[i.id]).length;
  const progressPct = Math.round((completedCount / allItems.length) * 100);

  const today = new Date().toISOString().split("T")[0];
  const doneList = allItems.filter((i) => checked[i.id]).map((i) => `[x] ${i.text}`);
  const pendingList = allItems.filter((i) => !checked[i.id]).map((i) => `[ ] ${i.text}`);

  const generatedNote =
    `HOUSING NAVIGATION PLAN UPDATE (${today}) | Setting: ${SITE_LABELS[siteContext]}\n` +
    `Readiness Score: ${completedCount}/${allItems.length} milestones verified (${progressPct}%).\n` +
    `COMPLETED:\n${doneList.length ? doneList.join("\n") : "- None recorded yet"}\n` +
    `NEXT ACTION ITEMS:\n${
      pendingList.length
        ? pendingList.slice(0, 4).join("\n")
        : "- All core housing plan steps complete; ready for lease-up."
    }` +
    (barrierNote.trim() ? `\nNON-PII ACTION NOTES:\n- ${barrierNote.trim()}` : "");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedNote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!acknowledged) {
    return <PrivacyGateModal onAcknowledge={handleAcknowledge} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Top Privacy & Kiosk Auto-Wipe Banner */}
      <div className="no-print bg-amber-950 text-amber-50 px-4 py-2.5 text-xs sm:text-sm border-b border-amber-800">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
            <span>
              <strong>Zero-PII Mode Active:</strong> Do not enter names, SSNs, or HMIS IDs. Tab
              auto-wipes in{" "}
              <strong className="font-mono tabular-nums">{formatCountdown(secondsLeft)}</strong>.
            </span>
          </div>
          <button
            type="button"
            onClick={() => wipeSession(false)}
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

            <div className="no-print flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-slate-100 px-3.5 py-2 rounded-lg border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Checklist</span>
              </button>
              <button
                type="button"
                onClick={() => wipeSession(true)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm bg-rose-950/80 hover:bg-rose-900 text-rose-100 px-3.5 py-2 rounded-lg border border-rose-800/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Checkboxes</span>
              </button>
            </div>
          </div>

          <div className="pt-6">
            <p className="text-xs font-medium text-blue-300 tracking-wide">
              Independent Readiness Companion · San José &amp; Santa Clara County · 2026–2027
            </p>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-white max-w-3xl leading-tight text-balance">
              Audit-Ready Housing Navigation for San José &amp; Santa Clara County
            </h1>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              Step-by-step packet verification, Coordinated Entry alignment, SCCHA RentCafé
              multi-voucher preparation, and warm handoff documentation built for 2026–2027
              workflows.
            </p>

            {/* Progress Bar */}
            <div className="mt-6 bg-slate-800/80 border border-slate-700 rounded-xl p-4 sm:p-5 max-w-2xl">
              <div className="flex flex-wrap justify-between items-center gap-2 text-sm mb-2.5">
                <span className="font-semibold text-slate-100">
                  Documented Housing Plan Readiness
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
                aria-label="Housing plan readiness progress"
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
          className="max-w-5xl mx-auto px-4 flex overflow-x-auto gap-1.5 py-2 text-sm font-medium"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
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
        {/* TAB 1: 5-STEP HOUSING PLAN */}
        {activeTab === "roadmap" && (
          <section className="space-y-6">
            <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  2026–2027 San José Compliance &amp; Throughput Alignment
                </h2>
                <p className="text-sm text-slate-700 mt-1">
                  Check off milestones as they are verified inside official Clarity HMIS /
                  MyConnectSV systems.
                </p>
              </div>
              <div className="shrink-0 w-full sm:w-auto">
                <label
                  htmlFor="site-context-select"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Active Site Context
                </label>
                <select
                  id="site-context-select"
                  value={siteContext}
                  onChange={(e) => setSiteContext(e.target.value as SiteContextKey)}
                  className="w-full sm:w-auto min-h-[40px] text-sm bg-white border border-blue-300 rounded-lg px-3 py-1.5 text-slate-800 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {SITE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-5">
              {ROADMAP_DATA.map((group) => {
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
                  className="block font-bold text-slate-900 text-sm mb-1.5"
                >
                  Optional Non-PII Next-Step Barrier Note (Auto-Redacts SSNs, Phones &amp; Emails)
                </label>
                <input
                  id="barrier-note-input"
                  type="text"
                  value={barrierNote}
                  onChange={handleBarrierChange}
                  placeholder="Example: Awaiting DMV voucher for ID replacement; scheduled follow-up next Tuesday."
                  className="w-full min-h-[42px] text-sm border border-slate-300 rounded-lg px-3.5 py-2 text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                />
                {piiWarning && (
                  <p
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-rose-700 font-semibold"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Privacy Guard Triggered: Potential phone number, email, SSN, or ID number was
                      automatically redacted to protect client confidentiality.
                    </span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Copy-Ready HMIS Progress Note Template
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Paste into Clarity HMIS and add client identifiers only inside your authorized
                    agency database.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Note Text</span>
                    </>
                  )}
                </button>
              </div>
              <textarea
                rows={7}
                readOnly
                aria-label="Generated HMIS progress note template"
                value={generatedNote}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs sm:text-sm font-mono text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              />
            </div>
          </section>
        )}

        {/* TAB 2: SCCHA RENTCAFE SIMULATOR */}
        {activeTab === "simulator" && (
          <RentCafeSimulator
            simVouchers={simVouchers}
            onToggleVoucher={toggleSimVoucher}
            simContact={simContact}
            onChangeContact={setSimContact}
            simRenewal={simRenewal}
            onChangeRenewal={setSimRenewal}
            simDocs={simDocs}
            onChangeDocs={setSimDocs}
            onResetSimulator={resetSimulator}
          />
        )}

        {/* TAB 3: MYTH VS REALITY */}
        {activeTab === "myths" && <MythRealitySection />}

        {/* TAB 4: ADVOCATE & AUDIT NOTES */}
        {activeTab === "advocate" && <AdvocateNotesSection />}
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
            affiliated with, sponsored by, endorsed by, or an official system of the Santa Clara
            County Housing Authority (SCCHA), the City of San José, the County of Santa Clara Office
            of Supportive Housing, Bitfocus Clarity HMIS, HUD, or any specific nonprofit service
            provider. All agency names referenced are used strictly for descriptive, educational
            navigation context.
          </p>
          <p>
            <strong className="text-slate-200">No Legal, Financial, or Medical Advice:</strong>{" "}
            Information provided here is for general workflow guidance only and does not constitute
            legal advice or guarantee voucher or housing placement. Always confirm live waitlist
            openings, eligibility criteria, and official forms directly through authorized government
            portals.
          </p>
          <p>
            <strong className="text-slate-200">Zero-PII &amp; Ephemeral Session Protection:</strong>{" "}
            No personal data is collected, transmitted, or stored on external servers. Session data
            clears automatically when this tab closes or after 15 minutes of inactivity.
          </p>
        </div>
      </footer>
    </div>
  );
}
