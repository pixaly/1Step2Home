import React, { useState, useEffect, useCallback } from "react";
import {
  ArrowRight,
  LogOut,
  Menu,
  RotateCcw,
  ShieldCheck,
  X
} from "lucide-react";
import logoImg from "./assets/images/logo_1step2home.jpg";
import heroPathwayImg from "./assets/images/hero_housing_pathway_1798766347146.jpg";
import {
  COC_ROADMAP_DATA,
  COC_TRACK_LABELS,
  CocTrackKey
} from "./data/cocData";
import { QUICK_START_PATHS, STEP_PLAIN_GUIDES } from "./data/clientStepGuides";
import {
  buildProgressNote,
  clearBrowserStorageAndClipboard,
  formatCountdown,
  sanitizeText
} from "./utils/sanitize";
import {
  getNextIncompleteStepId,
  shouldAutoStartFromSearch
} from "./utils/navigation";
import { PrivacyGateModal } from "./components/PrivacyGateModal";
import { MythRealitySection } from "./components/MythRealitySection";
import { AdvocateNotesSection } from "./components/AdvocateNotesSection";
import { ClientPrepHandoutModal } from "./components/ClientPrepHandoutModal";
import { HousingNavigator, StepViewMode } from "./components/HousingNavigator";
import { CaseNoteBuilder } from "./components/CaseNoteBuilder";

type TabId = "roadmap" | "myths" | "advocate";

const STORAGE_KEYS = {
  ack: "1step2home_coc_ack_2027",
  checked: "1step2home_coc_checked_2027",
  track: "1step2home_coc_track_2027"
} as const;

