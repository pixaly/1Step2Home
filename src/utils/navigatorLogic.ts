export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface NavigatorPhase {
  phase: 1 | 2 | 3 | 4 | 5;
  shortTitle: string;
  title: string;
  summary: string;
}

export const NAVIGATOR_PHASES: NavigatorPhase[] = [
  {
    phase: 1,
    shortTitle: 'Triage',
    title: 'Urgent Crisis & Immediate Shelter Triage',
    summary: 'Safety tonight, HomeFirst Here4You, Coordinated Entry, and WeHOPE mobile hygiene.',
  },
  {
    phase: 2,
    shortTitle: 'Eligibility',
    title: 'SCCHA Section 8 Income & Baseline Check',
    summary: 'Verify household size (1–14), gross annual income limits ($71,950–$184,950), and 18+ status.',
  },
  {
    phase: 3,
    shortTitle: 'RentCafé',
    title: 'RentCafé Account & Accommodations',
    summary: 'Register at portal.scchousingauthority.org using "I do NOT have a registration code".',
  },
  {
    phase: 4,
    shortTitle: 'HCV → PBV',
    title: 'Local Preference & List Selection Order',
    summary: 'Claim 5-year live/work preference and select HCV FIRST before PBV lottery lists.',
  },
  {
    phase: 5,
    shortTitle: 'Retention',
    title: '6–12 Month Renewal & Deposit Support',
    summary: 'Keep RentCafé active every 6–12 months and connect with HomeFirst HOPE for move-in deposits.',
  },
];

export interface PiiDetectionResult {
  hasPii: boolean;
  reasons: string[];
}

const SSN_PATTERN = /\b\d{3}[-\s]\d{2}[-\s]\d{4}\b|\b\d{9}\b/;
const DOB_PATTERN = /\b(date of birth|dob\s*[:=]|born\s+on\s+\d{1,2}[/-]\d{1,2}[/-]\d{2,4})\b/i;
const PASSWORD_PATTERN = /\b(my\s+password\s+is|password\s*[:=]|passcode\s*[:=]|pin\s+is\s+\d{4,})\b/i;

export function detectSensitivePii(text: string): PiiDetectionResult {
  const reasons: string[] = [];
  if (SSN_PATTERN.test(text)) {
    reasons.push('9-digit number or Social Security Number format');
  }
  if (DOB_PATTERN.test(text)) {
    reasons.push('date of birth');
  }
  if (PASSWORD_PATTERN.test(text)) {
    reasons.push('portal password or PIN');
  }
  return {
    hasPii: reasons.length > 0,
    reasons,
  };
}

export function sanitizeChatMessages(raw: unknown, maxMessages = 24): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (msg): msg is ChatMessage =>
        Boolean(msg) &&
        (msg.role === 'user' || msg.role === 'assistant') &&
        typeof msg.text === 'string' &&
        msg.text.trim().length > 0
    )
    .slice(-maxMessages)
    .map((msg) => ({
      role: msg.role,
      text: msg.text.trim().slice(0, 1500),
    }));
}

export function inferNavigatorPhase(messages: ChatMessage[]): 1 | 2 | 3 | 4 | 5 {
  const assistantMessages = messages.filter((m) => m.role === 'assistant');
  if (assistantMessages.length === 0) return 1;

  const lastText = assistantMessages[assistantMessages.length - 1].text.toLowerCase();

  if (
    lastText.includes('6–12 months') ||
    lastText.includes('6 to 12 months') ||
    lastText.includes('15 business days') ||
    lastText.includes('hope program') ||
    lastText.includes('security deposit')
  ) {
    return 5;
  }

  if (
    lastText.includes('hcv') &&
    (lastText.includes('pbv') ||
      lastText.includes('lottery') ||
      lastText.includes('live/work') ||
      lastText.includes('5-year'))
  ) {
    return 4;
  }

  if (
    lastText.includes('portal.scchousingauthority.org') ||
    lastText.includes('registration code') ||
    lastText.includes('reasonable accommodation') ||
    lastText.includes('ground-floor')
  ) {
    return 3;
  }

  if (
    lastText.includes('71,950') ||
    lastText.includes('184,950') ||
    lastText.includes('gross annual income') ||
    lastText.includes('household size')
  ) {
    return 2;
  }

  return 1;
}
