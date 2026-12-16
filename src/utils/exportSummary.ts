import { jsPDF } from 'jspdf';
import {
  DEPOSIT_HANDOFF_CHECKLIST,
  HOMEFIRST_HOPE_CHECKLIST,
  SCCHA_HELP_CONTACTS,
  SCCHA_PORTAL_STEPS,
  SCCHA_PREP_CHECKLIST,
  ScchaPortalStep,
  TWENTY_ITEM_APPLICATION_CHECKLIST,
  WEHOPE_LOCATIONS,
} from '../data/housingData';
import { getTranslation } from '../i18n';
import { LanguageCode } from '../i18n/types';
import {
  EligibilityCriteria,
  UnlockedVoucher,
  calculateReadinessProgress,
  computeUnlockedVouchers,
} from './housingLogic';
import { OFFICIAL_URLS } from './linkifyText';

export interface ExportSectionOptions {
  includeSteps: boolean;
  includePrepChecklist: boolean;
  includeApplicationOrder: boolean;
  includePortalSteps: boolean;
  includeBlueprint: boolean;
  includeContacts: boolean;
}

export const DEFAULT_EXPORT_OPTIONS: ExportSectionOptions = {
  includeSteps: true,
  includePrepChecklist: true,
  includeApplicationOrder: true,
  includePortalSteps: true,
  includeBlueprint: true,
  includeContacts: true,
};

export interface BuildExportPacketInput {
  language: LanguageCode;
  completedSteps: number[];
  checkedPrepItems: number[];
  checkedOrderItems: number[];
  handoffChecks: string[];
  homefirstChecks: string[];
  criteria: EligibilityCriteria;
  options?: ExportSectionOptions;
  now?: Date;
}

export interface ReadinessExportPacket {
  generatedAtIso: string;
  generatedDateLabel: string;
  language: LanguageCode;
  languageName: string;
  zeroPiiNotice: string;
  overallCompletion: {
    completedCount: number;
    totalCount: number;
    percent: number;
  };
  stepsSection?: {
    completedCount: number;
    totalCount: number;
    percent: number;
    items: Array<{
      id: number;
      title: string;
      time: string;
      summary: string;
      details: string[];
      completed: boolean;
    }>;
  };
  prepSection?: {
    completedCount: number;
    totalCount: number;
    items: Array<{
      index: number;
      label: string;
      completed: boolean;
    }>;
  };
  applicationOrderSection?: {
    completedCount: number;
    totalCount: number;
    items: Array<{
      order: number;
      phase: string;
      task: string;
      completed: boolean;
    }>;
  };
  portalStepsSection?: ScchaPortalStep[];
  blueprintSection?: {
    criteria: EligibilityCriteria;
    vouchers: UnlockedVoucher[];
  };
  contactsSection?: {
    portalUrl: string;
    websiteUrl: string;
    scchaContacts: typeof SCCHA_HELP_CONTACTS;
    wehopeLocations: typeof WEHOPE_LOCATIONS;
    homefirstHotline: string;
    here4YouHotline: string;
    countyOshHotline: string;
  };
  workshopProgress: {
    rscHandoffDone: number;
    rscHandoffTotal: number;
    homefirstHopeDone: number;
    homefirstHopeTotal: number;
  };
}

