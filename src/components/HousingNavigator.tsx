import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ListChecks,
  Search,
  Sparkles,
  X
} from "lucide-react";
import {
  COC_ROADMAP_DATA,
  COC_TRACK_OPTIONS,
  CocRoadmapStep,
  CocTrackKey
} from "../data/cocData";
import { STEP_PLAIN_GUIDES } from "../data/clientStepGuides";
import {
  filterRoadmapSteps,
  getAdjacentStepIds,
  getNextIncompleteStepId,
  getStepProgress
} from "../utils/navigation";

export type StepViewMode = "guided" | "all";
export type DetailLanguageMode = "plain" | "legal";

interface HousingNavigatorProps {
  checked: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  cocTrack: CocTrackKey;
  onChangeTrack: (track: CocTrackKey) => void;
  activeStepId: string;
  onSelectStep: (stepId: string) => void;
  viewMode: StepViewMode;
  onChangeViewMode: (mode: StepViewMode) => void;
  onOpenHandout: () => void;
  onJumpToCaseNote: () => void;
}

export function HousingNavigator({
  checked,
  onToggleItem,
  cocTrack,
  onChangeTrack,
  activeStepId,
  onSelectStep,
  viewMode,
  onChangeViewMode,
  onOpenHandout,
  onJumpToCaseNote
}: HousingNavigatorProps) {
  const [detailMode, setDetailMode] = useState<DetailLanguageMode>("plain");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({});

  const filteredSteps = filterRoadmapSteps(COC_ROADMAP_DATA, STEP_PLAIN_GUIDES, searchQuery);
  const isSearching = searchQuery.trim().length > 0;

  const activeStep: CocRoadmapStep =
    COC_ROADMAP_DATA.find((s) => s.id === activeStepId) ?? COC_ROADMAP_DATA[0];
  const activeGuide = STEP_PLAIN_GUIDES[activeStep.id];
  const activeProgress = getStepProgress(activeStep, checked);
  const { prevId, nextId, currentIndex, totalSteps } = getAdjacentStepIds(
    COC_ROADMAP_DATA,
    activeStep.id
  );
  const nextIncompleteId = getNextIncompleteStepId(COC_ROADMAP_DATA, checked);

  const toggleRuleExpansion = (itemId: string) => {
    setExpandedRules((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const renderChecklistItem = (
    stepId: string,
    itemId: string,
    legalText: string
  ) => {
    const isChecked = Boolean(checked[itemId]);
    const itemGuide = STEP_PLAIN_GUIDES[stepId]?.itemGuides[itemId];
    const showRuleInline = detailMode === "legal" || Boolean(expandedRules[itemId]);

    return (
      <div
        key={itemId}
        className={`rounded-xl border transition-colors ${
          isChecked
            ? "border-emerald-200 bg-emerald-50/40"
            : "border-slate-200 bg-white hover:border-slate-300"
        }`}
      >
        <label className="flex items-start gap-3.5 p-4 cursor-pointer min-h-[52px]">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => onToggleItem(itemId)}
            className="mt-1 h-5 w-5 rounded border-slate-300 accent-blue-700 shrink-0 cursor-pointer"
          />
          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-sm sm:text-base font-semibold leading-snug ${
                  isChecked ? "line-through text-slate-500" : "text-slate-900"
                }`}
              >
                {itemGuide ? itemGuide.shortTitle : legalText}
              </span>
              {isChecked && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ready</span>
                </span>
              )}
            </div>

            {itemGuide && (
              <p
                className={`text-sm leading-relaxed ${
                  isChecked ? "text-slate-500" : "text-slate-600"
                }`}
              >
                {itemGuide.plainTip}
              </p>
            )}

            {showRuleInline && (
              <p className="mt-2 pt-2 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <strong className="text-slate-800 font-semibold">Official 24 CFR Rule:</strong>{" "}
                {legalText}
              </p>
            )}
          </div>
        </label>

        {detailMode === "plain" && (
          <div className="px-4 pb-3 pl-12">
            <button
              type="button"
              onClick={() => toggleRuleExpansion(itemId)}
              aria-expanded={Boolean(expandedRules[itemId])}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              {expandedRules[itemId] ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hide official rule text</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read official 24 CFR wording</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div id="navigator-workspace" className="scroll-mt-16 space-y-6">
      {/* Workspace Navigation Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* View & Language Segmented Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Step display mode"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
            >
              <button
                type="button"
                onClick={() => onChangeViewMode("guided")}
                aria-pressed={viewMode === "guided"}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  viewMode === "guided"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>One Step at a Time</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode("all")}
                aria-pressed={viewMode === "all"}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  viewMode === "all"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All 5 Steps</span>
              </button>
            </div>

            <div
              role="group"
              aria-label="Reading detail level"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setDetailMode("plain")}
                aria-pressed={detailMode === "plain"}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  detailMode === "plain"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>Plain Language</span>
              </button>
              <button
                type="button"
                onClick={() => setDetailMode("legal")}
                aria-pressed={detailMode === "legal"}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  detailMode === "legal"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show 24 CFR Rules</span>
              </button>
            </div>
          </div>

          {/* Program Track Selector */}
          <div className="w-full lg:w-auto">
            <label
              htmlFor="coc-track-select"
              className="block text-xs font-semibold text-slate-600 mb-1"
            >
              Housing Program Track
            </label>
            <select
              id="coc-track-select"
              value={cocTrack}
              onChange={(e) => onChangeTrack(e.target.value as CocTrackKey)}
              className="w-full lg:w-auto min-h-[42px] text-sm bg-slate-50 border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-slate-900 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {COC_TRACK_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-slate-100">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="step-search-input" className="sr-only">
              Search housing prep steps
            </label>
            <input
              id="step-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find a topic (e.g., income, ID, check-in, VAWA, inspection, deposit)..."
              className="w-full min-h-[42px] pl-10 pr-10 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              onChangeViewMode("guided");
              onSelectStep(nextIncompleteId);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>Jump to Next Unchecked Step</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Search Results Mode OR Guided/All Steps Mode */}
      {isSearching ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 text-sm text-slate-600">
            <span>
              Showing matches for <strong className="text-slate-900">“{searchQuery.trim()}”</strong>{" "}
              ({filteredSteps.reduce((acc, s) => acc + s.matchingItems.length, 0)} items)
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {filteredSteps.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                No steps matched “{searchQuery.trim()}”
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try simpler words like “income”, “ID”, “phone”, “VAWA”, “rent”, or “inspection”, or
                clear your search to browse all 5 steps.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex items-center justify-center px-4 py-2.5 min-h-[42px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Show All Steps
              </button>
            </div>
          ) : (
            filteredSteps.map(({ step, matchingItems }) => {
              const guide = STEP_PLAIN_GUIDES[step.id];
              return (
                <section
                  key={step.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-semibold text-blue-700">
                        {step.step} · {step.priorityLabel}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                        {guide ? guide.plainTitle : step.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        onChangeViewMode("guided");
                        onSelectStep(step.id);
                      }}
                      className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Open in Guided View →
                    </button>
                  </div>
                  <div className="space-y-3">
                    {matchingItems.map((item) =>
                      renderChecklistItem(step.id, item.id, item.text)
                    )}
                  </div>
                </section>
              );
            })
          )}
        </div>
      ) : viewMode === "guided" ? (
        <div className="space-y-5">
          {/* 5-Step Clickable Journey Rail */}
          <nav aria-label="Housing Prep Steps" className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {COC_ROADMAP_DATA.map((step, index) => {
              const guide = STEP_PLAIN_GUIDES[step.id];
              const progress = getStepProgress(step, checked);
              const isCurrent = step.id === activeStep.id;
              const isLastOddMobile = index === COC_ROADMAP_DATA.length - 1;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onSelectStep(step.id)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex flex-col justify-between text-left p-3.5 rounded-xl border min-h-[76px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isLastOddMobile ? "col-span-2 sm:col-span-1 " : ""
                  }${
                    isCurrent
                      ? "bg-blue-700 border-blue-700 text-white shadow-xs"
                      : progress.isDone
                        ? "bg-emerald-50/70 border-emerald-200 text-slate-900 hover:border-emerald-300"
                        : "bg-white border-slate-200 text-slate-800 hover:border-blue-400"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`text-xs font-bold whitespace-nowrap ${
                        isCurrent
                          ? "text-blue-100"
                          : progress.isDone
                            ? "text-emerald-800"
                            : "text-blue-700"
                      }`}
                    >
                      {step.step}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums whitespace-nowrap ${
                        isCurrent
                          ? "text-blue-100"
                          : progress.isDone
                            ? "text-emerald-800"
                            : "text-slate-500"
                      }`}
                    >
                      {progress.isDone && (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {progress.completed}/{progress.total}
                    </span>
                  </div>
                  <span
                    className={`mt-1.5 text-sm font-bold leading-tight truncate w-full ${
                      isCurrent ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {guide ? guide.shortNavLabel.replace(/^\d+\.\s*/, "") : step.title}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Active Guided Step Card */}
          <article
            data-testid="guided-active-step"
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
          >
            <div className="grid lg:grid-cols-12 items-stretch border-b border-slate-200">
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                    <span>
                      {activeStep.step} of {totalSteps}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStep.priorityLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-slate-600">
                      {activeProgress.completed}/{activeProgress.total} checked
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                    {activeGuide ? activeGuide.plainTitle : activeStep.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {activeGuide ? activeGuide.whatThisMeans : activeStep.title}
                  </p>
                </div>

                {activeStep.id === "step2" && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={onOpenHandout}
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <span>Open 1-Page Check-In Prep Handout</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {activeGuide && (
                <div className="lg:col-span-4 bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200 min-h-[200px]">
                  <img
                    src={activeGuide.imageSrc}
                    alt={activeGuide.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                  />
                </div>
              )}
            </div>

            {/* Step Checklist Items */}
            <div className="p-5 sm:p-8 space-y-3 bg-slate-50/40">
              {activeStep.items.map((item) =>
                renderChecklistItem(activeStep.id, item.id, item.text)
              )}
            </div>

            {/* Prev / Next Step Footer Navigation */}
            <div className="px-5 sm:px-8 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                {prevId ? (
                  <button
                    type="button"
                    onClick={() => onSelectStep(prevId)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <span className="text-xs font-medium text-slate-500">
                    Starting step · Check off what you already have
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs font-medium text-slate-500 tabular-nums">
                  Step {currentIndex + 1} of {totalSteps}
                </span>
                {nextId ? (
                  <button
                    type="button"
                    onClick={() => onSelectStep(nextId)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>
                      Next: {STEP_PLAIN_GUIDES[nextId]?.shortNavLabel ?? "Next Step"}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onJumpToCaseNote}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <span>Review Summary Note Below</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      ) : (
        /* All 5 Steps Expanded View */
        <div className="space-y-5">
          {COC_ROADMAP_DATA.map((group) => {
            const guide = STEP_PLAIN_GUIDES[group.id];
            const progress = getStepProgress(group, checked);
            return (
              <section
                key={group.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-semibold text-blue-700">
                      {group.step} · {group.priorityLabel}
                    </p>
                    <h3 className="font-bold text-slate-900 text-lg mt-0.5">
                      {detailMode === "plain" && guide ? guide.plainTitle : group.title}
                    </h3>
                    {detailMode === "plain" && guide && (
                      <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                        {guide.whatThisMeans}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                    {progress.completed}/{progress.total} ready
                  </span>
                </div>
                <div className="space-y-3">
                  {group.items.map((item) =>
                    renderChecklistItem(group.id, item.id, item.text)
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
