import React, { useEffect, useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { StaffPartner } from '../utils/housingLogic';

interface StaffLoginModalProps {
  isOpen: boolean;
  preferredPartner: StaffPartner;
  passcode: string;
  error: string;
  onChangePreferredPartner: (partner: StaffPartner) => void;
  onChangePasscode: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export function StaffLoginModal({
  isOpen,
  preferredPartner,
  passcode,
  error,
  onChangePreferredPartner,
  onChangePasscode,
  onSubmit,
  onClose,
}: StaffLoginModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isHomeFirst = preferredPartner === 'homefirst';
  const pilotPasscode = isHomeFirst ? 'HOMEFIRST2026' : 'WEHOPE2026';

  return (
    <div
      className="fixed inset-0 z-40 bg-[#18181B]/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="staff-modal-title"
        className="bg-white border border-[#E6E2DA] rounded-2xl max-w-md w-full p-6 shadow-xl space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl bg-[#F5F5F5] border border-[#E6E2DA] overflow-hidden flex items-center justify-center shrink-0">
              {!logoError ? (
                <img
                  src="/assets/aistudio/download_86e50d4b.jpeg"
                  alt="1Step2Home logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain scale-[1.24]"
                />
              ) : (
                <Lock className="w-4 h-4 text-[#0F6E66]" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 id="staff-modal-title" className="font-display text-lg font-semibold text-[#18181B]">
                {isHomeFirst ? 'HomeFirst Partner Workspace' : 'WeHOPE Case Manager Access'}
              </h2>
              <p className="text-xs text-[#57534E]">Internal partner navigation tools</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close staff access dialog"
            className="p-2 rounded-lg text-[#57534E] hover:text-[#18181B] hover:bg-[#F7F5F0] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Partner Selector */}
        <div
          className="grid grid-cols-2 gap-1.5 p-1 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl"
          role="group"
          aria-label="Choose partner workspace"
        >
          <button
            type="button"
            onClick={() => onChangePreferredPartner('wehope')}
            className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              !isHomeFirst
                ? 'bg-[#0F6E66] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            WeHOPE Staff
          </button>
          <button
            type="button"
            onClick={() => onChangePreferredPartner('homefirst')}
            className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              isHomeFirst
                ? 'bg-[#1E3A5F] text-white'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            HomeFirst Partner
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <p className="text-sm text-[#44403C] leading-relaxed">
            {isHomeFirst
              ? 'Enter your HomeFirst passcode to unlock Coordinated Entry triage, the HOPE deposit bridge estimator, and county shelter routing.'
              : 'Enter your staff access passcode to unlock the RentCafé Voucher Unlocker, Portal Simulator, and Security Deposit Bridge.'}
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="staff-passcode-input" className="block text-xs font-semibold text-[#18181B]">
                Partner Passcode
              </label>
              <button
                type="button"
                onClick={() => onChangePasscode(pilotPasscode)}
                className="text-xs font-semibold text-[#0F6E66] hover:underline"
              >
                Use Pilot Passcode ({pilotPasscode})
              </button>
            </div>
            <input
              ref={inputRef}
              id="staff-passcode-input"
              type="password"
              autoComplete="current-password"
              placeholder={`Enter ${pilotPasscode}`}
              value={passcode}
              onChange={(e) => onChangePasscode(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-[#D6D0C4] rounded-lg text-[#18181B] focus:outline-none focus:border-[#0F6E66] focus:ring-2 focus:ring-[#0F6E66]/20"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-[#B91C1C]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-4 py-2 text-sm font-medium text-[#57534E] hover:text-[#18181B] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`min-h-[40px] px-5 py-2 text-sm font-semibold rounded-lg text-white transition-colors ${
                isHomeFirst
                  ? 'bg-[#1E3A5F] hover:bg-[#172D4A]'
                  : 'bg-[#0F6E66] hover:bg-[#0C5A53]'
              }`}
            >
              Unlock Workspace
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