export function buildReadinessExportPacket(
  input: BuildExportPacketInput
): ReadinessExportPacket {
  const options = input.options ?? DEFAULT_EXPORT_OPTIONS;
  const now = input.now ?? new Date();
  const bundle = getTranslation(input.language);

  const stepsStats = calculateReadinessProgress(input.completedSteps, bundle.guide.steps.length);
  const completedStepSet = new Set(input.completedSteps);
  const prepSet = new Set(
    input.checkedPrepItems.filter(
      (idx) => Number.isInteger(idx) && idx >= 0 && idx < SCCHA_PREP_CHECKLIST.length
    )
  );
  const orderSet = new Set(
    input.checkedOrderItems.filter(
      (order) =>
        Number.isInteger(order) &&
        order >= 1 &&
        order <= TWENTY_ITEM_APPLICATION_CHECKLIST.length
    )
  );

  const totalChecklistItems =
    bundle.guide.steps.length +
    SCCHA_PREP_CHECKLIST.length +
    TWENTY_ITEM_APPLICATION_CHECKLIST.length;
  const completedChecklistItems = stepsStats.count + prepSet.size + orderSet.size;
  const overallPercent = Math.round((completedChecklistItems / totalChecklistItems) * 100);

  const packet: ReadinessExportPacket = {
    generatedAtIso: now.toISOString(),
    generatedDateLabel: now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }),
    language: input.language,
    languageName: bundle.languageName,
    zeroPiiNotice:
      'Zero-PII Readiness Packet: Contains no client names, Social Security numbers, birth dates, or HMIS IDs.',
    overallCompletion: {
      completedCount: completedChecklistItems,
      totalCount: totalChecklistItems,
      percent: overallPercent,
    },
    workshopProgress: {
      rscHandoffDone: input.handoffChecks.length,
      rscHandoffTotal: DEPOSIT_HANDOFF_CHECKLIST.length,
      homefirstHopeDone: input.homefirstChecks.length,
      homefirstHopeTotal: HOMEFIRST_HOPE_CHECKLIST.length,
    },
  };

  if (options.includeSteps) {
    packet.stepsSection = {
      completedCount: stepsStats.count,
      totalCount: stepsStats.total,
      percent: stepsStats.percent,
      items: bundle.guide.steps.map((step) => ({
        id: step.id,
        title: step.title,
        time: step.time,
        summary: step.summary,
        details: step.details,
        completed: completedStepSet.has(step.id),
      })),
    };
  }

  if (options.includePrepChecklist) {
    packet.prepSection = {
      completedCount: prepSet.size,
      totalCount: SCCHA_PREP_CHECKLIST.length,
      items: SCCHA_PREP_CHECKLIST.map((label, index) => ({
        index,
        label,
        completed: prepSet.has(index),
      })),
    };
  }

  if (options.includeApplicationOrder) {
    packet.applicationOrderSection = {
      completedCount: orderSet.size,
      totalCount: TWENTY_ITEM_APPLICATION_CHECKLIST.length,
      items: TWENTY_ITEM_APPLICATION_CHECKLIST.map((item) => ({
        ...item,
        completed: orderSet.has(item.order),
      })),
    };
  }

  if (options.includePortalSteps) {
    packet.portalStepsSection = SCCHA_PORTAL_STEPS;
  }

  if (options.includeBlueprint) {
    packet.blueprintSection = {
      criteria: input.criteria,
      vouchers: computeUnlockedVouchers(input.criteria),
    };
  }

  if (options.includeContacts) {
    packet.contactsSection = {
      portalUrl: OFFICIAL_URLS.scchaPortal.replace(/\/$/, ''),
      websiteUrl: OFFICIAL_URLS.scchaMain.replace(/\/$/, ''),
      scchaContacts: SCCHA_HELP_CONTACTS,
      wehopeLocations: WEHOPE_LOCATIONS,
      homefirstHotline: '(408) 539-2100',
      here4YouHotline: '(408) 385-2400',
      countyOshHotline: '(408) 278-6400',
    };
  }

  return packet;
}

/**
 * Normalizes typographic punctuation and non-WinAnsi glyphs so jsPDF standard
 * Type1 Helvetica renders cleanly across English, Spanish, and Vietnamese inputs.
 */
export function sanitizePdfText(text: string): string {
  const replacedPunct = text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u2194/g, '<->')
    .replace(/\u2264/g, '<=')
    .replace(/\u00A0/g, ' ');

  // Preserve Latin-1 characters supported by WinAnsi (e.g., Spanish accents),
  // while transliterating characters outside 0x00-0xFF (such as Vietnamese glyphs).
  let out = '';
  for (const ch of replacedPunct) {
    const code = ch.codePointAt(0) ?? 32;
    if (code <= 0xff) {
      out += ch;
    } else if (ch === 'đ') {
      out += 'd';
    } else if (ch === 'Đ') {
      out += 'D';
    } else {
      const stripped = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      out += stripped.replace(/[^\x20-\xFF]/g, '');
    }
  }
  return out;
}

