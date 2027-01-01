export interface HandoutSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  bullets?: string[];
  emphasis?: string;
}

export interface ClientPrepHandoutData {
  eyebrow: string;
  title: string;
  subtitle: string;
  reassuranceLead: string;
  sections: HandoutSection[];
  zeroPiiHeading: string;
  zeroPiiBody: string;
  footerNote: string;
}

export const CLIENT_PREP_HANDOUT: ClientPrepHandoutData = {
  eyebrow: "1Step2Home · Pre-Check-In Client Guide · Santa Clara County (CA-500)",
  title: "Preparing for Your Housing Needs & Priority Check-In",
  subtitle:
    "A plain-language, 1-page guide to help you feel ready (Coordinated Entry / vulnerability assessment prep).",
  reassuranceLead:
    "Take a breath. You do not need to memorize rules or give “perfect” answers. This conversation helps connect you with the housing and support that fit your real life.",
  sections: [
    {
      id: "purpose",
      number: "01",
      title: "It Is About Prioritization—Not a Test or Judgment",
      summary:
        "The Housing Needs & Priority Check-In (Coordinated Entry / vulnerability assessment prep) is not a test you pass or fail, and staff are not judging you or your life story. Santa Clara County uses this check-in to understand how urgent your situation is right now so limited housing resources and support services can be prioritized fairly and matched to your needs."
    },
    {
      id: "substance-use",
      number: "02",
      title: "Substance Use Does Not Disqualify You (Housing First)",
      summary:
        "Answering “yes” to questions about alcohol, drug use, or substance use challenges will not disqualify you from housing or get you judged. Under Housing First, you do not have to be sober or complete treatment before qualifying for housing—sharing openly simply helps staff understand what support might be helpful."
    },
    {
      id: "honesty-dv",
      number: "03",
      title: "Answer Honestly—Do Not Say “Yes” Out of Fear",
      summary:
        "Please answer every question based only on what is actually true for you. Do not feel pressured to say “yes” to domestic violence or other sensitive questions out of worry about how your answers might look or out of fear of being judged. Honest answers ensure you are matched to the right type of housing and support—and if you are experiencing domestic violence, dating violence, sexual assault, or stalking, confidential VAWA protections and safe housing options are available."
    },
    {
      id: "chronic-definition",
      number: "04",
      title: "What “Long-Term or Repeated Time Unhoused” Means (Chronic Homelessness)",
      summary:
        "Hearing the word “chronic” can sound like a medical label, but “chronic homelessness” means Long-term or repeated time unhoused — separate from any medical or disability form (it is not a medical diagnosis by itself). For HUD housing programs, it refers to two separate things together:",
      bullets: [
        "1. Long-term or repeated time unhoused (for example, 12 months in a row, or 4 or more separate times totaling 12 months over the past 3 years), AND",
        "2. A separate qualifying disability (such as a long-term physical, mental health, or substance-use condition) verified on its own form by a qualified professional."
      ]
    }
  ],
  zeroPiiHeading: "Privacy Protection On — Nothing Personal Goes on This Page",
  zeroPiiBody:
    "This handout has no blank spaces for your name, date of birth (DOB), Social Security number (SSN), phone number, or ID numbers. Do not write personal details on this sheet. Your personal records belong only inside official, secure agency systems (such as Santa Clara County’s Bitfocus Clarity HMIS) with authorized staff.",
  footerNote:
    "Independent plain-language educational guide by 1Step2Home · Not an official County of Santa Clara OSH, CA-500, or Clarity HMIS form · No personal data is collected or stored."
};

const FORBIDDEN_PII_PROMPT_PATTERNS = [
  /\bclient\s+name\s*:/i,
  /\bfull\s+name\s*:/i,
  /\bdate\s+of\s+birth\s*:/i,
  /\bdob\s*:/i,
  /\bssn\s*:/i,
  /\bsocial\s+security\s*(?:number|#)?\s*:/i,
  /\bphone\s*(?:number)?\s*:/i,
  /\bhmis\s*id\s*:/i,
  /\bclarity\s*(?:hmis)?\s*id\s*:/i,
  /_{3,}/
];

export function validateHandoutZeroPii(data: ClientPrepHandoutData): {
  isValid: boolean;
  violations: string[];
} {
  const serialized = JSON.stringify(data);
  const violations: string[] = [];

  for (const pattern of FORBIDDEN_PII_PROMPT_PATTERNS) {
    if (pattern.test(serialized)) {
      violations.push(`Matched forbidden PII field pattern: ${pattern.source}`);
    }
  }

  return {
    isValid: violations.length === 0,
    violations
  };
}
