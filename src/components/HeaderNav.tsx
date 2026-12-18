import { useState } from 'react';
import {
  BookOpen,
  Cloud,
  Compass,
  FolderOpen,
  Home,
  Laptop,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ActivePage } from '../utils/routeHelpers';

interface HeaderNavProps {
  activePage: ActivePage;
  isVoiceActive: boolean;
  isCloudSynced: boolean;
  isSharedDeviceMode: boolean;
  onSelectPage: (page: ActivePage) => void;
  onToggleVoice: () => void;
  onOpenPrivacy: () => void;
}

export function HeaderNav({
  activePage,
  isVoiceActive,
  isCloudSynced,
  isSharedDeviceMode,
  onSelectPage,
  onToggleVoice,
  onOpenPrivacy,
}: HeaderNavProps) {
  const [logoError, setLogoError] = useState(false);
  const { t } = useLanguage();

  const navItems: Array<{
    id: ActivePage;
    label: string;
    activeTextClass: string;
    activeBorderClass: string;
    activeBgClass: string;
    icon: typeof Compass;
  }> = [
    {
      id: 'guide',
      label: t.nav.guide,
      activeTextClass: 'text-[#0F766E]',
      activeBorderClass: 'border-[#0F766E]',
      activeBgClass: 'bg-[#F0FDFA]',
      icon: Compass,
    },
    {
      id: 'scam-shield',
      label: t.nav.scamShield,
      activeTextClass: 'text-[#B45309]',
      activeBorderClass: 'border-[#B45309]',
      activeBgClass: 'bg-[#FFFBEB]',
      icon: ShieldAlert,
    },
    {
      id: 'simulator',
      label: t.nav.simulator,
      activeTextClass: 'text-[#3730A3]',
      activeBorderClass: 'border-[#3730A3]',
      activeBgClass: 'bg-[#EEF2FF]',
      icon: Laptop,
    },
    {
      id: 'advocate',
      label: t.nav.advocate,
      activeTextClass: 'text-[#15803D]',
      activeBorderClass: 'border-[#15803D]',
      activeBgClass: 'bg-[#F0FDF4]',
      icon: BookOpen,
    },
    {
      id: 'materials',
      label: t.nav.materials,
      activeTextClass: 'text-[#334155]',
      activeBorderClass: 'border-[#334155]',
      activeBgClass: 'bg-[#F1F5F9]',
      icon: FolderOpen,
    },
  ];

  const effectiveNavId: ActivePage = activePage === 'step-detail' ? 'guide' : activePage;

  const privacyLabel = isSharedDeviceMode
    ? t.nav.sharedDevice
    : isCloudSynced
      ? t.nav.syncedPrivacy
      : t.nav.privacy;

  return (
    <>
      {/* Persistent Top Header (compact 48px on mobile to keep sticky chrome <= 15%) */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] pt-safe print:hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-12 sm:h-14 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Brand Lockup */}
          <button
            type="button"
            onClick={() => onSelectPage('guide')}
            className="inline-flex items-center gap-1.5 sm:gap-2 font-display font-semibold text-[15px] sm:text-xl tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] active:scale-[0.98] transition-transform"
          >
            <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg overflow-hidden bg-[#F5F5F5] border border-[#E2E8F0] flex items-center justify-center shrink-0">
              {!logoError ? (
                <img
                  src="/assets/aistudio/download_86e50d4b.jpeg"
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain scale-[1.24]"
                />
              ) : (
                <Home className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
              )}
            </span>
            <span>1Step2Home</span>
          </button>

          {/* Right: Voice Toggle & Privacy/Security Settings Button */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={onToggleVoice}
              aria-pressed={isVoiceActive}
              aria-label={isVoiceActive ? t.nav.stopVoice : t.nav.voice}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink sm:shrink-0 active:scale-[0.98] ${
                isVoiceActive
                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                  : 'bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E] hover:bg-[#CCFBF1]'
              }`}
            >
              {isVoiceActive ? (
                <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate max-w-[78px] sm:max-w-none">
                {isVoiceActive ? t.nav.stopVoice : t.nav.voice}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenPrivacy}
              aria-label={privacyLabel}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink sm:shrink-0 active:scale-[0.98] ${
                isSharedDeviceMode
                  ? 'border-[#FCD34D] bg-[#FFFBEB] text-[#92400E] hover:bg-[#FEF3C7]'
                  : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              {isSharedDeviceMode ? (
                <Monitor className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
              ) : isCloudSynced ? (
                <Cloud className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
              )}
              <span className="truncate max-w-[92px] sm:max-w-none">{privacyLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Bottom Thumb Navigation Bar */}
      <nav
        aria-label={t.nav.primaryNavAria}
        className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] pb-safe print:hidden"
      >
        <div className="max-w-4xl mx-auto grid grid-cols-5 items-stretch h-[52px] sm:h-14 px-0.5 sm:px-3">
          {navItems.map((item) => {
            const active = effectiveNavId === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-w-0 min-h-[44px] px-1 sm:px-2.5 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 text-[10px] sm:text-xs font-semibold leading-none tracking-tight sm:tracking-normal whitespace-nowrap border-t-2 transition-[colors,transform] duration-150 active:scale-[0.97] ${
                  active
                    ? `${item.activeBorderClass} ${item.activeTextClass} ${item.activeBgClass}`
                    : 'border-transparent text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
