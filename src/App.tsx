import React, { useEffect, useMemo, useRef, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { AdvocateView } from './components/AdvocateView';
import { HeaderNav } from './components/HeaderNav';
import { HomeFirstLetterMode } from './components/HomeFirstAppealGenerator';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { MaterialsView } from './components/MaterialsView';
import { PrintableAppealLetter } from './components/PrintableAppealLetter';
import { PrintableReadinessPacket } from './components/PrintableReadinessPacket';
import { PrivacyModal } from './components/PrivacyModal';
import { PublicGuideView } from './components/PublicGuideView';
import { ReadinessExportModal } from './components/ReadinessExportModal';
import { ScamShieldView } from './components/ScamShieldView';
import { SimulatorView } from './components/SimulatorView';
import { StepDetailPage } from './components/StepDetailPage';
import {
  DEFAULT_EXPORT_OPTIONS,
  ExportSectionOptions,
  buildReadinessExportPacket,
} from './utils/exportSummary';
import {
  LanguageCode,
  getSpeechLangForLanguage,
  getTranslation,
  loadStoredLanguage,
  saveStoredLanguage,
} from './i18n';
import { LanguageProvider } from './i18n/LanguageContext';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from './firebase';
import {
  clearCloudUserProgress,
  fetchPrivacySettings,
  initializeAndMergeUserProgress,
  savePrivacySettingsToCloud,
  syncUserProgressToCloud,
} from './services/firestoreSync';
import {
  DEFAULT_PRIVACY_SETTINGS,
  EMPTY_USER_PROGRESS,
  UserPrivacySettings,
  UserProgressData,
  sanitizePrivacySettings,
  sanitizeUserProgress,
  serializePrivacyFingerprint,
  serializeProgressFingerprint,
} from './utils/firestoreValidation';
import {
  DEFAULT_ELIGIBILITY_CRITERIA,
  EligibilityCriteria,
  calculateReadinessProgress,
} from './utils/housingLogic';
import { ActivePage, getVoiceSummaryForState } from './utils/routeHelpers';

const COMPLETED_STEPS_KEY = 'onestep2home_completed_steps';
const HANDOFF_CHECKS_KEY = 'onestep2home_handoff_checks';
const HOMEFIRST_CHECKS_KEY = 'onestep2home_homefirst_checks';
const SCCHA_PREP_KEY = 'onestep2home_sccha_prep';
const SCCHA_ZERO_INCOME_KEY = 'onestep2home_sccha_zero_income_steps';
const APPLICATION_ORDER_KEY = 'onestep2home_application_order_20';
const PRIVACY_SETTINGS_KEY = 'onestep2home_privacy_settings';

function loadStoredArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function loadStoredPrivacySettings(): UserPrivacySettings {
  try {
    const raw = localStorage.getItem(PRIVACY_SETTINGS_KEY);
    if (!raw) return DEFAULT_PRIVACY_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserPrivacySettings>;
    return sanitizePrivacySettings(parsed);
  } catch {
    return DEFAULT_PRIVACY_SETTINGS;
  }
}

function purgeLocalChecklistStorage() {
  try {
    localStorage.removeItem(COMPLETED_STEPS_KEY);
    localStorage.removeItem(SCCHA_PREP_KEY);
    localStorage.removeItem(SCCHA_ZERO_INCOME_KEY);
    localStorage.removeItem(APPLICATION_ORDER_KEY);
    localStorage.removeItem(HANDOFF_CHECKS_KEY);
    localStorage.removeItem(HOMEFIRST_CHECKS_KEY);
  } catch {
    // Ignore storage errors
  }
}

export default function App() {
  // State-based page routing (seamless inside preview iframe)
  const [activePage, setActivePage] = useState<ActivePage>('guide');
  const [selectedStepId, setSelectedStepId] = useState<number | null>(1);
  const [selectedSubStepIndex, setSelectedSubStepIndex] = useState<number>(0);

  // Language preference (English, Spanish, Vietnamese)
  const [language, setLanguage] = useState<LanguageCode>(loadStoredLanguage);
  const t = getTranslation(language);

  // Voice & Privacy/Security controls
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [privacySettings, setPrivacySettings] = useState<UserPrivacySettings>(
    loadStoredPrivacySettings
  );
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [settingsSavedNotice, setSettingsSavedNotice] = useState<string | null>(null);

  // Blueprint, simulator, and export controls
  const [criteria, setCriteria] = useState<EligibilityCriteria>(DEFAULT_ELIGIBILITY_CRITERIA);
  const [simIndex, setSimIndex] = useState(3);
  const [coachTipsOn, setCoachTipsOn] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportOptions, setExportOptions] =
    useState<ExportSectionOptions>(DEFAULT_EXPORT_OPTIONS);
  const [activePrintLetter, setActivePrintLetter] = useState<string | null>(null);
  const [letterGeneratorMode, setLetterGeneratorMode] = useState<HomeFirstLetterMode>('appeal');
  const [letterModeRequestVersion, setLetterModeRequestVersion] = useState(0);

  // Device-local persisted progress (skipped on load if Shared Device Mode is active)
  const [completedSteps, setCompletedSteps] = useState<number[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<number>(COMPLETED_STEPS_KEY, [])
  );
  const [handoffChecks, setHandoffChecks] = useState<string[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<string>(HANDOFF_CHECKS_KEY, [])
  );
  const [homefirstChecks, setHomefirstChecks] = useState<string[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<string>(HOMEFIRST_CHECKS_KEY, [])
  );
  const [checkedPrepItems, setCheckedPrepItems] = useState<number[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<number>(SCCHA_PREP_KEY, [])
  );
  const [checkedOrderItems, setCheckedOrderItems] = useState<number[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<number>(APPLICATION_ORDER_KEY, [])
  );
  const [scchaZeroIncomeSteps, setScchaZeroIncomeSteps] = useState<string[]>(() =>
    loadStoredPrivacySettings().sharedDeviceMode
      ? []
      : loadStoredArray<string>(SCCHA_ZERO_INCOME_KEY, [])
  );

  // Firebase Auth & Firestore Cloud Sync state
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [firestoreFatalError, setFirestoreFatalError] = useState<Error | null>(null);
  const [cloudHydratedUid, setCloudHydratedUid] = useState<string | null>(null);
  const [settingsHydratedUid, setSettingsHydratedUid] = useState<string | null>(null);
  const [cloudDataVersion, setCloudDataVersion] = useState(0);
  const printCleanupRef = useRef<(() => void) | null>(null);

  const currentProgress = useMemo<UserProgressData>(
    () =>
      sanitizeUserProgress({
        completedSteps,
        checkedPrepItems,
        checkedOrderItems,
        handoffChecks,
        homefirstChecks,
      }),
    [completedSteps, checkedPrepItems, checkedOrderItems, handoffChecks, homefirstChecks]
  );

  const latestProgressRef = useRef<UserProgressData>(currentProgress);
  latestProgressRef.current = currentProgress;
  const lastSyncedFingerprintRef = useRef<string>('');
  const lastSyncedSettingsFpRef = useRef<string>('');

  const exportPacket = useMemo(
    () =>
      buildReadinessExportPacket({
        language,
        completedSteps,
        checkedPrepItems,
        checkedOrderItems,
        criteria,
        options: exportOptions,
      }),
    [language, completedSteps, checkedPrepItems, checkedOrderItems, criteria, exportOptions]
  );

  const verifiedUid = firebaseUser?.emailVerified ? firebaseUser.uid : null;
  const isProgressSyncActive = Boolean(verifiedUid && privacySettings.cloudSyncEnabled);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setFirebaseUser(nextUser);
      setAuthReady(true);
      if (!nextUser) {
        setCloudHydratedUid(null);
        setSettingsHydratedUid(null);
        lastSyncedFingerprintRef.current = '';
        lastSyncedSettingsFpRef.current = '';
      }
    });
    return unsubscribe;
  }, []);

  // Load synced Privacy & Security settings from Firestore on sign-in
  useEffect(() => {
    if (!authReady || !verifiedUid) return;

    let cancelled = false;
    fetchPrivacySettings(verifiedUid)
      .then((remoteSettings) => {
        if (cancelled) return;
        if (remoteSettings) {
          lastSyncedSettingsFpRef.current = serializePrivacyFingerprint(remoteSettings);
          setPrivacySettings(remoteSettings);
        } else {
          lastSyncedSettingsFpRef.current = '';
        }
        setSettingsHydratedUid(verifiedUid);
      })
      .catch((err) => {
        if (cancelled) return;
        const raw = err instanceof Error ? err.message : '';
        if (raw.includes('Quota exceeded')) {
          setSyncError(
            'Daily Firestore free-tier quota reached. Quota resets at midnight Pacific; privacy settings stay saved on this device.'
          );
        }
        setSettingsHydratedUid(verifiedUid);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, verifiedUid]);

  // Persist privacy settings locally and sync to Firestore when signed in
  useEffect(() => {
    try {
      localStorage.setItem(PRIVACY_SETTINGS_KEY, JSON.stringify(privacySettings));
    } catch {
      // Ignore storage quota errors
    }

    if (privacySettings.sharedDeviceMode) {
      purgeLocalChecklistStorage();
    }
  }, [privacySettings]);

  // Merge local + remote progress once on sign-in (only when cloudSyncEnabled is true)
  useEffect(() => {
    if (!authReady || !verifiedUid || !privacySettings.cloudSyncEnabled) {
      if (!privacySettings.cloudSyncEnabled) {
        setCloudHydratedUid(null);
      }
      return;
    }

    let cancelled = false;
    let unsubscribeSnapshot: (() => void) | null = null;
    setSyncError(null);

    const docPath = `userProgress/${verifiedUid}`;

    initializeAndMergeUserProgress(verifiedUid, latestProgressRef.current)
      .then((merged) => {
        if (cancelled) return;
        const fp = serializeProgressFingerprint(merged);
        lastSyncedFingerprintRef.current = fp;
        setCompletedSteps(merged.completedSteps);
        setCheckedPrepItems(merged.checkedPrepItems);
        setCheckedOrderItems(merged.checkedOrderItems);
        setHandoffChecks(merged.handoffChecks);
        setHomefirstChecks(merged.homefirstChecks);
        setCloudHydratedUid(verifiedUid);
        setCloudDataVersion((v) => v + 1);

        unsubscribeSnapshot = onSnapshot(
          doc(db, 'userProgress', verifiedUid),
          (snap) => {
            if (!snap.exists()) return;
            const remote = sanitizeUserProgress(snap.data() as Partial<UserProgressData>);
            const remoteFp = serializeProgressFingerprint(remote);
            if (remoteFp === lastSyncedFingerprintRef.current) return;
            lastSyncedFingerprintRef.current = remoteFp;
            setCompletedSteps(remote.completedSteps);
            setCheckedPrepItems(remote.checkedPrepItems);
            setCheckedOrderItems(remote.checkedOrderItems);
            setHandoffChecks(remote.handoffChecks);
            setHomefirstChecks(remote.homefirstChecks);
          },
          (error) => {
            try {
              handleFirestoreError(error, OperationType.GET, docPath);
            } catch (formattedError) {
              setFirestoreFatalError(
                formattedError instanceof Error
                  ? formattedError
                  : new Error(String(formattedError))
              );
            }
          }
        );
      })
      .catch((err) => {
        if (cancelled) return;
        const raw = err instanceof Error ? err.message : '';
        setSyncError(
          raw.includes('Quota exceeded')
            ? 'Daily Firestore free-tier quota reached. Quota resets at midnight Pacific; local progress remains saved.'
            : 'Unable to sync with Firestore right now. Local progress remains saved on this device.'
        );
      });

    return () => {
      cancelled = true;
      if (unsubscribeSnapshot) unsubscribeSnapshot();
    };
  }, [authReady, verifiedUid, privacySettings.cloudSyncEnabled]);

  // Debounced cloud sync (>= 1s) skipping no-op writes
  useEffect(() => {
    if (
      !authReady ||
      !verifiedUid ||
      !privacySettings.cloudSyncEnabled ||
      cloudHydratedUid !== verifiedUid
    ) {
      return;
    }

    const currentFp = serializeProgressFingerprint(currentProgress);
    if (currentFp === lastSyncedFingerprintRef.current) return;

    const timer = window.setTimeout(() => {
      lastSyncedFingerprintRef.current = currentFp;
      syncUserProgressToCloud(verifiedUid, currentProgress).catch((err) => {
        const raw = err instanceof Error ? err.message : '';
        setSyncError(
          raw.includes('Quota exceeded')
            ? 'Daily Firestore free-tier quota reached. Quota resets at midnight Pacific.'
            : 'Unable to save recent checkmarks to Firestore.'
        );
      });
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [
    authReady,
    verifiedUid,
    privacySettings.cloudSyncEnabled,
    cloudHydratedUid,
    currentProgress,
  ]);

  // Persist checklists locally only when NOT in Shared / Public Device Mode
  useEffect(() => {
    if (privacySettings.sharedDeviceMode) return;
    const entries: Array<[string, unknown]> = [
      [COMPLETED_STEPS_KEY, completedSteps],
      [HANDOFF_CHECKS_KEY, handoffChecks],
      [HOMEFIRST_CHECKS_KEY, homefirstChecks],
      [SCCHA_PREP_KEY, checkedPrepItems],
      [SCCHA_ZERO_INCOME_KEY, scchaZeroIncomeSteps],
      [APPLICATION_ORDER_KEY, checkedOrderItems],
    ];
    for (const [key, value] of entries) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [
    completedSteps,
    handoffChecks,
    homefirstChecks,
    checkedPrepItems,
    scchaZeroIncomeSteps,
    checkedOrderItems,
    privacySettings.sharedDeviceMode,
  ]);

  // Sync document language attribute & persist preference
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
    saveStoredLanguage(language);
  }, [language]);

  // Clean up speech synthesis and any pending print listeners on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (printCleanupRef.current) {
        printCleanupRef.current();
        printCleanupRef.current = null;
      }
    };
  }, []);

  const persistPrivacyUpdate = (nextSettings: UserPrivacySettings) => {
    const clean = sanitizePrivacySettings(nextSettings);
    setPrivacySettings(clean);
    setSettingsSavedNotice('Privacy & security settings updated on this device.');

    if (verifiedUid && settingsHydratedUid === verifiedUid) {
      const nextFp = serializePrivacyFingerprint(clean);
      if (nextFp === lastSyncedSettingsFpRef.current) return;
      setIsSavingSettings(true);
      setSyncError(null);
      savePrivacySettingsToCloud(verifiedUid, clean)
        .then(() => {
          lastSyncedSettingsFpRef.current = nextFp;
          setSettingsSavedNotice('Privacy & security settings saved to your account.');
        })
        .catch((err) => {
          const raw = err instanceof Error ? err.message : '';
          setSyncError(
            raw.includes('Quota exceeded')
              ? 'Daily Firestore free-tier quota reached. Settings remain saved locally.'
              : 'Settings saved on this device, but could not sync to Firestore right now.'
          );
        })
        .finally(() => {
          setIsSavingSettings(false);
        });
    }
  };

  const handleUpdatePrivacySettings = (patch: Partial<UserPrivacySettings>) => {
    persistPrivacyUpdate({ ...privacySettings, ...patch });
  };

  const handleResetPrivacyDefaults = () => {
    persistPrivacyUpdate(DEFAULT_PRIVACY_SETTINGS);
  };

  const stopVoice = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsVoiceActive(false);
  };

  const handleChangeLanguage = (nextLang: LanguageCode) => {
    if (nextLang === language) return;
    stopVoice();
    setVoiceNotice(null);
    setLanguage(nextLang);
  };

  const navigateToPage = (page: ActivePage) => {
    stopVoice();
    setVoiceNotice(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCoordinatedEntry = () => {
    stopVoice();
    setVoiceNotice(null);
    setActivePage('advocate');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById('coordinated-entry-guide');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    });
  };

  const handleOpenAppealGenerator = (mode: HomeFirstLetterMode = 'appeal') => {
    stopVoice();
    setVoiceNotice(null);
    setLetterGeneratorMode(mode);
    setLetterModeRequestVersion((prev) => prev + 1);
    setActivePage('materials');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById('homefirst-appeal-generator');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    });
  };

  const clearPendingPrintLetter = () => {
    if (printCleanupRef.current) {
      printCleanupRef.current();
      printCleanupRef.current = null;
    }
    setActivePrintLetter(null);
  };

  const handlePrintGuide = () => {
    clearPendingPrintLetter();
    window.requestAnimationFrame(() => {
      window.print();
    });
  };

  const handlePrintAppealLetter = (letterText: string) => {
    clearPendingPrintLetter();
    setActivePrintLetter(letterText);

    const mediaQuery =
      typeof window.matchMedia === 'function' ? window.matchMedia('print') : null;
    let printTimeoutId: number | null = null;
    let focusFallbackArmed = false;

    const cleanup = () => {
      if (printTimeoutId !== null) {
        window.clearTimeout(printTimeoutId);
        printTimeoutId = null;
      }
      window.removeEventListener('afterprint', handleAfterPrint);
      window.removeEventListener('focus', handleWindowFocus);
      mediaQuery?.removeEventListener?.('change', handleMediaChange);
    };

    const finishPrint = () => {
      cleanup();
      printCleanupRef.current = null;
      setActivePrintLetter(null);
    };

    const handleAfterPrint = () => {
      finishPrint();
    };

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        finishPrint();
      }
    };

    const handleWindowFocus = () => {
      if (focusFallbackArmed) {
        finishPrint();
      }
    };

    printCleanupRef.current = cleanup;
    window.addEventListener('afterprint', handleAfterPrint);
    window.addEventListener('focus', handleWindowFocus);
    mediaQuery?.addEventListener?.('change', handleMediaChange);

    window.requestAnimationFrame(() => {
      printTimeoutId = window.setTimeout(() => {
        focusFallbackArmed = true;
        window.print();
      }, 40);
    });
  };

  const handleOpenStep = (stepId: number, subStepIdx = 0) => {
    stopVoice();
    setVoiceNotice(null);
    setSelectedStepId(stepId);
    setSelectedSubStepIndex(subStepIdx);
    setActivePage('step-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleVoice = () => {
    if (isVoiceActive) {
      stopVoice();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setVoiceNotice(t.notices.voiceUnsupported);
      return;
    }

    const summary = getVoiceSummaryForState(
      activePage,
      selectedStepId,
      selectedSubStepIndex,
      language
    );
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(summary);
      utterance.lang = getSpeechLangForLanguage(language);
      utterance.rate = 0.96;
      utterance.onend = () => setIsVoiceActive(false);
      utterance.onerror = () => setIsVoiceActive(false);
      setIsVoiceActive(true);
      setVoiceNotice(null);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsVoiceActive(false);
      setVoiceNotice(t.notices.voiceUnavailable);
    }
  };

  const toggleStepComplete = (id: number) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePrepItem = (idx: number) => {
    setCheckedPrepItems((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const toggleOrderItem = (order: number) => {
    setCheckedOrderItems((prev) =>
      prev.includes(order) ? prev.filter((item) => item !== order) : [...prev, order]
    );
  };

  const toggleScchaZeroIncomeStep = (id: string) => {
    setScchaZeroIncomeSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSignInWithGoogle = async () => {
    setSyncError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setSyncError('Google sign-in could not be completed. Please allow popups and try again.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setSyncError(null);
    try {
      await signOut(auth);
      if (privacySettings.sharedDeviceMode) {
        handleClearLocalOnly();
      }
    } catch {
      setSyncError('Unable to sign out right now.');
    }
  };

  const handleClearLocalOnly = () => {
    if (isProgressSyncActive) {
      lastSyncedFingerprintRef.current = serializeProgressFingerprint(EMPTY_USER_PROGRESS);
    }
    setCompletedSteps([]);
    setCheckedPrepItems([]);
    setScchaZeroIncomeSteps([]);
    setCheckedOrderItems([]);
    setHandoffChecks([]);
    setHomefirstChecks([]);
    purgeLocalChecklistStorage();
    setSettingsSavedNotice('Local browser checklists cleared.');
  };

  const handleClearLocalAndCloud = async () => {
    handleClearLocalOnly();
    if (verifiedUid) {
      try {
        await clearCloudUserProgress(verifiedUid, false);
        setCloudDataVersion((v) => v + 1);
        setSettingsSavedNotice('Local and Firestore cloud progress and notes cleared.');
      } catch {
        setSyncError('Local data cleared, but cloud progress could not be deleted right now.');
      }
    }
  };

  if (firestoreFatalError) {
    throw firestoreFatalError;
  }

  return (
    <LanguageProvider language={language} onChangeLanguage={handleChangeLanguage}>
      <div
        id="top"
        className={`min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col ${
          showExportModal || activePrintLetter ? 'print:hidden' : ''
        }`}
      >
        <HeaderNav
          activePage={activePage}
          isVoiceActive={isVoiceActive}
          isCloudSynced={isProgressSyncActive}
          isSharedDeviceMode={privacySettings.sharedDeviceMode}
          onSelectPage={navigateToPage}
          onToggleVoice={handleToggleVoice}
          onOpenPrivacy={() => {
            setSettingsSavedNotice(null);
            setShowPrivacyModal(true);
          }}
        />

        <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-6 pb-8 sm:pb-12">
          <LanguageSwitcher />

          {voiceNotice && (
            <div
              role="status"
              className="mb-6 p-3.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-xs font-medium text-[#0F766E] flex items-center justify-between gap-3"
            >
              <span>{voiceNotice}</span>
              <button
                type="button"
                onClick={() => setVoiceNotice(null)}
                className="text-xs font-semibold underline"
              >
                {t.notices.dismiss}
              </button>
            </div>
          )}

          {activePage === 'guide' && (
            <PublicGuideView
              completedSteps={completedSteps}
              onOpenStep={(stepId) => handleOpenStep(stepId, 0)}
              onToggleComplete={toggleStepComplete}
              onResetProgress={() => setCompletedSteps([])}
              onNavigatePage={navigateToPage}
              onOpenCoordinatedEntry={handleOpenCoordinatedEntry}
              onOpenAppealGenerator={handleOpenAppealGenerator}
              onOpenExport={() => setShowExportModal(true)}
              scchaZeroIncomeSteps={scchaZeroIncomeSteps}
              onToggleScchaZeroIncomeStep={toggleScchaZeroIncomeStep}
              onResetScchaZeroIncomeSteps={() => setScchaZeroIncomeSteps([])}
              isCloudSynced={isProgressSyncActive}
              isSharedDeviceMode={privacySettings.sharedDeviceMode}
            />
          )}

          {activePage === 'step-detail' && (
            <StepDetailPage
              stepId={selectedStepId}
              subStepIndex={selectedSubStepIndex}
              completedSteps={completedSteps}
              onSelectStepAndSubStep={(stepId, subIdx) => handleOpenStep(stepId, subIdx)}
              onBackToAllSteps={() => navigateToPage('guide')}
              onToggleComplete={toggleStepComplete}
              scchaZeroIncomeSteps={scchaZeroIncomeSteps}
              onToggleScchaZeroIncomeStep={toggleScchaZeroIncomeStep}
              onResetScchaZeroIncomeSteps={() => setScchaZeroIncomeSteps([])}
            />
          )}

          {activePage === 'scam-shield' && (
            <ScamShieldView onGoToAdvocate={() => navigateToPage('advocate')} />
          )}

          {activePage === 'simulator' && (
            <SimulatorView
              simIndex={simIndex}
              onChangeSimIndex={setSimIndex}
              coachTipsOn={coachTipsOn}
              onToggleCoachTips={() => setCoachTipsOn((prev) => !prev)}
            />
          )}

          {activePage === 'advocate' && (
            <AdvocateView
              checkedPrepItems={checkedPrepItems}
              onTogglePrepItem={togglePrepItem}
              criteria={criteria}
              onChangeCriteria={setCriteria}
              onOpenExport={() => setShowExportModal(true)}
              authReady={authReady}
              firebaseUser={firebaseUser}
              progress={currentProgress}
              cloudDataVersion={cloudDataVersion}
              strictPiiGuard={privacySettings.strictPiiGuard}
              onSignInWithGoogle={handleSignInWithGoogle}
              isSigningIn={isSigningIn}
            />
          )}

          {activePage === 'materials' && (
            <MaterialsView
              checkedOrderItems={checkedOrderItems}
              onToggleOrderItem={toggleOrderItem}
              onOpenExport={() => setShowExportModal(true)}
              onPrintGuide={handlePrintGuide}
              onPrintAppealLetter={handlePrintAppealLetter}
              requestedLetterMode={letterGeneratorMode}
              letterModeRequestVersion={letterModeRequestVersion}
              scchaZeroIncomeSteps={scchaZeroIncomeSteps}
              onToggleScchaZeroIncomeStep={toggleScchaZeroIncomeStep}
              onResetScchaZeroIncomeSteps={() => setScchaZeroIncomeSteps([])}
            />
          )}
        </main>

        <footer className="border-t border-[#E2E8F0] bg-white pb-20 sm:pb-20 print:hidden">
          <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-5 text-xs text-[#475569] leading-relaxed space-y-2">
            <p className="font-semibold text-[#0F172A]">
              Independent Community Guide &amp; Legal Notice
            </p>
            <p>
              1Step2Home is an independent community educational guide—not an official
              government, SCCHA, WeHOPE, or HomeFirst intake portal. Program rules, HUD 50% AMI
              income limits, and housing laws (including HUD 24 CFR Part 5 and California AB 12 /
              Civ. Code § 1950.5) are summarized for general information only and do not constitute
              legal advice. Always verify current eligibility with SCCHA at{' '}
              <a
                href="tel:4082758770"
                className="font-semibold text-[#0F766E] hover:underline tabular-nums"
              >
                (408) 275-8770
              </a>{' '}
              or consult free legal aid:{' '}
              <a
                href="tel:4082802424"
                className="font-semibold text-[#0F766E] hover:underline tabular-nums"
              >
                Law Foundation of Silicon Valley (408) 280-2424
              </a>{' '}
              or{' '}
              <a
                href="tel:8005515554"
                className="font-semibold text-[#0F766E] hover:underline tabular-nums"
              >
                Bay Area Legal Aid (800) 551-5554
              </a>
              .
            </p>
          </div>
        </footer>

        <PrivacyModal
          isOpen={showPrivacyModal}
          privacySettings={privacySettings}
          isSavingSettings={isSavingSettings}
          settingsSavedNotice={settingsSavedNotice}
          completedStepCount={
            calculateReadinessProgress(completedSteps, t.guide.steps.length).count
          }
          prepChecklistCount={checkedPrepItems.length}
          zeroIncomeChecklistCount={scchaZeroIncomeSteps.length}
          orderChecklistCount={checkedOrderItems.length}
          authReady={authReady}
          firebaseUser={firebaseUser}
          isSigningIn={isSigningIn}
          syncError={syncError}
          onUpdatePrivacySettings={handleUpdatePrivacySettings}
          onResetPrivacyDefaults={handleResetPrivacyDefaults}
          onSignInWithGoogle={handleSignInWithGoogle}
          onSignOut={handleSignOut}
          onClearLocalOnly={handleClearLocalOnly}
          onClearLocalAndCloud={handleClearLocalAndCloud}
          onClose={() => setShowPrivacyModal(false)}
        />

        <ReadinessExportModal
          isOpen={showExportModal}
          packet={exportPacket}
          options={exportOptions}
          onChangeOptions={setExportOptions}
          onClose={() => setShowExportModal(false)}
        />
      </div>

      {showExportModal && <PrintableReadinessPacket packet={exportPacket} />}
      {activePrintLetter && !showExportModal && (
        <PrintableAppealLetter letterText={activePrintLetter} />
      )}
    </LanguageProvider>
  );
}
