import { useEffect, useRef } from 'react';
import { Cloud, LogIn, LogOut, ShieldCheck, Trash2, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { OFFICIAL_URLS } from '../utils/linkifyText';
import { OfficialExternalLink } from './LinkedText';

interface PrivacyModalProps {
  isOpen: boolean;
  completedStepCount: number;
  prepChecklistCount: number;
  orderChecklistCount: number;
  handoffCheckCount: number;
  homefirstCheckCount: number;
  authReady: boolean;
  firebaseUser: User | null;
  isSigningIn: boolean;
  syncError: string | null;
  onSignInWithGoogle: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onClearAllLocalData: () => Promise<void>;
  onClose: () => void;
}

export function PrivacyModal({
  isOpen,
  completedStepCount,
  prepChecklistCount,
  orderChecklistCount,
  handoffCheckCount,
  homefirstCheckCount,
  authReady,
  firebaseUser,
  isSigningIn,
  syncError,
  onSignInWithGoogle,
  onSignOut,
  onClearAllLocalData,
  onClose,
}: PrivacyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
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

  const isSyncedUser = Boolean(firebaseUser && firebaseUser.emailVerified);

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
        className="bg-white border border-[#E2E8F0] rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#99F6E4] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#0F766E]" aria-hidden="true" />
            </div>
            <div>
              <h2 id="privacy-modal-title" className="font-display text-lg font-semibold text-[#0F172A]">
                Zero-PII Privacy &amp; Cloud Sync
              </h2>
              <p className="text-xs text-[#475569]">How 1Step2Home protects guest information</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close privacy dialog"
            className="p-2 rounded-lg text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#334155] leading-relaxed">
          <p>
            1Step2Home is designed as a <strong className="font-semibold text-[#0F172A]">Zero-PII</strong>{' '}
            navigator. Never enter real client names, Social Security numbers, birth dates, or HMIS
            IDs into this app—enter sensitive credentials only inside{' '}
            <OfficialExternalLink
              href={OFFICIAL_URLS.scchaPortal}
              domain="portal.scchousingauthority.org"
            >
              portal.scchousingauthority.org
            </OfficialExternalLink>
            .
          </p>
          <p>
            By default, checkmarks stay only in this browser&apos;s local storage. Sign in with
            Google below if you want to sync your Zero-PII checklists and pathway reminders to
            Firestore across devices.
          </p>
        </div>

        {/* Cloud Sync Account Card */}
        <div className="bg-[#F0FDFA] border border-[#99F6E4] rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              <Cloud className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isSyncedUser ? 'Firestore Cloud Sync Active' : 'Optional Cloud Sync'}</span>
            </div>
            {isSyncedUser && firebaseUser?.email && (
              <span className="text-xs text-[#334155] truncate max-w-[200px]">
                {firebaseUser.email}
              </span>
            )}
          </div>

          {syncError && (
            <p role="alert" className="text-xs font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-2.5">
              {syncError}
            </p>
          )}

          {isSyncedUser ? (
            <button
              type="button"
              onClick={() => void onSignOut()}
              className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#0F766E] bg-white text-[#0F766E] hover:bg-[#CCFBF1]/40 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out (Keep Local Copy)</span>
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
        </div>

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 space-y-2 text-xs">
          <p className="font-semibold text-[#0F172A] uppercase tracking-wide">
            {isSyncedUser ? 'Synced & Local Progress' : 'Saved on This Device'} ({totalSavedItems} total items)
          </p>
          <div className="grid grid-cols-2 gap-2 text-[#475569] tabular-nums">
            <span>5-Step Guide: {completedStepCount}</span>
            <span>Prep Checklist: {prepChecklistCount}</span>
            <span>20-Item Order: {orderChecklistCount}</span>
            <span>WeHOPE Handoff: {handoffCheckCount}</span>
            <span>HomeFirst Packet: {homefirstCheckCount}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={totalSavedItems === 0 && !isSyncedUser}
            onClick={() => void onClearAllLocalData()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isSyncedUser ? 'Clear Local & Cloud Data' : 'Clear All Saved Progress'}</span>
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
  );
}
