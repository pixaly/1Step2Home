import type {
  CesVsSection8Row,
  CoordinatedEntryGuideContent,
  MythRealityItem,
  PublicStep,
  ScamShieldRule,
  ScchaZeroIncomeGuideContent,
  SimulatorScreen,
  SubStepItem,
  SystemWorkItem,
  ZeroIncomeGuideContent,
} from '../data/housingData';

export type LanguageCode = 'en' | 'es' | 'vi';

export interface SupportedLanguageMeta {
  code: LanguageCode;
  nativeLabel: string;
  shortLabel: string;
  englishName: string;
  speechLang: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguageMeta[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    englishName: 'English',
    speechLang: 'en-US',
  },
  {
    code: 'es',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    englishName: 'Spanish',
    speechLang: 'es-ES',
  },
  {
    code: 'vi',
    nativeLabel: 'Tiếng Việt',
    shortLabel: 'VI',
    englishName: 'Vietnamese',
    speechLang: 'vi-VN',
  },
];

export const LANGUAGE_STORAGE_KEY = 'onestep2home_language';

export interface ScamVerdictText {
  headline: string;
  guidance: string;
}

export interface TranslationBundle {
  languageName: string;
  switcher: {
    label: string;
    groupAriaLabel: string;
  };
  nav: {
    guide: string;
    scamShield: string;
    simulator: string;
    advocate: string;
    materials: string;
    voice: string;
    stopVoice: string;
    privacy: string;
    sharedDevice: string;
    syncedPrivacy: string;
    primaryNavAria: string;
  };
  notices: {
    dismiss: string;
    voiceUnsupported: string;
    voiceUnavailable: string;
  };
  guide: {
    eyebrow: string;
    heroTitle: string;
    heroIntroPrefix: string;
    heroIntroAnd: string;
    heroIntroSuffix: string;
    stepsCompleteOf: string;
    resetProgress: string;
    progressAria: string;
    privacySafeNotice: string;
    heroImageAlt: string;
    heroImageCaption: string;
    sectionTitle: string;
    tapAnyStep: string;
    stepBadgePrefix: string;
    subStepsLabel: string;
    completeLabel: string;
    openStep: string;
    completedBtn: string;
    markCompleteBtn: string;
    mythsTitle: string;
    mythsSubtitle: string;
    mythPrefix: string;
    realityPrefix: string;
    quickJumpTitle: string;
    quickJumpSubtitle: string;
    quickJumpNavigator: string;
    quickJumpExport: string;
    quickJumpSimulator: string;
    quickJumpScamShield: string;
    exportSummaryBtn: string;
    steps: PublicStep[];
    myths: MythRealityItem[];
    cesComparison: {
      eyebrow: string;
      title: string;
      intro: string;
      tableTitle: string;
      colFeature: string;
      colCes: string;
      colSection8: string;
      rows: CesVsSection8Row[];
      howItWorksTitle: string;
      howItWorks: SystemWorkItem[];
    };
    zeroIncomeGuide: ZeroIncomeGuideContent;
    scchaZeroIncomeGuide: ScchaZeroIncomeGuideContent;
  };
  stepDetail: {
    backToGuide: string;
    jumpToStepAria: string;
    stepTabPrefix: string;
    stepPrefix: string;
    ofWord: string;
    completedBtn: string;
    markStepCompleteBtn: string;
    subSectionsAria: string;
    actionTipHeading: string;
    previousBtn: string;
    nextSubStepBtn: string;
    continueToStepPrefix: string;
    finishReturnBtn: string;
    subSteps: SubStepItem[];
  };
  scamShield: {
    eyebrow: string;
    heroTitle: string;
    heroBodyPrefix: string;
    freeHighlight: string;
    heroBodySuffix: string;
    checklistTitle: string;
    checklistSubtitle: string;
    ofWord: string;
    quickCheckTitle: string;
    quickCheckSubtitle: string;
    flagAskedMoney: string;
    flagAskedSsnPassword: string;
    flagUnverifiedDomain: string;
    redFlagsTitle: string;
    redFlagRuleSuffix: string;
    verifyTitle: string;
    verifyBody: string;
    openAdvocateBtn: string;
    checklist: string[];
    rules: ScamShieldRule[];
    verdicts: {
      safe: ScamVerdictText;
      caution: ScamVerdictText;
      danger: ScamVerdictText;
    };
  };
  simulator: {
    eyebrow: string;
    title: string;
    description: string;
    coachTipsOn: string;
    coachTipsOff: string;
    screenTabPrefix: string;
    screensAria: string;
    screenLabel: string;
    ofWord: string;
    samplePersona: string;
    practiceHeading: string;
    selectedCountSuffix: string;
    coachTipPrefix: string;
    prevBtn: string;
    nextBtn: string;
    restartBtn: string;
    readyTitle: string;
    readyBodyPrefix: string;
    readyBodySuffix: string;
    screens: SimulatorScreen[];
  };
  materials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    printBtn: string;
    exportPdfBtn: string;
    checklistTitle: string;
    checklistSubtitle: string;
    completeSuffix: string;
    ofWord: string;
    portalStepsTitle: string;
    tipPrefix: string;
    incomeLimitsTitle: string;
    personWord: string;
    peopleWord: string;
    directContactsTitle: string;
    applicantPortalLabel: string;
    officialWebsiteLabel: string;
    wehopeEyebrow: string;
    wehopeTitle: string;
    wehopeIntro: string;
    wehopeWebsiteLabel: string;
    wehopeImgAlt: string;
    wehopeImgCaption: string;
    wehopeServicesTitle: string;
  };
  advocate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    unlockRscWorkshop: string;
    lockRscWorkshop: string;
    unlockHomefirstWorkshop: string;
    lockHomefirstWorkshop: string;
    trackHomefirstLabel: string;
    trackWehopeRscLabel: string;
    exportSummaryBtn: string;
    screenerTitle: string;
    screenerSubtitle: string;
    copyPreIntake: string;
    summaryCopied: string;
    householdSizeLabel: string;
    annualIncomeLabel: string;
    barrierLabel: string;
    barrierOptions: {
      homeless: string;
      youth: string;
      dv: string;
      none: string;
    };
    checkOver18: string;
    checkLegalDocs: string;
    checkLivedWorkedScc: string;
    prepChecklistTitle: string;
    readySuffix: string;
    ofWord: string;
    tipsTitle: string;
    directoryTitle: string;
    directoryFilterAria: string;
    allCategory: string;
  };
  coordinatedEntryGuide: CoordinatedEntryGuideContent;
  assistant: {
    title: string;
    subtitle: string;
    tabNavigator: string;
    tabStepGuide: string;
    zeroPiiRule: string;
    initialNavigatorGreeting: string;
    phaseLabel: string;
    ofWord: string;
    resetBtn: string;
    quickRepliesLabel: string;
    replyInputLabel: string;
    replyPlaceholder: string;
    sendBtn: string;
    sendingBtn: string;
    stepStarterPrompt: string;
    stepCustomLabel: string;
    stepCustomPlaceholder: string;
    startGuideBtn: string;
    startingBtn: string;
  };
  voiceSummaries: {
    guide: string;
    scamShield: string;
    simulator: string;
    advocate: string;
    materials: string;
    fallback: string;
    tipWord: string;
  };
}
