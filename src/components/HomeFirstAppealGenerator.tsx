import { useEffect, useId, useMemo, useState } from 'react';
import {
  Check,
  ClipboardCopy,
  Download,
  Eye,
  FileDown,
  FileText,
  Pencil,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  APPEAL_NOTICE_TYPE_OPTIONS,
  AppealNoticeType,
  HOMEFIRST_SITE_GROUPS,
  HOMEFIRST_SITE_OPTIONS,
  HomeFirstAppealFormData,
  HomeFirstSiteGroup,
  HomeFirstSiteId,
  INITIAL_APPEAL_FORM_DATA,
  buildHomeFirstAppealLetter,
  downloadAppealLetterPdf,
  downloadAppealLetterTxt,
  getHomeFirstSiteOption,
  getRequiredFieldCompletion,
} from '../utils/appealLetter';
import {
  HomeFirstStayOfExitFormData,
  INITIAL_STAY_OF_EXIT_FORM_DATA,
  buildHomeFirstStayOfExitLetter,
  downloadStayOfExitLetterPdf,
  downloadStayOfExitLetterTxt,
  getStayRequiredFieldCompletion,
} from '../utils/stayOfExitLetter';

export type HomeFirstLetterMode = 'appeal' | 'stay-of-exit';

interface HomeFirstAppealGeneratorProps {
  id?: string;
  initialMode?: HomeFirstLetterMode;
  requestedMode?: HomeFirstLetterMode;
  modeRequestVersion?: number;
  onPrintLetter?: (letterText: string) => void;
}

const GROUP_LABELS: Record<HomeFirstSiteGroup, string> = {
  'San Jose': 'San Jose HomeFirst Sites',
  Sunnyvale: 'Sunnyvale HomeFirst Sites',
  'Central Office': 'Administrative & Central Office',
};

type SharedFieldKey =
  | 'program'
  | 'fullName'
  | 'clientId'
  | 'address'
  | 'phone'
  | 'email'
  | 'noticeDate';

const SHARED_FIELD_KEYS = new Set<string>([
  'program',
  'fullName',
  'clientId',
  'address',
  'phone',
  'email',
  'noticeDate',
]);

