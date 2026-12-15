import React, { useEffect, useMemo, useRef, useState } from 'react';
import { User, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { AdvocateView } from './components/AdvocateView';
import { HeaderNav } from './components/HeaderNav';
import { HomeFirstTab } from './components/HomeFirstWorkspaceView';
import { MaterialsView } from './components/MaterialsView';
import { PrivacyModal } from './components/PrivacyModal';
import { PublicGuideView } from './components/PublicGuideView';
import { ScamShieldView } from './components/ScamShieldView';
import { SimulatorView } from './components/SimulatorView';
import { StaffLoginModal } from './components/StaffLoginModal';
import { StaffTab } from './components/StaffWorkspaceView';
import { StepDetailPage } from './components/StepDetailPage';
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
  StaffPartner,
  resolveStaffPasscodePartner,
} from './utils/housingLogic';
import { ActivePage, getVoiceSummaryForState } from './utils/routeHelpers';

const COMPLETED_STEPS_KEY = 'onestep2home_completed_steps';
const HANDOFF_CHECKS_KEY = 'onestep2home_handoff_checks';
const HOMEFIRST_CHECKS_KEY = 'onestep2home_homefirst_checks';
const SCCHA_PREP_KEY = 'onestep2home_sccha_prep';
const APPLICATION_ORDER_KEY = 'onestep2home_application_order_20';
const PRIVACY_SETTINGS_KEY = 'onestep2home_privacy_settings';
const STAFF_AUTH_KEY = 'wehope_staff_auth';
const STAFF_PARTNER_KEY = 'onestep2home_staff_partner';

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

  // Voice & Privacy/Security controls
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [securityNotice, setSecurityNotice] = useState<string | null>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [privacySettings, setPrivacySettings] = useState<UserPrivacySettings>(
    loadStoredPrivacySettings
  );
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [settingsSavedNotice, setSettingsSavedNotice] = useState<string | null>(null);

  // Staff workspace auth & tools
  const [isStaffMode, setIsStaffMode] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STAFF_AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [staffPartner, setStaffPartner] = useState<StaffPartner>(() => {
    try {
      const saved = sessionStorage.getItem(STAFF_PARTNER_KEY);
      return saved === 'homefirst' ? 'homefirst' : 'wehope';
    } catch {
      return 'wehope';
    }
  });
  const [loginPreferredPartner, setLoginPreferredPartner] = useState<StaffPartner>('wehope');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [staffTab, setStaffTab] = useState<StaffTab>('unlocker');
  const [homefirstTab, setHomefirstTab] = useState<HomeFirstTab>('triage');
  const [criteria, setCriteria] = useState<EligibilityCriteria>(DEFAULT_ELIGIBILITY_CRITERIA);
  const [simIndex, setSimIndex] = useState(0);
  const [coachTipsOn, setCoachTipsOn] = useState(true);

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

  // Firebase Auth & Firestore Cloud Sync state
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [cloudHydratedUid, setCloudHydratedUid] = useState<string | null>(null);
  const [settingsHydratedUid, setSettingsHydratedUid] = useState<string | null>(null);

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
            handleFirestoreError(error, OperationType.GET, docPath);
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
    try {
      localStorage.setItem(COMPLETED_STEPS_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps, privacySettings.sharedDeviceMode]);

  useEffect(() => {
    if (privacySettings.sharedDeviceMode) return;
    try {
      localStorage.setItem(HANDOFF_CHECKS_KEY, JSON.stringify(handoffChecks));
    } catch {
      // Ignore storage quota errors
    }
  }, [handoffChecks, privacySettings.sharedDeviceMode]);

  useEffect(() => {
    if (privacySettings.sharedDeviceMode) return;
    try {
      localStorage.setItem(HOMEFIRST_CHECKS_KEY, JSON.stringify(homefirstChecks));
    } catch {
      // Ignore storage quota errors
    }
  }, [homefirstChecks, privacySettings.sharedDeviceMode]);

  useEffect(() => {
    try {
      sessionStorage.setItem(STAFF_PARTNER_KEY, staffPartner);
    } catch {
      // Ignore session storage errors
    }
  }, [staffPartner]);

  useEffect(() => {
    if (privacySettings.sharedDeviceMode) return;
    try {
      localStorage.setItem(SCCHA_PREP_KEY, JSON.stringify(checkedPrepItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedPrepItems, privacySettings.sharedDeviceMode]);

  useEffect(() => {
    if (privacySettings.sharedDeviceMode) return;
    try {
      localStorage.setItem(APPLICATION_ORDER_KEY, JSON.stringify(checkedOrderItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedOrderItems, privacySettings.sharedDeviceMode]);

  // Staff workspace inactivity auto-lock timer
  useEffect(() => {
    if (!isStaffMode || privacySettings.autoLockMinutes <= 0) return;

    const timeoutMs = privacySettings.autoLockMinutes * 60 * 1000;
    let timerId = window.setTimeout(lockAfterTimeout, timeoutMs);

    function lockAfterTimeout() {
      setIsStaffMode(false);
      try {
        sessionStorage.removeItem(STAFF_AUTH_KEY);
      } catch {
        // Ignore session storage errors
      }
      setSecurityNotice(
        `Staff workspace locked automatically after ${privacySettings.autoLockMinutes} minutes of inactivity.`
      );
    }

    const resetTimer = () => {
      window.clearTimeout(timerId);
      timerId = window.setTimeout(lockAfterTimeout, timeoutMs);
    };

    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((evt) => window.addEventListener(evt, resetTimer, { passive: true }));

    return () => {
      window.clearTimeout(timerId);
      events.forEach((evt) => window.removeEventListener(evt, resetTimer));
    };
  }, [isStaffMode, privacySettings.autoLockMinutes]);

  // Clean up speech synthesis when unmounting or navigating away while speaking
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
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

  const navigateToPage = (page: ActivePage) => {
    stopVoice();
    setVoiceNotice(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      setVoiceNotice('Voice read-aloud is not supported in this browser.');
      return;
    }

    const summary = getVoiceSummaryForState(activePage, selectedStepId, selectedSubStepIndex);
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(summary);
      utterance.rate = 0.96;
      utterance.onend = () => setIsVoiceActive(false);
      utterance.onerror = () => setIsVoiceActive(false);
      setIsVoiceActive(true);
      setVoiceNotice(null);
      window.speechSynthesis.speak(utterance);
    } catch {
      setIsVoiceActive(false);
      setVoiceNotice('Unable to start voice read-aloud on this device.');
    }
  };

  const handleStaffLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedPartner = resolveStaffPasscodePartner(passcode);
    if (matchedPartner) {
      setIsStaffMode(true);
      setStaffPartner(matchedPartner);
      setSecurityNotice(null);
      try {
        sessionStorage.setItem(STAFF_AUTH_KEY, 'true');
        sessionStorage.setItem(STAFF_PARTNER_KEY, matchedPartner);
      } catch {
        // Ignore session storage errors
      }
      setShowLoginModal(false);
      setPasscode('');
      setLoginError('');
    } else {
      setLoginError('Invalid staff passcode. Pilot passcodes: WEHOPE2026 or HOMEFIRST2026.');
    }
  };

  const handleStaffLogout = () => {
    setIsStaffMode(false);
    try {
      sessionStorage.removeItem(STAFF_AUTH_KEY);
    } catch {
      // Ignore session storage errors
    }
  };

  const toggleStepComplete = (id: number) => {
    setCompletedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleHandoffCheck = (id: string) => {
    setHandoffChecks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleHomefirstCheck = (id: string) => {
    setHomefirstChecks((prev) =>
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
    const emptyProgress: UserProgressData = {
      completedSteps: [],
      checkedPrepItems: [],
      checkedOrderItems: [],
      handoffChecks: [],
      homefirstChecks: [],
    };
    if (isProgressSyncActive) {
      lastSyncedFingerprintRef.current = serializeProgressFingerprint(emptyProgress);
    }
    setCompletedSteps([]);
    setCheckedPrepItems([]);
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
        setSettingsSavedNotice('Local and Firestore cloud progress and notes cleared.');
      } catch {
        setSyncError('Local data cleared, but cloud progress could not be deleted right now.');
      }
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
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

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24">
        {/* Centered Company Brand Logo Masthead */}
        <div className="flex justify-center mb-6">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-[#F5F5F5] border border-[#E2E8F0] shadow-xs flex items-center justify-center">
            <img
              src="/assets/aistudio/download_86e50d4b.jpeg"
              alt="1Step2Home logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-[1.24]"
            />
          </div>
        </div>

        {securityNotice && (
          <div
            role="status"
            className="mb-6 p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FCD34D] text-xs font-medium text-[#78350F] flex items-center justify-between gap-3"
          >
            <span>{securityNotice}</span>
            <button
              type="button"
              onClick={() => setSecurityNotice(null)}
              className="text-xs font-semibold underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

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
              Dismiss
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
            isStaffMode={isStaffMode}
            staffPartner={staffPartner}
            onSelectStaffPartner={setStaffPartner}
            onOpenStaffLogin={(preferredPartner = 'wehope') => {
              setLoginError('');
              setPasscode('');
              setLoginPreferredPartner(preferredPartner);
              setShowLoginModal(true);
            }}
            onStaffLogout={handleStaffLogout}
            staffTab={staffTab}
            onSelectStaffTab={setStaffTab}
            homefirstTab={homefirstTab}
            onSelectHomefirstTab={setHomefirstTab}
            criteria={criteria}
            onChangeCriteria={setCriteria}
            simIndex={simIndex}
            onChangeSimIndex={setSimIndex}
            coachTipsOn={coachTipsOn}
            onToggleCoachTips={() => setCoachTipsOn((prev) => !prev)}
            handoffChecks={handoffChecks}
            onToggleHandoffCheck={toggleHandoffCheck}
            homefirstChecks={homefirstChecks}
            onToggleHomefirstCheck={toggleHomefirstCheck}
            authReady={authReady}
            firebaseUser={firebaseUser}
            progress={currentProgress}
            strictPiiGuard={privacySettings.strictPiiGuard}
            onSignInWithGoogle={handleSignInWithGoogle}
            isSigningIn={isSigningIn}
          />
        )}

        {activePage === 'materials' && (
          <MaterialsView
            checkedOrderItems={checkedOrderItems}
            onToggleOrderItem={toggleOrderItem}
          />
        )}
      </main>

      <PrivacyModal
        isOpen={showPrivacyModal}
        privacySettings={privacySettings}
        isSavingSettings={isSavingSettings}
        settingsSavedNotice={settingsSavedNotice}
        completedStepCount={completedSteps.length}
        prepChecklistCount={checkedPrepItems.length}
        orderChecklistCount={checkedOrderItems.length}
        handoffCheckCount={handoffChecks.length}
        homefirstCheckCount={homefirstChecks.length}
        isStaffMode={isStaffMode}
        authReady={authReady}
        firebaseUser={firebaseUser}
        isSigningIn={isSigningIn}
        syncError={syncError}
        onUpdatePrivacySettings={handleUpdatePrivacySettings}
        onResetPrivacyDefaults={handleResetPrivacyDefaults}
        onSignInWithGoogle={handleSignInWithGoogle}
        onSignOut={handleSignOut}
        onLockStaffMode={handleStaffLogout}
        onClearLocalOnly={handleClearLocalOnly}
        onClearLocalAndCloud={handleClearLocalAndCloud}
        onClose={() => setShowPrivacyModal(false)}
      />

      <StaffLoginModal
        isOpen={showLoginModal}
        preferredPartner={loginPreferredPartner}
        passcode={passcode}
        error={loginError}
        onChangePreferredPartner={(partner) => {
          setLoginPreferredPartner(partner);
          setPasscode('');
          setLoginError('');
        }}
        onChangePasscode={setPasscode}
        onSubmit={handleStaffLogin}
        onClose={() => {
          setShowLoginModal(false);
          setLoginError('');
        }}
      />
    </div>
  );
}
