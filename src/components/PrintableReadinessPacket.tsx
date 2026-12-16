import { CheckSquare, Square } from 'lucide-react';
import { ReadinessExportPacket } from '../utils/exportSummary';

interface PrintableReadinessPacketProps {
  packet: ReadinessExportPacket;
}

export function PrintableReadinessPacket({ packet }: PrintableReadinessPacketProps) {
  return (
    <div
      id="printable-readiness-packet"
      className="hidden print:block bg-white text-[#0F172A] max-w-4xl mx-auto p-2 space-y-6 text-xs"
    >
      {/* Print Masthead */}
      <header className="border-b-2 border-[#0F766E] pb-4 space-y-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-display text-2xl font-semibold text-[#0F172A]">
            1Step2Home · Housing Readiness &amp; SCCHA Preparation Summary
          </h1>
          <span className="font-mono text-[11px] text-[#475569] tabular-nums">
            {packet.generatedDateLabel}
          </span>
        </div>
        <p className="text-xs text-[#334155]">
          Independent Community Housing Guide · Overall Checklist Readiness:{' '}
          <strong className="text-[#0F766E] tabular-nums">
            {packet.overallCompletion.completedCount}/{packet.overallCompletion.totalCount} (
            {packet.overallCompletion.percent}%)
          </strong>{' '}
          · Language: {packet.languageName}
        </p>
        <p className="text-[11px] font-semibold text-[#0F766E] bg-[#F0FDFA] border border-[#99F6E4] rounded-md px-2.5 py-1.5">
          {packet.zeroPiiNotice}
        </p>
      </header>

      {/* 1. 4-Step Housing Readiness Guide */}
      {packet.stepsSection && (
        <section className="space-y-2.5">
          <div className="flex items-baseline justify-between border-b border-[#CBD5E1] pb-1">
            <h2 className="font-display text-base font-semibold text-[#0F766E]">
              1. 4-Step Housing Readiness Guide
            </h2>
            <span className="font-mono text-[11px] font-semibold tabular-nums">
              {packet.stepsSection.completedCount}/{packet.stepsSection.totalCount} Complete (
              {packet.stepsSection.percent}%)
            </span>
          </div>
          <div className="space-y-2.5">
            {packet.stepsSection.items.map((step) => (
              <div
                key={step.id}
                className="border border-[#E2E8F0] rounded-lg p-3 space-y-1 break-inside-avoid"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-semibold text-sm text-[#0F172A]">
                    {step.completed ? (
                      <CheckSquare className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                    ) : (
                      <Square className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                    )}
                    <span>{step.title}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#475569]">
                    {step.completed ? 'COMPLETE' : 'PENDING'} · {step.time}
                  </span>
                </div>
                <p className="text-[11px] text-[#334155] pl-6">{step.summary}</p>
                <ul className="list-disc pl-10 text-[11px] text-[#475569] space-y-0.5">
                  {step.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. SCCHA Pre-Portal Prep Checklist */}
      {packet.prepSection && (
        <section className="space-y-2 break-inside-avoid">
          <div className="flex items-baseline justify-between border-b border-[#CBD5E1] pb-1">
            <h2 className="font-display text-base font-semibold text-[#0F766E]">
              2. SCCHA Pre-Portal Preparation Checklist
            </h2>
            <span className="font-mono text-[11px] font-semibold tabular-nums">
              {packet.prepSection.completedCount}/{packet.prepSection.totalCount} Ready
            </span>
          </div>
          <ul className="space-y-1.5">
            {packet.prepSection.items.map((item) => (
              <li key={item.index} className="flex items-start gap-2 text-[11px]">
                {item.completed ? (
                  <CheckSquare className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span className={item.completed ? 'font-semibold text-[#0F172A]' : 'text-[#334155]'}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 3. SCCHA RentCafe 6-Step Sequence */}
      {packet.portalStepsSection && (
        <section className="space-y-2 break-inside-avoid">
          <h2 className="font-display text-base font-semibold text-[#0F766E] border-b border-[#CBD5E1] pb-1">
            3. SCCHA RentCafé 6-Step Application Sequence
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {packet.portalStepsSection.map((step) => (
              <div key={step.step} className="border border-[#E2E8F0] rounded-lg p-2.5 space-y-0.5">
                <p className="font-semibold text-[#0F172A]">
                  0{step.step}. {step.title}
                </p>
                <p className="text-[11px] text-[#334155]">{step.detail}</p>
                <p className="text-[10px] text-[#0F766E] font-medium">Tip: {step.tip}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Unlocked Voucher Blueprint */}
      {packet.blueprintSection && (
        <section className="space-y-2 break-inside-avoid">
          <h2 className="font-display text-base font-semibold text-[#0F766E] border-b border-[#CBD5E1] pb-1">
            4. Unlocked SCCHA RentCafé Voucher Blueprint ({packet.blueprintSection.vouchers.length}{' '}
            Options)
          </h2>
          <ol className="space-y-1.5">
            {packet.blueprintSection.vouchers.map((voucher, idx) => (
              <li
                key={voucher.code}
                className="border border-[#E2E8F0] rounded-md px-3 py-1.5 flex items-baseline justify-between gap-3"
              >
                <div>
                  <span className="font-semibold text-[#0F172A]">
                    {idx + 1}. {voucher.code}
                  </span>
                  <span className="text-[11px] text-[#475569] ml-2">— {voucher.reason}</span>
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#0F766E] whitespace-nowrap">
                  {voucher.priority}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 5. Complete 20-Item Application Order */}
      {packet.applicationOrderSection && (
        <section className="space-y-2">
          <div className="flex items-baseline justify-between border-b border-[#CBD5E1] pb-1">
            <h2 className="font-display text-base font-semibold text-[#0F766E]">
              5. Complete 20-Item Application Order
            </h2>
            <span className="font-mono text-[11px] font-semibold tabular-nums">
              {packet.applicationOrderSection.completedCount}/
              {packet.applicationOrderSection.totalCount} Complete
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {packet.applicationOrderSection.items.map((item) => (
              <div
                key={item.order}
                className="flex items-start gap-1.5 border border-[#E2E8F0] rounded-md p-2 break-inside-avoid text-[11px]"
              >
                {item.completed ? (
                  <CheckSquare className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <span className="font-mono font-semibold text-[#0F766E]">
                    #{String(item.order).padStart(2, '0')}
                  </span>{' '}
                  <span className="text-[#475569]">· {item.phase}:</span>{' '}
                  <span className={item.completed ? 'font-semibold text-[#0F172A]' : 'text-[#334155]'}>
                    {item.task}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Verified County Contacts */}
      {packet.contactsSection && (
        <section className="space-y-2 break-inside-avoid">
          <h2 className="font-display text-base font-semibold text-[#0F766E] border-b border-[#CBD5E1] pb-1">
            6. Verified WeHOPE, HomeFirst &amp; SCCHA Contacts
          </h2>
          <div className="grid grid-cols-2 gap-3 text-[11px] border border-[#E2E8F0] rounded-lg p-3">
            <div className="space-y-1">
              <p className="font-semibold text-[#0F172A]">SCCHA Portals &amp; Support</p>
              <p>Portal: {packet.contactsSection.portalUrl}</p>
              <p>Website: {packet.contactsSection.websiteUrl}</p>
              {packet.contactsSection.scchaContacts.map((c) => (
                <p key={c.label}>
                  {c.label}: {c.value}
                </p>
              ))}
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-[#0F172A]">WeHOPE &amp; HomeFirst Partners</p>
              {packet.contactsSection.wehopeLocations.map((loc) => (
                <p key={loc.label}>
                  WeHOPE {loc.label}: {loc.address} · {loc.phone}
                </p>
              ))}
              <p>Santa Clara County OSH (Coordinated Entry): {packet.contactsSection.countyOshHotline}</p>
              <p>Santa Clara County Here4You Shelter Hotline: {packet.contactsSection.here4YouHotline}</p>
              <p>HomeFirst HOPE &amp; General: {packet.contactsSection.homefirstHotline}</p>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-[#CBD5E1] pt-3 text-[10px] text-[#475569] leading-relaxed">
        1Step2Home is an independent community educational guide—not an official government, SCCHA,
        WeHOPE, or HomeFirst intake portal. Program rules, HUD 50% AMI income limits, and housing
        laws (including HUD 24 CFR Part 5 and California AB 12 / Civ. Code § 1950.5) are summarized
        for general information only and do not constitute legal advice. Verify current eligibility
        with SCCHA (408) 275-8770 or consult free legal aid (Law Foundation of Silicon Valley (408)
        280-2424 / Bay Area Legal Aid (800) 551-5554).
      </footer>
    </div>
  );
}