export function downloadReadinessPdf(
  packet: ReadinessExportPacket,
  filename = '1Step2Home-Housing-Readiness-Summary.pdf'
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 52) {
      doc.addPage();
      y = 48;
    }
  };

  const writeWrapped = (
    text: string,
    x: number,
    width: number,
    lineHeight: number,
    fontSize: number,
    color: [number, number, number] = [51, 65, 85],
    fontStyle: 'normal' | 'bold' = 'normal'
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(sanitizePdfText(text), width) as string[];
    ensureSpace(lines.length * lineHeight + 2);
    for (const line of lines) {
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const writeSectionHeading = (title: string, subtitle?: string) => {
    ensureSpace(36);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
    writeWrapped(title, margin, maxWidth, 16, 12.5, [15, 118, 110], 'bold');
    if (subtitle) {
      writeWrapped(subtitle, margin, maxWidth, 13, 9.5, [71, 85, 105], 'normal');
    }
    y += 4;
  };

  // Document Masthead
  doc.setFillColor(15, 118, 110);
  doc.rect(margin, y - 16, maxWidth, 56, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('1Step2Home - Housing Readiness & SCCHA Prep Summary', margin + 14, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 244, 241);
  doc.text(
    sanitizePdfText(
      `Independent Community Housing Guide | Generated ${packet.generatedDateLabel} | Overall Readiness: ${packet.overallCompletion.completedCount}/${packet.overallCompletion.totalCount} (${packet.overallCompletion.percent}%)`
    ),
    margin + 14,
    y + 24
  );
  y += 54;

  // Zero-PII Banner
  doc.setFillColor(240, 253, 250);
  doc.setDrawColor(153, 246, 228);
  doc.rect(margin, y, maxWidth, 24, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 118, 110);
  doc.text(sanitizePdfText(packet.zeroPiiNotice), margin + 10, y + 15);
  y += 34;

  // 1. 4-Step Housing Readiness Checklist
  if (packet.stepsSection) {
    writeSectionHeading(
      `4-Step Housing Readiness Guide (${packet.stepsSection.completedCount}/${packet.stepsSection.totalCount} Complete - ${packet.stepsSection.percent}%)`,
      'Track regional intake milestones from Core Documents through Lease-Up & Move-In Deposit.'
    );
    for (const step of packet.stepsSection.items) {
      ensureSpace(44);
      const statusTag = step.completed ? '[DONE]' : '[OPEN]';
      const titleColor: [number, number, number] = step.completed
        ? [21, 128, 61]
        : [15, 23, 42];
      writeWrapped(
        `${statusTag} ${step.title} (${step.time})`,
        margin,
        maxWidth,
        14,
        10.5,
        titleColor,
        'bold'
      );
      writeWrapped(step.summary, margin + 14, maxWidth - 14, 12.5, 9.2, [51, 65, 85], 'normal');
      for (const detail of step.details) {
        writeWrapped(`- ${detail}`, margin + 18, maxWidth - 18, 12, 8.8, [71, 85, 105], 'normal');
      }
      y += 4;
    }
  }

  // 2. SCCHA Pre-Portal Preparation Checklist
  if (packet.prepSection) {
    writeSectionHeading(
      `SCCHA Pre-Portal Preparation Checklist (${packet.prepSection.completedCount}/${packet.prepSection.totalCount} Ready)`,
      'Have these items organized offline before signing in at portal.scchousingauthority.org.'
    );
    for (const item of packet.prepSection.items) {
      const box = item.completed ? '[X]' : '[ ]';
      writeWrapped(
        `${box} ${item.label}`,
        margin + 4,
        maxWidth - 4,
        13,
        9.5,
        item.completed ? [21, 128, 61] : [15, 23, 42],
        item.completed ? 'bold' : 'normal'
      );
      y += 2;
    }
  }

  // 3. Official SCCHA 6-Step RentCafe Sequence
  if (packet.portalStepsSection) {
    writeSectionHeading(
      'SCCHA RentCafe 6-Step Application Sequence',
      'Always verify scchousingauthority.org and select "I do NOT have a registration code" for new accounts.'
    );
    for (const step of packet.portalStepsSection) {
      ensureSpace(34);
      writeWrapped(
        `0${step.step}. ${step.title}`,
        margin,
        maxWidth,
        13.5,
        10,
        [15, 23, 42],
        'bold'
      );
      writeWrapped(step.detail, margin + 14, maxWidth - 14, 12, 9, [51, 65, 85], 'normal');
      writeWrapped(`Tip: ${step.tip}`, margin + 14, maxWidth - 14, 12, 8.8, [15, 118, 110], 'normal');
      y += 3;
    }
  }

  // 4. Unlocked RentCafe Voucher Blueprint
  if (packet.blueprintSection) {
    writeSectionHeading(
      `SCCHA RentCafe Voucher Selection Blueprint (${packet.blueprintSection.vouchers.length} Pathways Unlocked)`,
      'Register for HCV (Section 8) first, then add PBV property lists and targeted vouchers.'
    );
    packet.blueprintSection.vouchers.forEach((voucher, idx) => {
      ensureSpace(28);
      writeWrapped(
        `${idx + 1}. [${voucher.priority}] ${voucher.code}`,
        margin + 4,
        maxWidth - 4,
        13,
        9.8,
        [15, 23, 42],
        'bold'
      );
      writeWrapped(voucher.reason, margin + 18, maxWidth - 18, 12, 9, [51, 65, 85], 'normal');
      y += 2;
    });
  }

  // 5. Complete 20-Item Application Order
  if (packet.applicationOrderSection) {
    writeSectionHeading(
      `20-Item Application Order (${packet.applicationOrderSection.completedCount}/${packet.applicationOrderSection.totalCount} Complete)`,
      'Follow steps #01 to #20 in sequence from Prep through Lease-Up.'
    );
    for (const item of packet.applicationOrderSection.items) {
      const box = item.completed ? '[X]' : '[ ]';
      const num = String(item.order).padStart(2, '0');
      writeWrapped(
        `${box} #${num} (${item.phase}) - ${item.task}`,
        margin + 4,
        maxWidth - 4,
        12.5,
        9.2,
        item.completed ? [21, 128, 61] : [15, 23, 42],
        item.completed ? 'bold' : 'normal'
      );
      y += 1.5;
    }
  }

  // 6. Verified County Contacts
  if (packet.contactsSection) {
    writeSectionHeading(
      'Verified WeHOPE, HomeFirst & SCCHA Contacts',
      'Official phone numbers and websites for intake, Coordinated Entry, and security deposits.'
    );
    writeWrapped(
      `SCCHA Applicant Portal: ${packet.contactsSection.portalUrl} | Official Website: ${packet.contactsSection.websiteUrl}`,
      margin,
      maxWidth,
      13,
      9.5,
      [15, 23, 42],
      'bold'
    );
    for (const contact of packet.contactsSection.scchaContacts) {
      writeWrapped(`- ${contact.label}: ${contact.value}`, margin + 8, maxWidth - 8, 12.5, 9.2);
    }
    for (const loc of packet.contactsSection.wehopeLocations) {
      writeWrapped(
        `- WeHOPE ${loc.label}: ${loc.address} | ${loc.phone}`,
        margin + 8,
        maxWidth - 8,
        12.5,
        9.2
      );
    }
    writeWrapped(
      `- Santa Clara County OSH (Coordinated Entry): ${packet.contactsSection.countyOshHotline} | Here4You Shelter Hotline: ${packet.contactsSection.here4YouHotline}`,
      margin + 8,
      maxWidth - 8,
      12.5,
      9.2
    );
    writeWrapped(
      `- HomeFirst HOPE & General: ${packet.contactsSection.homefirstHotline} | Free Legal Aid: Law Foundation (408) 280-2424 / Bay Area Legal Aid (800) 551-5554`,
      margin + 8,
      maxWidth - 8,
      12.5,
      9.2
    );
  }

  // Footer page numbers & Zero-PII / Legal Disclaimer on every page
  const totalPages = doc.getNumberOfPages();
  for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
    doc.setPage(pageNum);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 36, pageWidth - margin, pageHeight - 36);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      '1Step2Home Independent Community Guide (Zero-PII) - Informational only, not legal advice or an official agency portal.',
      margin,
      pageHeight - 22
    );
    doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - margin - 52, pageHeight - 22);
  }

  doc.save(filename);
}