export function HomeFirstAppealGenerator({
  id = 'homefirst-appeal-generator',
  initialMode = 'appeal',
  requestedMode,
  modeRequestVersion = 0,
  onPrintLetter,
}: HomeFirstAppealGeneratorProps) {
  const uid = useId();
  const [letterMode, setLetterMode] = useState<HomeFirstLetterMode>(requestedMode ?? initialMode);
  const [appealData, setAppealData] = useState<HomeFirstAppealFormData>(INITIAL_APPEAL_FORM_DATA);
  const [stayData, setStayData] = useState<HomeFirstStayOfExitFormData>(
    INITIAL_STAY_OF_EXIT_FORM_DATA
  );
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');

  useEffect(() => {
    if (requestedMode && modeRequestVersion > 0) {
      setLetterMode(requestedMode);
      setActionNotice(null);
      setCopied(false);
    }
  }, [requestedMode, modeRequestVersion]);

  const isStayMode = letterMode === 'stay-of-exit';
  const activeSiteId = isStayMode ? stayData.program : appealData.program;
  const activeSite = useMemo(() => getHomeFirstSiteOption(activeSiteId), [activeSiteId]);

  const letterText = useMemo(
    () =>
      isStayMode
        ? buildHomeFirstStayOfExitLetter(stayData)
        : buildHomeFirstAppealLetter(appealData),
    [isStayMode, stayData, appealData]
  );

  const completion = useMemo(
    () =>
      isStayMode ? getStayRequiredFieldCompletion(stayData) : getRequiredFieldCompletion(appealData),
    [isStayMode, stayData, appealData]
  );

  const hasAnyInput = useMemo(
    () =>
      appealData.program !== INITIAL_APPEAL_FORM_DATA.program ||
      appealData.noticeType !== INITIAL_APPEAL_FORM_DATA.noticeType ||
      Boolean(
        appealData.fullName ||
          appealData.clientId ||
          appealData.address ||
          appealData.phone ||
          appealData.email ||
          appealData.noticeDate ||
          appealData.summary ||
          appealData.reasons ||
          appealData.attachments ||
          appealData.accommodations ||
          appealData.representative ||
          stayData.exitDate ||
          stayData.appealDate ||
          stayData.stayBasis
      ),
    [appealData, stayData]
  );

  const updateAppealField = <K extends keyof HomeFirstAppealFormData>(
    key: K,
    value: HomeFirstAppealFormData[K]
  ) => {
    setAppealData((prev) => ({ ...prev, [key]: value }));
    if (SHARED_FIELD_KEYS.has(key)) {
      const sharedKey = key as SharedFieldKey;
      setStayData((prev) => ({
        ...prev,
        [sharedKey]: value as HomeFirstStayOfExitFormData[SharedFieldKey],
      }));
    }
    if (actionNotice) setActionNotice(null);
  };

  const updateStayField = <K extends keyof HomeFirstStayOfExitFormData>(
    key: K,
    value: HomeFirstStayOfExitFormData[K]
  ) => {
    setStayData((prev) => ({ ...prev, [key]: value }));
    if (SHARED_FIELD_KEYS.has(key)) {
      const sharedKey = key as SharedFieldKey;
      setAppealData((prev) => ({
        ...prev,
        [sharedKey]: value as HomeFirstAppealFormData[SharedFieldKey],
      }));
    }
    if (actionNotice) setActionNotice(null);
  };

  const handleSwitchMode = (nextMode: HomeFirstLetterMode) => {
    setLetterMode(nextMode);
    setCopied(false);
    setActionNotice(null);
  };

  const handleCopyLetter = async () => {
    const copiedLabel = isStayMode
      ? 'Stay of Exit letter copied to clipboard.'
      : 'Hearing & Appeal letter copied to clipboard.';
    try {
      await navigator.clipboard.writeText(letterText);
      setCopied(true);
      setActionNotice(copiedLabel);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = letterText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        setCopied(true);
        setActionNotice(copiedLabel);
        window.setTimeout(() => setCopied(false), 2400);
      } catch {
        setActionNotice('Could not access clipboard automatically—use Download .TXT or Print instead.');
      }
    }
  };

  const handleDownloadTxt = () => {
    if (isStayMode) {
      downloadStayOfExitLetterTxt(letterText);
      setActionNotice('Downloaded HomeFirst_Stay_of_Exit_Request.txt.');
    } else {
      downloadAppealLetterTxt(letterText);
      setActionNotice('Downloaded HomeFirst_Appeal_Request.txt.');
    }
  };

  const handleDownloadPdf = () => {
    if (isStayMode) {
      downloadStayOfExitLetterPdf(letterText);
      setActionNotice('Downloaded HomeFirst_Stay_of_Exit_Request.pdf.');
    } else {
      downloadAppealLetterPdf(letterText);
      setActionNotice('Downloaded HomeFirst_Appeal_Request.pdf.');
    }
  };

  const handlePrint = () => {
    if (onPrintLetter) {
      onPrintLetter(letterText);
    } else {
      window.print();
    }
  };

  const handleClearForm = () => {
    setAppealData(INITIAL_APPEAL_FORM_DATA);
    setStayData(INITIAL_STAY_OF_EXIT_FORM_DATA);
    setCopied(false);
    setActionNotice('All form fields cleared from memory.');
  };

  const inputClass =
    'w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/15 transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#0F172A] mb-1.5';

  return (
    <section
      id={id}
      aria-labelledby={`${uid}-heading`}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-8 space-y-5 sm:space-y-6 scroll-mt-16 sm:scroll-mt-20"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#1E3A5F]">
            HomeFirst Written Request Tools · San Jose &amp; Sunnyvale Sites · Strictly On-Device
          </p>
          <h2
            id={`${uid}-heading`}
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]"
          >
            {isStayMode
              ? 'HomeFirst Request for Stay of Exit'
              : 'HomeFirst Formal Hearing & Appeal Request'}
          </h2>
          <p className="text-sm text-[#334155] leading-relaxed">
            {isStayMode
              ? 'Request an immediate hold on a scheduled shelter or housing program exit while your formal hearing and appeal are pending. Contact details carry over automatically between letters in memory.'
              : 'Draft a formal written request for a hearing or appeal regarding a HomeFirst shelter or interim housing decision across San Jose and Sunnyvale. Your letter updates live as you type.'}
          </p>
        </div>

        {hasAnyInput && (
          <button
            type="button"
            onClick={handleClearForm}
            className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] text-xs font-semibold text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0 self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Clear Form</span>
          </button>
        )}
      </div>

      {/* Letter Type Segmented Switcher */}
      <div
        role="tablist"
        aria-label="HomeFirst written request type"
        className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isStayMode}
          onClick={() => handleSwitchMode('appeal')}
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors text-center leading-tight ${
            !isStayMode
              ? 'bg-[#1E3A5F] text-white shadow-xs'
              : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>1. Formal Hearing &amp; Appeal</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={isStayMode}
          onClick={() => handleSwitchMode('stay-of-exit')}
          className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors text-center leading-tight ${
            isStayMode
              ? 'bg-[#9A3412] text-white shadow-xs'
              : 'text-[#334155] hover:text-[#0F172A] hover:bg-white/70'
          }`}
        >
          <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>2. Urgent Stay of Exit Request</span>
        </button>
      </div>

      {/* Client Privacy Guarantee (hairline border, no thick left accent stripe) */}
      <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3.5 sm:p-4 flex items-start gap-3 text-xs sm:text-sm text-[#1E3A5F]">
        <ShieldCheck className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#0F172A]">Client Privacy Guarantee:</strong> Your
          information stays strictly on your device and is never saved or transmitted by this tool.
        </p>
      </div>

      {/* Mobile Form / Live Preview Switcher */}
      <div
        role="tablist"
        aria-label="Switch between letter form and live preview"
        className="grid grid-cols-2 gap-2 p-1.5 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl lg:hidden"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'form'}
          onClick={() => setMobileTab('form')}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
            mobileTab === 'form'
              ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Edit Form</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'preview'}
          onClick={() => setMobileTab('preview')}
          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors tabular-nums ${
            mobileTab === 'preview'
              ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Live Preview ({completion.completed}/{completion.total})
          </span>
        </button>
      </div>

      {/* 2-Column Workspace: Left Form + Right Sticky Live Letter Preview */}
      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Form Column */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className={`lg:col-span-7 space-y-6 ${mobileTab === 'preview' ? 'hidden lg:block' : 'block'}`}
          aria-label={
            isStayMode
              ? 'HomeFirst Stay of Exit Request Form'
              : 'HomeFirst Hearing and Appeal Request Form'
          }
        >
          {/* San Jose & Sunnyvale HomeFirst Site / Office Selector */}
          <div className="space-y-1.5">
            <label htmlFor={`${uid}-program`} className={labelClass}>
              HomeFirst Site / Office (San Jose &amp; Sunnyvale)
            </label>
            <select
              id={`${uid}-program`}
              value={activeSiteId}
              onChange={(e) => {
                const nextSite = e.target.value as HomeFirstSiteId;
                if (isStayMode) {
                  updateStayField('program', nextSite);
                } else {
                  updateAppealField('program', nextSite);
                }
              }}
              className={inputClass}
            >
              {HOMEFIRST_SITE_GROUPS.map((group) => (
                <optgroup key={group} label={GROUP_LABELS[group]}>
                  {HOMEFIRST_SITE_OPTIONS.filter((opt) => opt.group === group).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <p className="text-xs text-[#475569]">
              Addressed to: <span className="font-medium text-[#0F172A]">{activeSite.siteName}</span>{' '}
              · {activeSite.addressLine}
            </p>
          </div>

          {/* Applicant Contact Details */}
          <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
            <h3 className="text-sm font-semibold text-[#0F172A]">Your Contact Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${uid}-fullName`} className={labelClass}>
                  Full Name <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id={`${uid}-fullName`}
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Doe"
                  required
                  value={isStayMode ? stayData.fullName : appealData.fullName}
                  onChange={(e) =>
                    isStayMode
                      ? updateStayField('fullName', e.target.value)
                      : updateAppealField('fullName', e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${uid}-clientId`} className={labelClass}>
                  Client / Member ID or Case # (Optional)
                </label>
                <input
                  id={`${uid}-clientId`}
                  type="text"
                  placeholder="ID-12345"
                  value={isStayMode ? stayData.clientId : appealData.clientId}
                  onChange={(e) =>
                    isStayMode
                      ? updateStayField('clientId', e.target.value)
                      : updateAppealField('clientId', e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-address`} className={labelClass}>
                  {isStayMode
                    ? 'Current Shelter Site, Room/Bed #, or Program Location'
                    : 'Current Address / Shelter or Program Location'}{' '}
                  <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id={`${uid}-address`}
                  type="text"
                  autoComplete="street-address"
                  placeholder={
                    isStayMode
                      ? 'Boccardo Reception Center, Bed #12, San Jose, CA'
                      : 'Boccardo Reception Center, Bed #12, San Jose, CA 95125'
                  }
                  required
                  value={isStayMode ? stayData.address : appealData.address}
                  onChange={(e) =>
                    isStayMode
                      ? updateStayField('address', e.target.value)
                      : updateAppealField('address', e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${uid}-phone`} className={labelClass}>
                  Phone Number <span className="text-[#B91C1C]">*</span>
                </label>
                <input
                  id={`${uid}-phone`}
                  type="tel"
                  autoComplete="tel"
                  placeholder="(408) 555-0199"
                  required
                  value={isStayMode ? stayData.phone : appealData.phone}
                  onChange={(e) =>
                    isStayMode
                      ? updateStayField('phone', e.target.value)
                      : updateAppealField('phone', e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor={`${uid}-email`} className={labelClass}>
                  Email Address
                </label>
                <input
                  id={`${uid}-email`}
                  type="email"
                  autoComplete="email"
                  placeholder="client@example.com"
                  value={isStayMode ? stayData.email : appealData.email}
                  onChange={(e) =>
                    isStayMode
                      ? updateStayField('email', e.target.value)
                      : updateAppealField('email', e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {isStayMode ? (
            /* Stay of Exit Specific Fields */
            <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Exit Notice Dates &amp; Basis for Stay
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${uid}-stay-noticeDate`} className={labelClass}>
                    Date Exit Notice Was Received <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id={`${uid}-stay-noticeDate`}
                    type="date"
                    required
                    value={stayData.noticeDate}
                    onChange={(e) => updateStayField('noticeDate', e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor={`${uid}-stay-exitDate`} className={labelClass}>
                    Scheduled Exit Date <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id={`${uid}-stay-exitDate`}
                    type="date"
                    required
                    value={stayData.exitDate}
                    onChange={(e) => updateStayField('exitDate', e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor={`${uid}-stay-appealDate`} className={labelClass}>
                    Date You Submitted Your Formal Hearing / Appeal Request{' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id={`${uid}-stay-appealDate`}
                    type="date"
                    required
                    value={stayData.appealDate}
                    onChange={(e) => updateStayField('appealDate', e.target.value)}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor={`${uid}-stay-basis`} className={labelClass}>
                    Core Reason for Requesting a Stay of Exit{' '}
                    <span className="text-[#B91C1C]">*</span>
                  </label>
                  <textarea
                    id={`${uid}-stay-basis`}
                    rows={4}
                    placeholder="e.g., the exit decision was based on incomplete information, I did not receive prior written warning, or I am requesting a reasonable accommodation"
                    value={stayData.stayBasis}
                    onChange={(e) => updateStayField('stayBasis', e.target.value)}
                    className={`${inputClass} min-h-[112px] resize-y leading-relaxed`}
                  />
                  <p className="text-xs text-[#64748B] mt-1">
                    Inserted directly into section 2 (“I have formally appealed the exit decision
                    because…”).
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Formal Hearing & Appeal Specific Fields */
            <>
              <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
                <h3 className="text-sm font-semibold text-[#0F172A]">Notice &amp; Appeal Details</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${uid}-noticeType`} className={labelClass}>
                      Type of Notice / Action
                    </label>
                    <select
                      id={`${uid}-noticeType`}
                      value={appealData.noticeType}
                      onChange={(e) =>
                        updateAppealField('noticeType', e.target.value as AppealNoticeType)
                      }
                      className={inputClass}
                    >
                      {APPEAL_NOTICE_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor={`${uid}-noticeDate`} className={labelClass}>
                      Date of Notice / Decision <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id={`${uid}-noticeDate`}
                      type="date"
                      required
                      value={appealData.noticeDate}
                      onChange={(e) => updateAppealField('noticeDate', e.target.value)}
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-summary`} className={labelClass}>
                      1. Summary of Decision Being Appealed{' '}
                      <span className="text-[#B91C1C]">*</span>
                    </label>
                    <textarea
                      id={`${uid}-summary`}
                      rows={3}
                      placeholder="Describe what happened (e.g., my housing assistance was terminated, my shelter stay was exited, or a requested service was denied)."
                      value={appealData.summary}
                      onChange={(e) => updateAppealField('summary', e.target.value)}
                      className={`${inputClass} min-h-[96px] resize-y leading-relaxed`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-reasons`} className={labelClass}>
                      2. Reasons for Hearing Request <span className="text-[#B91C1C]">*</span>
                    </label>
                    <textarea
                      id={`${uid}-reasons`}
                      rows={4}
                      placeholder="List each reason on a new line (e.g., Updated income documents were submitted on [Date]; specific facts were overlooked)."
                      value={appealData.reasons}
                      onChange={(e) => updateAppealField('reasons', e.target.value)}
                      className={`${inputClass} min-h-[112px] resize-y leading-relaxed`}
                    />
                    <p className="text-xs text-[#64748B] mt-1">
                      Each new line automatically formats as a separate bullet point in your letter.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-5 space-y-4">
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  3. Supporting Information &amp; Accommodations
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor={`${uid}-attachments`} className={labelClass}>
                      Attached Documents
                    </label>
                    <input
                      id={`${uid}-attachments`}
                      type="text"
                      placeholder="None at this time"
                      value={appealData.attachments}
                      onChange={(e) => updateAppealField('attachments', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${uid}-accommodations`} className={labelClass}>
                      Language / Accessibility Needs
                    </label>
                    <input
                      id={`${uid}-accommodations`}
                      type="text"
                      placeholder="None (or specify interpreter/language/ADA need)"
                      value={appealData.accommodations}
                      onChange={(e) => updateAppealField('accommodations', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor={`${uid}-representative`} className={labelClass}>
                      Authorized Representative
                    </label>
                    <input
                      id={`${uid}-representative`}
                      type="text"
                      placeholder="I will represent myself"
                      value={appealData.representative}
                      onChange={(e) => updateAppealField('representative', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
          <div className="pt-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors tabular-nums ${
                isStayMode ? 'bg-[#9A3412] hover:bg-[#7C2D12]' : 'bg-[#1E3A5F] hover:bg-[#172D4A]'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Preview &amp; Export Letter ({completion.completed}/{completion.total})
              </span>
            </button>
          </div>
        </form>

        {/* Live Preview & Export Actions Column */}
        <div
          className={`lg:col-span-5 lg:sticky lg:top-20 space-y-4 ${
            mobileTab === 'form' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-center gap-2">
              {isStayMode ? (
                <ShieldAlert className="w-4 h-4 text-[#9A3412]" aria-hidden="true" />
              ) : (
                <FileText className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
              )}
              <h3 className="text-sm font-semibold text-[#0F172A]">Live Letter Preview</h3>
            </div>
            <span className="text-xs font-medium text-[#475569] tabular-nums">
              {completion.completed} of {completion.total} required fields filled
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyLetter}
              className={`col-span-3 sm:col-span-1 sm:flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                isStayMode
                  ? 'bg-[#9A3412] hover:bg-[#7C2D12]'
                  : 'bg-[#1E3A5F] hover:bg-[#172D4A]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <ClipboardCopy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Copy Letter</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] text-xs sm:text-sm font-semibold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>.TXT</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] text-xs sm:text-sm font-semibold hover:bg-[#F8FAFC] transition-colors whitespace-nowrap"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>.PDF</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 rounded-lg bg-[#334155] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E293B] transition-colors whitespace-nowrap"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Print</span>
            </button>
          </div>

          {actionNotice && (
            <p
              role="status"
              className="text-xs font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg px-3 py-2"
            >
              {actionNotice}
            </p>
          )}

          {/* Archival Paper Preview Sheet */}
          <div className="bg-[#FBF9F5] border border-[#CBD5E1] rounded-xl p-4 sm:p-6 overflow-x-auto">
            <pre
              aria-label={
                isStayMode
                  ? 'Live stay of exit request letter preview'
                  : 'Live formal hearing and appeal letter preview'
              }
              className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-[#1C1917] m-0"
            >
              {letterText}
            </pre>
          </div>

          {completion.missingLabels.length > 0 && (
            <p className="text-xs text-[#475569] leading-relaxed">
              Still blank: {completion.missingLabels.join(', ')}. Bracketed placeholders remain in
              the preview until you fill them in.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
