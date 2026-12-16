import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  CloudOff,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  Monitor,
  RotateCcw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  AUTO_LOCK_OPTIONS,
  AutoLockMinutes,
  DEFAULT_PRIVACY_SETTINGS,
  UserPrivacySettings,
  maskEmailAddress,
} from '../utils/firestoreValidation';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { OfficialExternalLink } from './LinkedText';

interface PrivacyModalProps {
  isOpen: boolean;
  privacySettings: UserPrivacySettings;
  isSavingSettings: boolean;
  settingsSavedNotice: string | null;
  completedStepCount: number;
  prepChecklistCount: number;
  orderChecklistCount: number;
  handoffCheckCount: number;
  homefirstCheckCount: number;
  isStaffMode: boolean;
  authReady: boolean;
  firebaseUser: User | null;
  isSigningIn: boolean;
  syncError: string | null;
  onUpdatePrivacySettings: (patch: Partial<UserPrivacySettings>) => void;
  onResetPrivacyDefaults: () => void;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onLockStaffMode: () => void;
  onClearLocalOnly: () => void;
  onClearLocalAndCloud: () => Promise<void>;
  onClose: () => void;
}

interface SettingSwitchProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  icon: typeof ShieldCheck;
  onToggle: () => void;
}

function SettingSwitch({
  id,
  label,
  description,
  checked,
  disabled = false,
  icon: Icon,
  onToggle,
}: SettingSwitchProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5 first:pt-1 last:pb-1">
      <div className="flex items-start gap-3 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <label
            htmlFor={id}
            className="block text-sm font-semibold text-[#0F172A] cursor-pointer"
          >
            {label}
          </label>
          <p className="text-xs text-[#475569] leading-relaxed mt-0.5">{description}</p>
        </div>
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] disabled:opacity-50 ${
          checked
            ? 'bg-[#0F766E] border-[#0F766E]'
            : 'bg-[#E2E8F0] border-[#CBD5E1]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
            checked ? 'translate-x-5.5' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function PrivacyModal({
  isOpen,
  privacySettings,
  isSavingSettings,
  settingsSavedNotice,
  completedStepCount,
  prepChecklistCount,
  orderChecklistCount,
  handoffCheckCount,
  homefirstCheckCount,
  isStaffMode,
  authReady,
  firebaseUser,
  isSigningIn,
  syncError,
  onUpdatePrivacySettings,
  onResetPrivacyDefaults,
  onSignInWithGoogle,
  onSignOut,
  onLockStaffMode,
  onClearLocalOnly,
  onClearLocalAndCloud,
  onClose,
}: PrivacyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmingClear(false);
      return;
    }
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSavedItems =
    completedStepCount +
    prepChecklistCount +
    orderChecklistCount +
    handoffCheckCount +
    homefirstCheckCount;

  const isSignedInVerified = Boolean(firebaseUser && firebaseUser.emailVerified);
  const isActivelySyncing = isSignedInVerified && privacySettings.cloudSyncEnabled;
  const shouldMaskEmail = privacySettings.maskEmailInUi || privacySettings.sharedDeviceMode;
  const displayEmail = firebaseUser?.email
    ? shouldMaskEmail
      ? maskEmailAddress(firebaseUser.email)
      : firebaseUser.email
    : '';

  const isUsingDefaults =
    privacySettings.cloudSyncEnabled === DEFAULT_PRIVACY_SETTINGS.cloudSyncEnabled &&
    privacySettings.sharedDeviceMode === DEFAULT_PRIVACY_SETTINGS.sharedDeviceMode &&
    privacySettings.strictPiiGuard === DEFAULT_PRIVACY_SETTINGS.strictPiiGuard &&
    privacySettings.maskEmailInUi === DEFAULT_PRIVACY_SETTINGS.maskEmailInUi &&
    privacySettings.autoLockMinutes === DEFAULT_PRIVACY_SETTINGS.autoLockMinutes;

  const handleConfirmLocalClear = () => {
    onClearLocalOnly();
    setConfirmingClear(false);
  };

  const handleConfirmCloudClear = async () => {
    setIsClearing(true);
    try {
      await onClearLocalAndCloud();
      setConfirmingClear(false);
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 bg-[#0F172A]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-modal-title"
        className="bg-white border border-[#E2E8F0] rounded-2xl max-w-xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="privacy-modal-title"
                className="font-display text-lg font-semibold text-[#0F172A]"
              >
                Privacy &amp; Security Settings
              </h2>
              <p className="text-xs text-[#475569]">
                Zero-PII safeguards, shared device controls, and Firestore sync
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close privacy and security settings"
            className="p-2 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Save / Sync Feedback */}
        {(settingsSavedNotice || isSavingSettings) && (
          <div
            role="status"
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-xs font-medium text-[#0F766E]"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isSavingSettings ? 'Saving settings to Firestore...' : settingsSavedNotice}</span>
          </div>
        )}

        {/* Interactive Privacy & Security Controls */}
        <section className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Protection Controls
            </h3>
            {!isUsingDefaults && (
              <button
                type="button"
                onClick={onResetPrivacyDefaults}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl px-4 py-2 bg-white">
            <SettingSwitch
              id="setting-strict-pii"
              label="Strict Zero-PII Input Guard"
              description="Blocks personal emails, phone numbers, street addresses, and HMIS/case IDs in AI chats and notes. SSNs, birth dates, and passwords are always blocked."
              checked={privacySettings.strictPiiGuard}
              icon={ShieldCheck}
              onToggle={() =>
                onUpdatePrivacySettings({ strictPiiGuard: !privacySettings.strictPiiGuard })
              }
            />

            <SettingSwitch
              id="setting-shared-device"
              label="Shared / Public Device Mode"
              description="For shelter, library, or caseworker kiosks. Stops saving checklists to browser storage and automatically masks your email address."
              checked={privacySettings.sharedDeviceMode}
              icon={Monitor}
              onToggle={() =>
                onUpdatePrivacySettings({ sharedDeviceMode: !privacySettings.sharedDeviceMode })
              }
            />

            <SettingSwitch
              id="setting-cloud-sync"
              label="Automatic Firestore Cloud Sync"
              description={
                isSignedInVerified
                  ? 'Keep Zero-PII checklists synced automatically across your signed-in devices.'
                  : 'Controls whether checklists sync automatically once you sign in with Google.'
              }
              checked={privacySettings.cloudSyncEnabled}
              icon={privacySettings.cloudSyncEnabled ? Cloud : CloudOff}
              onToggle={() =>
                onUpdatePrivacySettings({ cloudSyncEnabled: !privacySettings.cloudSyncEnabled })
              }
            />

            <SettingSwitch
              id="setting-mask-email"
              label="Mask Account Email on Screen"
              description={
                privacySettings.sharedDeviceMode
                  ? 'Enabled automatically while Shared / Public Device Mode is active.'
                  : 'Displays a masked address (e.g., 1s***@gmail.com) to protect shoulder-surfing privacy.'
              }
              checked={shouldMaskEmail}
              disabled={privacySettings.sharedDeviceMode}
              icon={EyeOff}
              onToggle={() =>
                onUpdatePrivacySettings({ maskEmailInUi: !privacySettings.maskEmailInUi })
              }
            />

            {/* Staff Workspace Inactivity Auto-Lock */}
            <div className="py-3.5 space-y-2.5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center shrink-0 mt-0.5">
                  <Lock className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Staff Workspace Auto-Lock Timer
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed mt-0.5">
                    Automatically locks WeHOPE and HomeFirst partner tools after inactivity.
                  </p>
                </div>
              </div>

              <div
                className="grid grid-cols-4 gap-1.5 pl-11"
                role="group"
                aria-label="Staff workspace auto-lock duration"
              >
                {AUTO_LOCK_OPTIONS.map((minutes: AutoLockMinutes) => {
                  const selected = privacySettings.autoLockMinutes === minutes;
                  return (
                    <button
                      key={minutes}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onUpdatePrivacySettings({ autoLockMinutes: minutes })}
                      className={`min-h-[36px] px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors tabular-nums ${
                        selected
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155] hover:border-[#0F766E]'
                      }`}
                    >
                      {minutes === 0 ? 'Off' : `${minutes} min`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Account & Cloud Sync Card */}
        <section className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              {isActivelySyncing ? (
                <Cloud className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <CloudOff className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isActivelySyncing
                  ? 'Firestore Cloud Sync Active'
                  : isSignedInVerified
                    ? 'Signed In · Cloud Sync Paused'
                    : 'Optional Google Cloud Sync'}
              </span>
            </div>
            {isSignedInVerified && displayEmail && (
              <span className="text-xs font-medium text-[#334155] truncate max-w-[220px]">
                {displayEmail}
              </span>
            )}
          </div>

          <p className="text-xs text-[#334155] leading-relaxed">
            Your privacy settings and checklists are scoped strictly to your verified account. Never
            enter real client names, SSNs, or birth dates—use{' '}
            <OfficialExternalLink
              href={OFFICIAL_URLS.scchaPortal}
              domain="portal.scchousingauthority.org"
            >
              portal.scchousingauthority.org
            </OfficialExternalLink>{' '}
            for official applications.
          </p>

          {syncError && (
            <p
              role="alert"
              className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-2.5"
            >
              {syncError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {isSignedInVerified ? (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#0F766E] bg-white text-[#0F766E] hover:bg-[#CCFBF1]/40 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!authReady || isSigningIn}
                onClick={() => void onSignInWithGoogle()}
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] disabled:opacity-50 transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google to Sync'}</span>
              </button>
            )}

            {isStaffMode && (
              <button
                type="button"
                onClick={onLockStaffMode}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                <span>Lock Staff Workspace Now</span>
              </button>
            )}
          </div>
        </section>

        {/* Saved Data Summary */}
        <section className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-[#0F172A] uppercase tracking-wide">
              {privacySettings.sharedDeviceMode
                ? 'Memory-Only Session Progress'
                : isActivelySyncing
                  ? 'Synced & Local Progress'
                  : 'Saved on This Device'}
            </p>
            <span className="font-semibold text-[#0F766E] tabular-nums">
              {totalSavedItems} items
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[#475569] tabular-nums">
            <span>5-Step Guide: {completedStepCount}</span>
            <span>Prep Checklist: {prepChecklistCount}</span>
            <span>20-Item Order: {orderChecklistCount}</span>
            <span>Deposit Readiness: {handoffCheckCount}</span>
            <span>HomeFirst Packet: {homefirstCheckCount}</span>
          </div>
        </section>

        {/* Footer Actions with Two-Step Clear Confirmation */}
        <div className="space-y-3 pt-1">
          {confirmingClear && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-2.5"
            >
              <p className="text-xs font-semibold text-[#991B1B]">
                Choose which saved checklists and reminders to clear:
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isClearing}
                  onClick={handleConfirmLocalClear}
                  className="min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#FCA5A5] bg-white text-[#B91C1C] hover:bg-[#FEE2E2] disabled:opacity-50 transition-colors"
                >
                  Clear Local Browser Only
                </button>
                {isSignedInVerified && (
                  <button
                    type="button"
                    disabled={isClearing}
                    onClick={() => void handleConfirmCloudClear()}
                    className="min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#B91C1C] text-white hover:bg-[#991B1B] disabled:opacity-50 transition-colors"
                  >
                    {isClearing ? 'Clearing...' : 'Clear Local & Cloud Data'}
                  </button>
                )}
                <button
                  type="button"
                  disabled={isClearing}
                  onClick={() => setConfirmingClear(false)}
                  className="min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={totalSavedItems === 0 && !isSignedInVerified}
              onClick={() => setConfirmingClear((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Saved Data...</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-5 py-2 text-sm font-semibold rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
