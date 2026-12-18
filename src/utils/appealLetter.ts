import { jsPDF } from 'jspdf';
import { sanitizePdfText } from './exportSummary';

export type HomeFirstSiteId =
  | 'brc'
  | 'rue-ferrari'
  | 'monterey-bernal'
  | 'mabury'
  | 'felipe'
  | 'cerone'
  | 'via-del-oro'
  | 'sunnyvale-hamlin'
  | 'sunnyvale-acalanes'
  | 'sj-hq'
  | 'other-scc';

/** @deprecated Kept as an alias for backwards compatibility */
export type HomeFirstProgramId = HomeFirstSiteId;

export type HomeFirstSiteGroup = 'San Jose' | 'Sunnyvale' | 'Central Office';

export interface HomeFirstSiteOption {
  value: HomeFirstSiteId;
  group: HomeFirstSiteGroup;
  siteName: string;
  label: string;
  addressLine: string;
  submissionNote: string;
}

export const HOMEFIRST_SITE_OPTIONS: HomeFirstSiteOption[] = [
  {
    value: 'brc',
    group: 'San Jose',
    siteName: 'Boccardo Reception Center (BRC)',
    label: 'San Jose — Boccardo Reception Center (BRC) · 2011 Little Orchard St',
    addressLine: '2011 Little Orchard Street, San Jose, CA 95125',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'rue-ferrari',
    group: 'San Jose',
    siteName: 'Rue Ferrari Emergency Interim Housing (EIH)',
    label: 'San Jose — Rue Ferrari Interim Housing (EIH) · 5898 Rue Ferrari',
    addressLine: '5898 Rue Ferrari, San Jose, CA 95138',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'monterey-bernal',
    group: 'San Jose',
    siteName: 'Monterey & Bernal Emergency Interim Housing (EIH)',
    label: 'San Jose — Monterey & Bernal Interim Housing (EIH) · South San Jose',
    addressLine: 'Monterey Road & Bernal Road, San Jose, CA 95119',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'mabury',
    group: 'San Jose',
    siteName: 'Mabury Bridge Housing Community (BHC)',
    label: 'San Jose — Mabury Bridge Housing (BHC) · 1410 Mabury Rd',
    addressLine: '1410 Mabury Road, San Jose, CA 95133',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'felipe',
    group: 'San Jose',
    siteName: 'Felipe Bridge Housing Community (BHC)',
    label: 'San Jose — Felipe Bridge Housing (BHC) · Felipe Ave',
    addressLine: 'Felipe Avenue, San Jose, CA 95125',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'cerone',
    group: 'San Jose',
    siteName: 'Cerone Interim Housing Community (EIH)',
    label: 'San Jose — Cerone Interim Housing (EIH) · 3950 Zanker Rd',
    addressLine: '3950 Zanker Road, San Jose, CA 95134',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'via-del-oro',
    group: 'San Jose',
    siteName: 'Via del Oro Interim Housing Community (EIH)',
    label: 'San Jose — Via del Oro Interim Housing (EIH) · 6540 Via del Oro',
    addressLine: '6540 Via del Oro, San Jose, CA 95119',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'sunnyvale-hamlin',
    group: 'Sunnyvale',
    siteName: 'Sunnyvale Shelter (Hamlin Court)',
    label: 'Sunnyvale — Sunnyvale Shelter · 999 Hamlin Ct',
    addressLine: '999 Hamlin Court, Sunnyvale, CA 94089',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'sunnyvale-acalanes',
    group: 'Sunnyvale',
    siteName: 'Sunnyvale Family & Transitional Housing Services',
    label: 'Sunnyvale — Sunnyvale Family Services · 183 Acalanes Dr',
    addressLine: '183 Acalanes Drive, Sunnyvale, CA 94086',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'sj-hq',
    group: 'Central Office',
    siteName: 'HomeFirst Administrative Headquarters',
    label: 'San Jose — HomeFirst Administrative HQ · 3150 Almaden Expy, Ste 147',
    addressLine: '3150 Almaden Expressway, Suite 147, San Jose, CA 95118',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
  {
    value: 'other-scc',
    group: 'Central Office',
    siteName: 'HomeFirst Santa Clara County Housing & Shelter Services',
    label: 'Other HomeFirst Site — San Jose / Sunnyvale / Santa Clara County',
    addressLine: '3150 Almaden Expressway, Suite 147, San Jose, CA 95118',
    submissionNote:
      '(Submitted via email to info@homefirstservices.org, Program Site Staff, and Case Manager)',
  },
];

export type AppealNoticeType =
  | 'written notice'
  | 'verbal notice'
  | 'decision'
  | 'informal grievance outcome';

export interface HomeFirstAppealFormData {
  program: HomeFirstSiteId;
  fullName: string;
  clientId: string;
  address: string;
  phone: string;
  email: string;
  noticeType: AppealNoticeType;
  noticeDate: string;
  summary: string;
  reasons: string;
  attachments: string;
  accommodations: string;
  representative: string;
}

export const INITIAL_APPEAL_FORM_DATA: HomeFirstAppealFormData = {
  program: 'brc',
  fullName: '',
  clientId: '',
  address: '',
  phone: '',
  email: '',
  noticeType: 'written notice',
  noticeDate: '',
  summary: '',
  reasons: '',
  attachments: '',
  accommodations: '',
  representative: '',
};

export const HOMEFIRST_SITE_GROUPS: HomeFirstSiteGroup[] = [
  'San Jose',
  'Sunnyvale',
  'Central Office',
];

export const APPEAL_NOTICE_TYPE_OPTIONS: Array<{
  value: AppealNoticeType;
  label: string;
}> = [
  { value: 'written notice', label: 'Written Notice' },
  { value: 'verbal notice', label: 'Verbal Notice' },
  { value: 'decision', label: 'Program Decision' },
  { value: 'informal grievance outcome', label: 'Informal Grievance Outcome' },
];

export function formatAppealDate(dateStr: string): string {
  if (!dateStr) return '[Date]';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return '[Date]';
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
    return '[Date]';
  }
  const dateObj = new Date(year, month - 1, day);
  if (Number.isNaN(dateObj.getTime())) return '[Date]';
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getHomeFirstSiteOption(siteId: HomeFirstSiteId): HomeFirstSiteOption {
  return HOMEFIRST_SITE_OPTIONS.find((opt) => opt.value === siteId) ?? HOMEFIRST_SITE_OPTIONS[0];
}

export function getRecipientBlock(
  program: HomeFirstSiteId,
  recipientTitle = 'HomeFirst – Appeals & Grievance Coordinator'
): string {
  const site = getHomeFirstSiteOption(program);
  return `${recipientTitle}\n${site.siteName}\n${site.addressLine}\n${site.submissionNote}`;
}

export function getRequiredFieldCompletion(data: HomeFirstAppealFormData): {
  completed: number;
  total: number;
  missingLabels: string[];
} {
  const checks: Array<{ filled: boolean; label: string }> = [
    { filled: data.fullName.trim().length > 0, label: 'Full Name' },
    { filled: data.address.trim().length > 0, label: 'Current Address' },
    { filled: data.phone.trim().length > 0, label: 'Phone Number' },
    { filled: data.noticeDate.trim().length > 0, label: 'Date of Notice' },
    { filled: data.summary.trim().length > 0, label: 'Decision Summary' },
    { filled: data.reasons.trim().length > 0, label: 'Reasons for Request' },
  ];

  const missingLabels = checks.filter((c) => !c.filled).map((c) => c.label);
  return {
    completed: checks.length - missingLabels.length,
    total: checks.length,
    missingLabels,
  };
}

export function buildHomeFirstAppealLetter(
  data: HomeFirstAppealFormData,
  referenceDate: Date = new Date()
): string {
  const today = referenceDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const recipientBlock = getRecipientBlock(
    data.program,
    'HomeFirst – Appeals & Grievance Coordinator'
  );

  const fullName = data.fullName.trim() || '[Your Full Name]';
  const address =
    data.address.trim() || '[Your Current Address / Shelter or Program Location]';
  const phone = data.phone.trim() || '[Your Phone Number]';
  const email = data.email.trim() || '[Your Email Address]';
  const clientId = data.clientId.trim();
  const noticeType = data.noticeType;
  const noticeDate = formatAppealDate(data.noticeDate);
  const summary =
    data.summary.trim() ||
    '[Briefly describe the decision—e.g., my housing assistance was reduced/terminated, my program participation was exited, or a requested service was denied.]';

  const rawReasons = data.reasons.trim();
  const formattedReasons = rawReasons
    ? rawReasons
        .split('\n')
        .map((r) => r.trim().replace(/^[•\-*]\s*/, ''))
        .filter((r) => r !== '')
        .map((r) => `• ${r}`)
        .join('\n')
    : '• [Reason 1: e.g., The decision does not account for updated documentation I provided.]\n• [Reason 2: e.g., Specific facts or circumstances were misunderstood or omitted.]';

  const attachments = data.attachments.trim() || 'None at this time.';
  const accommodations = data.accommodations.trim() || 'None.';
  const representative = data.representative.trim() || 'I will represent myself.';

  return `${today}

To:
${recipientBlock}

From:
${fullName}
${address}
${phone}
${email}${clientId ? `\nClient / Case ID: ${clientId}` : ''}

Subject: Formal Written Request for Hearing / Appeal

Dear Appeals and Grievance Coordinator,

I am writing to formally request a hearing regarding the ${noticeType} dated ${noticeDate}.

1. Summary of the Decision Being Appealed
On ${noticeDate}, I received a ${noticeType} stating that ${summary}

2. Reason for Hearing Request
I respectfully disagree with this decision and request a formal hearing for the following reasons:
${formattedReasons}

3. Supporting Information & Accommodations
• Attached Documents: ${attachments}
• Language / Accessibility Needs: ${accommodations}
• Authorized Representative: ${representative}

Please send written confirmation of receipt along with the date, time, and format (in-person, phone, or video) of my scheduled hearing. Thank you for your prompt attention to this matter.

Sincerely,

______________________________
${fullName}`;
}

export function downloadAppealLetterTxt(
  letterText: string,
  filename = 'HomeFirst_Appeal_Request.txt'
): void {
  const blob = new Blob([letterText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadAppealLetterPdf(
  letterText: string,
  filename = 'HomeFirst_Appeal_Request.pdf'
): void {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const marginX = 64;
  const marginTop = 64;
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxWidth = doc.internal.pageSize.getWidth() - marginX * 2;
  const lineHeight = 16;

  doc.setFont('times', 'normal');
  doc.setFontSize(11.5);

  let y = marginTop;
  const paragraphs = letterText.split('\n');

  for (const rawLine of paragraphs) {
    // Normalize bullet character and non-WinAnsi Unicode glyphs for standard PDF Times font compatibility
    const line = sanitizePdfText(rawLine.replace(/^•\s*/, '- '));
    if (line.trim() === '') {
      y += lineHeight * 0.7;
      if (y > pageHeight - marginTop) {
        doc.addPage();
        y = marginTop;
      }
      continue;
    }

    const isBoldHeading =
      line.startsWith('Subject:') ||
      line.startsWith('1. ') ||
      line.startsWith('2. ') ||
      line.startsWith('3. ') ||
      line.startsWith('4. ');
    doc.setFont('times', isBoldHeading ? 'bold' : 'normal');

    const wrapped = doc.splitTextToSize(line, maxWidth) as string[];
    for (const part of wrapped) {
      if (y > pageHeight - marginTop) {
        doc.addPage();
        y = marginTop;
      }
      doc.text(part, marginX, y);
      y += lineHeight;
    }
  }

  doc.save(filename);
}
