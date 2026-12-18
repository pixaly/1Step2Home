import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  FileDown,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ExportSectionOptions,
  ReadinessExportPacket,
  downloadReadinessPdf,
} from '../utils/exportSummary';

interface ReadinessExportModalProps {
  isOpen: boolean;
  packet: ReadinessExportPacket;
  options: ExportSectionOptions;
  onChangeOptions: (next: ExportSectionOptions) => void;
  onClose: () => void;
}

const SECTION_TOGGLES: Array<{
  key: keyof ExportSectionOptions;
  label: string;
  description: string;
}> = [
  {
    key: 'includeSteps',
    label: '4-Step Housing Readiness Guide',
    description: 'Completed & remaining steps with action notes',
  },
  {
    key: 'includePrepChecklist',
    label: 'SCCHA Pre-Portal Prep Checklist',
    description: '5 offline items needed before signing in',
  },
  {
    key: 'includePortalSteps',
    label: 'SCCHA 6-Step RentCafé Sequence',
    description: 'Official portal order & "No registration code" rule',
  },
  {
    key: 'includeBlueprint',
    label: 'Unlocked RentCafé Voucher Blueprint',
    description: 'Priority list (HCV, PBV, Mainstream, VASH, FUP)',
  },
  {
    key: 'includeApplicationOrder',
    label: '20-Item Application Order',
    description: 'Full #01–#20 sequence across Prep to Lease-Up',
  },
  {
    key: 'includeContacts',
    label: 'Verified WeHOPE, HomeFirst & SCCHA Contacts',
    description: 'Official portal links, phone lines, and office sites',
  },
];

