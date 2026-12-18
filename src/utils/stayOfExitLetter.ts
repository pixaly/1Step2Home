import {
  HomeFirstSiteId,
  downloadAppealLetterPdf,
  downloadAppealLetterTxt,
  formatAppealDate,
  getRecipientBlock,
} from './appealLetter';

export interface HomeFirstStayOfExitFormData {
  program: HomeFirstSiteId;
  fullName: string;
  clientId: string;
  address: string;
  phone: string;
  email: string;
  noticeDate: string;
  exitDate: string;
  appealDate: string;
  stayBasis: string;
}

export const INITIAL_STAY_OF_EXIT_FORM_DATA: HomeFirstStayOfExitFormData = {
  program: 'brc',
  fullName: '',
  clientId: '',
  address: '',
  phone: '',
  email: '',
  noticeDate: '',
  exitDate: '',
  appealDate: '',
  stayBasis: '',
};

export function getStayRecipientBlock(program: HomeFirstSiteId): string {
  return getRecipientBlock(
    program,
    'HomeFirst – Program Manager & Appeals and Grievance Coordinator'
  );
}

export function getStayRequiredFieldCompletion(data: HomeFirstStayOfExitFormData): {
  completed: number;
  total: number;
  missingLabels: string[];
} {
  const checks: Array<{ filled: boolean; label: string }> = [
    { filled: data.fullName.trim().length > 0, label: 'Full Name' },
    { filled: data.address.trim().length > 0, label: 'Shelter / Program Location' },
    { filled: data.phone.trim().length > 0, label: 'Phone Number' },
    { filled: data.noticeDate.trim().length > 0, label: 'Exit Notice Date' },
    { filled: data.exitDate.trim().length > 0, label: 'Scheduled Exit Date' },
    { filled: data.appealDate.trim().length > 0, label: 'Appeal Submission Date' },
    { filled: data.stayBasis.trim().length > 0, label: 'Core Reason for Stay' },
  ];

  const missingLabels = checks.filter((c) => !c.filled).map((c) => c.label);
  return {
    completed: checks.length - missingLabels.length,
    total: checks.length,
    missingLabels,
  };
}

export function buildHomeFirstStayOfExitLetter(
  data: HomeFirstStayOfExitFormData,
  referenceDate: Date = new Date()
): string {
  const today = referenceDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const recipientBlock = getStayRecipientBlock(data.program);

  const fullName = data.fullName.trim() || '[Your Full Name]';
  const address =
    data.address.trim() || '[Current Shelter Site / Room or Bed Number / Program Name]';
  const phone = data.phone.trim() || '[Your Phone Number]';
  const email = data.email.trim() || '[Your Email Address]';
  const clientId = data.clientId.trim();

  const noticeDate = formatAppealDate(data.noticeDate);
  const exitDate = formatAppealDate(data.exitDate);
  const appealDate = formatAppealDate(data.appealDate);
  const rawStayBasis = data.stayBasis.trim().replace(/\.+$/, '');
  const stayBasis =
    rawStayBasis ||
    '[briefly state the core reason—e.g., the decision was based on incomplete information / I did not receive prior written warning / I am requesting a reasonable accommodation]';

  return `${today}

To:
${recipientBlock}

From:
${fullName}
${address}
${phone}
${email}${clientId ? `\nClient / Case ID: ${clientId}` : ''}

Subject: URGENT: Request for Immediate Stay of Program Exit Pending Formal Appeal

Dear Program Manager and Appeals and Grievance Coordinator,

I am writing to formally request an immediate Stay of Exit to maintain my current shelter placement / housing assistance while my formal grievance and hearing request are pending.

1. Notice of Exit & Pending Appeal
• Date of Exit Notice: ${noticeDate}
• Scheduled Exit Date: ${exitDate}
• Date Appeal / Hearing Request Submitted: ${appealDate}

2. Basis for Requesting a Stay of Exit
I have formally appealed the exit decision because ${stayBasis}. Exiting me from the program before my hearing takes place would cause immediate and irreparable harm by forcing me onto the street without due process.

3. Commitment to Program Guidelines
While my appeal is under review, I remain committed to following all standard health, safety, and good-neighbor guidelines of the facility and working cooperatively with staff.

4. Confirmation Requested
Please provide written confirmation as soon as possible—and prior to my scheduled exit date of ${exitDate}—that my exit is placed on hold until a final written decision is issued following my formal hearing.

Thank you for your urgent attention to this request.

Sincerely,

______________________________
${fullName}`;
}

export function downloadStayOfExitLetterTxt(
  letterText: string,
  filename = 'HomeFirst_Stay_of_Exit_Request.txt'
): void {
  downloadAppealLetterTxt(letterText, filename);
}

export function downloadStayOfExitLetterPdf(
  letterText: string,
  filename = 'HomeFirst_Stay_of_Exit_Request.pdf'
): void {
  downloadAppealLetterPdf(letterText, filename);
}
