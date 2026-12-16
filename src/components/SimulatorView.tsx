import { useState } from 'react';
import { Info, Laptop, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  formatSimulatorPracticeSummary,
  getNextSimulatorIndex,
} from '../utils/housingLogic';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { LinkedText, OfficialExternalLink } from './LinkedText';

interface SimulatorViewProps {
  simIndex: number;
  onChangeSimIndex: (next: number) => void;
  coachTipsOn: boolean;
  onToggleCoachTips: () => void;
}

export function SimulatorView({
  simIndex,
  onChangeSimIndex,
  coachTipsOn,
  onToggleCoachTips,
}: SimulatorViewProps) {
  const { t } = useLanguage();
  const { simulator } = t;
  const [practiceSelectionIndices, setPracticeSelectionIndices] = useState<number[]>([0, 1, 2]);

  const currentScreen = simulator.screens[simIndex] ?? simulator.screens[0];

  const togglePracticeOption = (idx: number) => {
    setPracticeSelectionIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const selectedLabels = currentScreen.practiceOptions
    ? currentScreen.practiceOptions.filter((_, idx) => practiceSelectionIndices.includes(idx))
    : [];

  return (
    <div className="space-y-8">
      {/* Indigo Hero Banner */}
      <section className="bg-[#EEF2FF] border border-[#C7D2FE] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-white border border-[#C7D2FE] flex items-center justify-center shrink-0">
            <Laptop className="w-5 h-5 text-[#3730A3]" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#3730A3]">
              {simulator.eyebrow}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
              <LinkedText tone="indigo" text={simulator.title} />
            </h1>
            <p className="text-base text-[#334155] leading-relaxed max-w-2xl">
              {simulator.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCoachTips}
          aria-pressed={coachTipsOn}
          className="min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white border border-[#C7D2FE] text-[#3730A3] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap shrink-0"
        >
          {coachTipsOn ? simulator.coachTipsOn : simulator.coachTipsOff}
        </button>
      </section>

      {/* Main Simulator Frame */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={simulator.screensAria}
          >
            {simulator.screens.map((screen, idx) => {
              const isCurrent = idx === simIndex;
              return (
                <button
                  key={screen.step}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => onChangeSimIndex(idx)}
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                    isCurrent
                      ? 'bg-[#3730A3] text-white'
                      : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {simulator.screenTabPrefix} {screen.step}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-medium text-[#475569] tabular-nums">
            {simulator.screenLabel} {simIndex + 1} {simulator.ofWord} {simulator.screens.length} ·{' '}
            {simulator.samplePersona}
          </span>
        </div>

        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
            {currentScreen.title}
          </h2>

          <div className="space-y-2">
            <label
              htmlFor="public-simulator-field"
              className="block text-xs font-semibold text-[#334155]"
            >
              {currentScreen.fieldLabel}
            </label>
            <input
              id="public-simulator-field"
              type="text"
              readOnly
              value={
                currentScreen.practiceOptions
                  ? formatSimulatorPracticeSummary(selectedLabels)
                  : currentScreen.sampleValue
              }
              className="w-full min-h-[44px] px-4 py-3 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0F172A] font-medium"
            />
          </div>

          {currentScreen.practiceOptions && (
            <div className="pt-1 space-y-3">
              <p className="text-xs font-semibold text-[#334155] tabular-nums">
                {simulator.practiceHeading} ({selectedLabels.length} {simulator.selectedCountSuffix})
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {currentScreen.practiceOptions.map((option, idx) => {
                  const active = practiceSelectionIndices.includes(idx);
                  return (
                    <label
                      key={idx}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer text-sm min-h-[48px] transition-colors ${
                        active
                          ? 'border-[#3730A3] bg-[#EEF2FF] text-[#0F172A] font-medium'
                          : 'border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => togglePracticeOption(idx)}
                        className="w-4 h-4 accent-[#3730A3] shrink-0"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {coachTipsOn && (
            <div className="p-4 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-sm text-[#312E81] flex items-start gap-3 leading-relaxed">
              <Info className="w-4 h-4 text-[#3730A3] shrink-0 mt-1" aria-hidden="true" />
              <p>
                <strong className="font-semibold">{simulator.coachTipPrefix}</strong>{' '}
                <LinkedText tone="indigo" text={currentScreen.coachTip} />
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
          <button
            type="button"
            disabled={simIndex === 0}
            onClick={() =>
              onChangeSimIndex(getNextSimulatorIndex(simIndex, simulator.screens.length, 'prev'))
            }
            className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {simulator.prevBtn}
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeSimIndex(getNextSimulatorIndex(simIndex, simulator.screens.length, 'next'))
            }
            className="min-h-[44px] px-5 py-2 text-sm font-semibold rounded-lg bg-[#3730A3] text-white hover:bg-[#312E81] transition-colors"
          >
            {simIndex === simulator.screens.length - 1
              ? simulator.restartBtn
              : simulator.nextBtn}
          </button>
        </div>
      </section>

      {/* Official Portal Reminder */}
      <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              <LinkedText text={simulator.readyTitle} />
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {simulator.readyBodyPrefix}{' '}
              <LinkedText text="scchousingauthority.org" /> {simulator.readyBodySuffix}
            </p>
          </div>
        </div>
        <OfficialExternalLink
          href={OFFICIAL_URLS.scchaPortal}
          domain="portal.scchousingauthority.org"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] text-xs hover:bg-[#CCFBF1] whitespace-nowrap shrink-0"
        >
          portal.scchousingauthority.org
        </OfficialExternalLink>
      </section>
    </div>
  );
}