export function ReadinessExportModal({
  isOpen,
  packet,
  options,
  onChangeOptions,
  onClose,
}: ReadinessExportModalProps) {
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setPdfNotice(null);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasAnySection = Object.values(options).some(Boolean);

  const handleDownloadPdf = () => {
    if (!hasAnySection) return;
    downloadReadinessPdf(packet);
    setPdfNotice('PDF downloaded: 1Step2Home-Housing-Readiness-Summary.pdf');
  };

  const handlePrint = () => {
    if (!hasAnySection) return;
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4 print:hidden"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-modal-title"
        className="bg-white border border-[#E2E8F0] rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[92dvh] flex flex-col shadow-xl overflow-hidden"
      >
        <div className="pt-2.5 sm:hidden flex justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-[#CBD5E1]" aria-hidden="true" />
        </div>

        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-[#E2E8F0] flex items-start justify-between gap-3 shrink-0">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#0F766E]">
              Zero-PII Readiness Packet · Independent Community Guide
            </p>
            <h2
              id="export-modal-title"
              className="font-display text-lg sm:text-2xl font-semibold text-[#0F172A]"
            >
              Export Housing Readiness &amp; SCCHA Summary
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close export summary dialog"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Left: Section Controls */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-start gap-2.5 text-xs text-[#115E59] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{packet.zeroPiiNotice}</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                Include in Summary Packet
              </p>
              {SECTION_TOGGLES.map((item) => {
                const checked = options[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-[48px] ${
                      checked
                        ? 'border-[#0F766E] bg-[#F0FDFA]'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onChangeOptions({ ...options, [item.key]: e.target.checked })
                      }
                      className="w-5 h-5 accent-[#0F766E] mt-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F172A]">{item.label}</p>
                      <p className="text-[11px] text-[#475569] mt-0.5">{item.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Right: Live Formatted Summary Preview */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 sm:p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  Formatted Summary Preview
                </h3>
                <p className="text-xs text-[#475569] tabular-nums">
                  {packet.generatedDateLabel} · Overall Readiness:{' '}
                  <strong className="text-[#0F766E]">
                    {packet.overallCompletion.completedCount}/{packet.overallCompletion.totalCount}{' '}
                    ({packet.overallCompletion.percent}%)
                  </strong>
                </p>
              </div>
              <span className="text-[11px] font-mono font-semibold text-[#475569]">
                {packet.languageName}
              </span>
            </div>

            {!hasAnySection ? (
              <p className="text-sm text-[#475569] py-6 text-center">
                Select at least one section on the left to preview and export your readiness
                summary.
              </p>
            ) : (
              <div className="space-y-4 text-xs">
                {packet.stepsSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-[#0F766E]">
                        4-Step Housing Readiness Guide
                      </p>
                      <span className="font-mono text-[11px] text-[#475569] tabular-nums">
                        {packet.stepsSection.completedCount}/{packet.stepsSection.totalCount} (
                        {packet.stepsSection.percent}%)
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {packet.stepsSection.items.map((step) => (
                        <li key={step.id} className="flex items-start gap-2">
                          {step.completed ? (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              step.completed
                                ? 'font-medium text-[#0F172A]'
                                : 'text-[#475569]'
                            }
                          >
                            {step.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {packet.prepSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-[#0F766E]">
                        SCCHA Pre-Portal Prep Checklist
                      </p>
                      <span className="font-mono text-[11px] text-[#475569] tabular-nums">
                        {packet.prepSection.completedCount}/{packet.prepSection.totalCount} Ready
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {packet.prepSection.items.map((item) => (
                        <li key={item.index} className="flex items-start gap-2">
                          {item.completed ? (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              item.completed ? 'font-medium text-[#0F172A]' : 'text-[#475569]'
                            }
                          >
                            {item.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {packet.portalStepsSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                    <p className="font-semibold text-[#0F766E]">
                      SCCHA 6-Step RentCafé Sequence ({packet.portalStepsSection.length} steps)
                    </p>
                    <ol className="space-y-1 text-[#334155]">
                      {packet.portalStepsSection.map((step) => (
                        <li key={step.step} className="tabular-nums">
                          <strong className="font-mono text-[#0F172A]">0{step.step}.</strong>{' '}
                          {step.title}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {packet.blueprintSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                    <p className="font-semibold text-[#0F766E] tabular-nums">
                      Unlocked Voucher Blueprint ({packet.blueprintSection.vouchers.length} options)
                    </p>
                    <ul className="space-y-1 text-[#334155]">
                      {packet.blueprintSection.vouchers.map((v, idx) => (
                        <li key={v.code}>
                          <strong className="text-[#0F172A]">
                            {idx + 1}. {v.code}
                          </strong>{' '}
                          <span className="text-[#475569]">· {v.priority}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {packet.applicationOrderSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-[#0F766E]">20-Item Application Order</p>
                      <span className="font-mono text-[11px] text-[#475569] tabular-nums">
                        {packet.applicationOrderSection.completedCount}/
                        {packet.applicationOrderSection.totalCount} Complete
                      </span>
                    </div>
                    <p className="text-[#475569]">
                      Includes all #01–#20 sequential tasks across Prep, Coordinated Entry,
                      RentCafé Setup, List Selection, Retention, and Lease-Up.
                    </p>
                  </div>
                )}

                {packet.contactsSection && (
                  <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-1.5">
                    <p className="font-semibold text-[#0F766E]">
                      Verified WeHOPE, HomeFirst &amp; SCCHA Contacts
                    </p>
                    <p className="text-[#334155]">
                      SCCHA Portal: portal.scchousingauthority.org · (408) 275-8770
                    </p>
                    <p className="text-[#334155]">
                      WeHOPE: (650) 330-8000 · County OSH: (408) 278-6400 · Here4You: (408) 385-2400 · HomeFirst: (408) 539-2100
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 pb-safe border-t border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 shrink-0">
          {pdfNotice ? (
            <p role="status" className="text-xs font-semibold text-[#15803D]">
              {pdfNotice}
            </p>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] sm:border-transparent bg-white sm:bg-transparent rounded-lg transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              disabled={!hasAnySection}
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] text-xs sm:text-sm font-semibold hover:bg-[#F1F5F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Print Summary</span>
            </button>
            <button
              type="button"
              disabled={!hasAnySection}
              onClick={handleDownloadPdf}
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-lg bg-[#0F766E] text-white text-xs sm:text-sm font-semibold hover:bg-[#115E59] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