export default function App() {
  const [acknowledged, setAcknowledged] = useState<boolean>(() => {
    try {
      if (typeof window !== "undefined" && shouldAutoStartFromSearch(window.location.search)) {
        return true;
      }
      return sessionStorage.getItem(STORAGE_KEYS.ack) === "true";
    } catch {
      return false;
    }
  });
  const [activeTab, setActiveTab] = useState<TabId>("roadmap");
  const [activeStepId, setActiveStepId] = useState<string>("step1");
  const [viewMode, setViewMode] = useState<StepViewMode>("guided");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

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
    setActiveStepId("step1");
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
    setActiveStepId("step1");
    setViewMode("guided");
    setMobileMenuOpen(false);
    void clearBrowserStorageAndClipboard();
  }, []);

  useEffect(() => {
    if (!acknowledged) return;
    try {
      sessionStorage.setItem(STORAGE_KEYS.checked, JSON.stringify(checked));
      sessionStorage.setItem(STORAGE_KEYS.track, cocTrack);
    } catch (e) {
      console.error("Session storage unavailable", e);
    }
  }, [acknowledged, checked, cocTrack]);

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
  const nextIncompleteId = getNextIncompleteStepId(COC_ROADMAP_DATA, checked);
  const nextIncompleteGuide = STEP_PLAIN_GUIDES[nextIncompleteId];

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

  const navigateToStep = (stepId: string) => {
    setActiveTab("roadmap");
    setViewMode("guided");
    setActiveStepId(stepId);
    setMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById("navigator-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  const switchSection = (tab: TabId) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  if (!acknowledged) {
    return <PrivacyGateModal onAcknowledge={handleAcknowledge} />;
  }

  return (
    <>
      <div id="app-workspace-shell" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        {/* Slim Sticky Privacy & Quick-Exit Safety Bar (< 7% of mobile height) */}
        <div className="no-print sticky top-0 z-30 bg-slate-900 text-slate-100 border-b border-slate-800 px-4 py-2 text-xs">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="sm:hidden whitespace-nowrap">
                <strong>Private</strong> ·{" "}
                <strong className="font-mono tabular-nums text-white">
                  {formatCountdown(secondsLeft)}
                </strong>
              </span>
              <span className="hidden sm:inline truncate">
                <strong>Private Mode</strong> · No personal info stored · Auto-clears in{" "}
                <strong className="font-mono tabular-nums text-white">
                  {formatCountdown(secondsLeft)}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={wipeSession}
              className="inline-flex items-center gap-1.5 bg-rose-700 hover:bg-rose-600 text-white text-xs font-semibold px-3 py-1.5 min-h-[32px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quick Exit &amp; Wipe</span>
            </button>
          </div>
        </div>

        {/* Clean 3-Zone Top Bar Contract */}
        <header className="no-print bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                switchSection("roadmap");
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
            >
              <img
                src={logoImg}
                alt=""
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-lg border border-slate-200 object-cover shrink-0"
              />
              <span className="font-extrabold text-lg tracking-tight text-slate-900 whitespace-nowrap shrink-0">
                1Step2Home
              </span>
            </a>

            {/* Zone 2: 4 Clean Single-Line Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              <button
                type="button"
                onClick={() => switchSection("roadmap")}
                aria-current={activeTab === "roadmap" ? "page" : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  activeTab === "roadmap"
                    ? "border-blue-700 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                Housing Steps
              </button>
              <button
                type="button"
                onClick={() => switchSection("myths")}
                aria-current={activeTab === "myths" ? "page" : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  activeTab === "myths"
                    ? "border-blue-700 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                Myths &amp; Facts
              </button>
              <button
                type="button"
                onClick={() => switchSection("advocate")}
                aria-current={activeTab === "advocate" ? "page" : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  activeTab === "advocate"
                    ? "border-blue-700 text-slate-900 font-semibold"
                    : "border-transparent hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                Case Manager
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="py-1.5 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Print Checklist
              </button>
            </nav>

            {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowPrepHandout(true)}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Check-In Handout
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5"
            >
              <button
                type="button"
                onClick={() => switchSection("roadmap")}
                className={`w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold ${
                  activeTab === "roadmap"
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                Housing Steps
              </button>
              <button
                type="button"
                onClick={() => switchSection("myths")}
                className={`w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold ${
                  activeTab === "myths"
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                Myths &amp; Facts
              </button>
              <button
                type="button"
                onClick={() => switchSection("advocate")}
                className={`w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold ${
                  activeTab === "advocate"
                    ? "bg-blue-50 text-blue-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                Case Manager
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowPrepHandout(true);
                }}
                className="w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold"
              >
                Open Check-In Handout
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.print();
                }}
                className="w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-lg text-slate-700 hover:bg-slate-50 text-sm font-medium"
              >
                Print Checklist
              </button>
            </nav>
          )}
        </header>

        {/* Main Workspace */}
        <main className="max-w-6xl mx-auto px-4 py-8 space-y-8 flex-1 w-full">
          {/* Hero Split + 4-Column Quick Path Strip (shown on Housing Steps tab) */}
          {activeTab === "roadmap" && (
            <section aria-labelledby="hero-heading" className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs grid lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-blue-700 tracking-wide">
                      Santa Clara County Housing Companion · CA-500 CoC · 2026–2027
                    </p>
                    <h1
                      id="hero-heading"
                      className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight text-balance max-w-2xl"
                    >
                      Your Step-by-Step Path to Housing Readiness
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                      Follow five calm, plain-language steps to prepare paperwork, get ready for
                      your priority check-in, and move into safe housing without sharing personal
                      information online.
                    </p>
                  </div>

                  {/* Single Dominant Primary CTA + Secondary Link */}
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigateToStep(nextIncompleteId)}
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>
                        {completedCount === 0
                          ? "Start Step 1: Paperwork"
                          : `Continue Step ${nextIncompleteGuide?.stepNumber ?? 1}: ${
                              nextIncompleteGuide?.shortNavLabel.replace(/^\d+\.\s*/, "") ?? "Next"
                            }`}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={resetCheckboxesOnly}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset Checkboxes</span>
                    </button>
                  </div>

                  {/* Live Readiness Meter */}
                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-700">Your Prep Progress</span>
                      <span className="font-bold text-blue-700 tabular-nums">
                        {progressPct}% ({completedCount} of {allItems.length} steps checked)
                      </span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={progressPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Housing prep readiness progress"
                      className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden"
                    >
                      <div
                        className="bg-blue-700 h-2.5 rounded-full transition-all duration-200"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 min-h-[220px]">
                  <img
                    src={heroPathwayImg}
                    alt="Sunlit California neighborhood pathway leading toward welcoming apartment homes"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
                  />
                </div>
              </div>

              {/* Full-Width 4-Column Quick Start Path Strip */}
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-slate-700">
                  Where are you right now? Pick a starting point:
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {QUICK_START_PATHS.map((path, index) => (
                    <button
                      key={path.id}
                      type="button"
                      onClick={() => {
                        if (path.targetType === "handout") {
                          setShowPrepHandout(true);
                        } else if (path.targetType === "myths") {
                          switchSection("myths");
                        } else if (path.targetStepId) {
                          navigateToStep(path.targetStepId);
                        }
                      }}
                      className="group text-left bg-white border border-slate-200 hover:border-blue-600 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-blue-700">
                          0{index + 1}. {path.audienceCue}
                        </p>
                        <h3 className="text-base font-bold text-slate-900 leading-snug">
                          {path.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {path.description}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 group-hover:translate-x-0.5 transition-transform">
                        <span>{path.actionLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tab 1: Guided 5-Step Navigator + Case Note Builder */}
          {activeTab === "roadmap" && (
            <div className="space-y-8">
              <HousingNavigator
                checked={checked}
                onToggleItem={toggleItem}
                cocTrack={cocTrack}
                onChangeTrack={setCocTrack}
                activeStepId={activeStepId}
                onSelectStep={setActiveStepId}
                viewMode={viewMode}
                onChangeViewMode={setViewMode}
                onOpenHandout={() => setShowPrepHandout(true)}
                onJumpToCaseNote={() => {
                  document
                    .getElementById("case-note-builder")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              />

              <CaseNoteBuilder
                barrierNote={barrierNote}
                onBarrierChange={handleBarrierChange}
                piiWarning={piiWarning}
                includeAllPending={includeAllPending}
                onToggleIncludeAllPending={setIncludeAllPending}
                totalPending={totalPending}
                shownPending={shownPending}
                hiddenPending={hiddenPending}
                isTruncated={isTruncated}
                generatedNote={generatedNote}
                copyStatus={copyStatus}
                onCopy={handleCopy}
              />
            </div>
          )}

          {/* Tab 2: Myths & Facts */}
          {activeTab === "myths" && (
            <MythRealitySection
              onGoToSteps={() => switchSection("roadmap")}
              onOpenHandout={() => setShowPrepHandout(true)}
            />
          )}

          {/* Tab 3: Case Manager & Audit Notes */}
          {activeTab === "advocate" && (
            <AdvocateNotesSection onGoToSteps={() => switchSection("roadmap")} />
          )}
        </main>

        {/* Quiet Legal & Non-Affiliation Footer */}
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-12">
          <div className="max-w-6xl mx-auto px-4 py-8 text-xs space-y-2.5 leading-relaxed">
            <p className="text-slate-100 font-semibold">
              © 2026–2027 1Step2Home — Independent Personal Creation &amp; Educational Readiness
              Companion
            </p>
            <p>
              <strong className="text-slate-200">Non-Affiliation &amp; No Endorsement:</strong>{" "}
              1Step2Home is an independently developed workflow and educational tool. It is not
              affiliated with, sponsored by, endorsed by, or an official system of the County of
              Santa Clara Office of Supportive Housing (OSH), the San José/Santa Clara City &amp;
              County Continuum of Care (CA-500), Bitfocus Clarity HMIS, HUD, or any specific
              nonprofit service provider. All agency names referenced are used strictly for
              descriptive, educational navigation context.
            </p>
            <p>
              <strong className="text-slate-200">No Legal, Financial, or Medical Advice:</strong>{" "}
              Information provided here is for general educational CoC workflow guidance only and
              does not constitute legal advice, create an attorney-client or case-management
              relationship, or guarantee housing placement. Always verify current 24 CFR Part 578
              rules, active federal NOFO notices, CA-500 CoC Written Standards, and official forms
              directly through authorized agencies or qualified legal counsel.
            </p>
            <p>
              <strong className="text-slate-200">
                Privacy Protection On (Zero-PII, 24 CFR § 578.103(b) &amp; VAWA Confidentiality):
              </strong>{" "}
              No personal data is collected, transmitted, or stored on external servers. Session
              data clears automatically when this tab closes or after 15 minutes of inactivity.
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
