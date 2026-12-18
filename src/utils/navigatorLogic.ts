export interface GroundedSource {
  url: string;
  title: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  sources?: GroundedSource[];
}

export function sanitizeGroundedSources(raw: unknown): GroundedSource[] {
  if (!Array.isArray(raw)) return [];
  const byUrl = new Map<string, GroundedSource>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rawUrl = typeof (item as { url?: unknown }).url === 'string' ? (item as { url: string }).url.trim() : '';
    if (!rawUrl) continue;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') continue;
      const normalizedUrl = parsed.toString();
      if (byUrl.has(normalizedUrl)) continue;
      const rawTitle =
        typeof (item as { title?: unknown }).title === 'string'
          ? (item as { title: string }).title.trim()
          : '';
      byUrl.set(normalizedUrl, {
        url: normalizedUrl,
        title: rawTitle || parsed.hostname.replace(/^www\./, ''),
      });
    } catch {
      // Ignore malformed URLs
    }
  }
  return Array.from(byUrl.values()).slice(0, 8);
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
    summary: 'Safety tonight, Here4You shelter hotline, Coordinated Entry, and WeHOPE mobile hygiene.',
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
const EMAIL_PATTERN = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;
const PHONE_PATTERN = /(?<!\d)(?:\+?1[-\s.]?)?(?:\(\d{3}\)|\d{3})[-\s.]\d{3}[-\s.]\d{4}\b/g;
const HMIS_ID_PATTERN = /\b(hmis\s*(?:id|#|number)\s*[:=#]?\s*[a-z0-9-]+|client\s*(?:id|#)\s*[:=#]?\s*[a-z0-9-]+|case\s*(?:id|#|number)\s*[:=#]?\s*[a-z0-9-]+)\b/i;
const STREET_ADDRESS_PATTERN = /\b\d{2,5}\s+[A-Za-z0-9.\s]{2,30}\s+(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Dr|Drive|Ln|Lane|Ct|Court|Way|Pl|Place)\b(?:\s*(?:#|Apt|Unit)\s*[A-Za-z0-9-]+)?/i;

const PUBLIC_OFFICIAL_EMAILS = new Set([
  'ce@homefirstservices.org',
  'info@homefirstservices.org',
  'fairhousing@scchousingauthority.org',
]);
const PUBLIC_OFFICIAL_PHONES = new Set([
  '6503308000',
  '4082786400',
  '4082758770',
  '4089933041',
  '8888277090',
  '4085392100',
  '4083852400',
  '8665425480',
  '4082430222',
  '4087384321',
  '4082802424',
  '8005515554',
]);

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

export function detectExtendedPii(text: string, strict = true): PiiDetectionResult {
  const base = detectSensitivePii(text);
  if (!strict) {
    return base;
  }

  const reasons = [...base.reasons];

  const emailMatches = text.match(EMAIL_PATTERN) ?? [];
  const hasPersonalEmail = emailMatches.some(
    (email) => !PUBLIC_OFFICIAL_EMAILS.has(email.toLowerCase())
  );
  if (hasPersonalEmail) {
    reasons.push('personal email address');
  }

  const phoneMatches = text.match(PHONE_PATTERN) ?? [];
  const hasPersonalPhone = phoneMatches.some((raw) => {
    const digits = raw.replace(/\D/g, '').slice(-10);
    return digits.length === 10 && !PUBLIC_OFFICIAL_PHONES.has(digits);
  });
  if (hasPersonalPhone) {
    reasons.push('personal phone number');
  }

  if (HMIS_ID_PATTERN.test(text)) {
    reasons.push('HMIS or client case ID');
  }

  if (STREET_ADDRESS_PATTERN.test(text)) {
    reasons.push('street address');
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
