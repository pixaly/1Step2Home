export interface TextSegment {
  type: 'text';
  text: string;
}

export interface LinkSegment {
  type: 'link';
  text: string;
  href: string;
  domain: string;
}

export type RichTextSegment = TextSegment | LinkSegment;

interface OfficialLinkRule {
  pattern: string;
  href: string;
  domain: string;
}

export const OFFICIAL_URLS = {
  scchaPortal: 'https://portal.scchousingauthority.org/',
  scchaResidentPortal:
    'https://portal-scchousingauthority.securecafe.com/residentservices/santa-clara-county-live-0/userlogin.aspx',
  scchaMain: 'https://www.scchousingauthority.org/',
  wehope: 'https://wehope.org/',
  homefirst: 'https://www.homefirstservices.org/',
  sccOsh: 'https://osh.santaclaracounty.gov/',
} as const;

const OFFICIAL_LINK_RULES: OfficialLinkRule[] = [
  {
    pattern:
      'https?:\\/\\/portal-scchousingauthority\\.securecafe\\.com[^\\s]*|(?<![@\\w.-])portal-scchousingauthority\\.securecafe\\.com\\b',
    href: OFFICIAL_URLS.scchaResidentPortal,
    domain: 'portal-scchousingauthority.securecafe.com',
  },
  {
    pattern: 'https?:\\/\\/portal\\.scchousingauthority\\.org\\/?|(?<![@\\w.-])portal\\.scchousingauthority\\.org\\b\\/?',
    href: OFFICIAL_URLS.scchaPortal,
    domain: 'portal.scchousingauthority.org',
  },
  {
    pattern: 'https?:\\/\\/(?:www\\.)?scchousingauthority\\.org\\/?|(?<![@\\w.-])(?:www\\.)?scchousingauthority\\.org\\b\\/?',
    href: OFFICIAL_URLS.scchaMain,
    domain: 'www.scchousingauthority.org',
  },
  {
    pattern: 'https?:\\/\\/(?:www\\.)?wehope\\.org\\/?|(?<![@\\w.-])(?:www\\.)?wehope\\.org\\b\\/?',
    href: OFFICIAL_URLS.wehope,
    domain: 'wehope.org',
  },
  {
    pattern: 'https?:\\/\\/(?:www\\.)?homefirstservices\\.org\\/?|(?<![@\\w.-])(?:www\\.)?homefirstservices\\.org\\b\\/?',
    href: OFFICIAL_URLS.homefirst,
    domain: 'www.homefirstservices.org',
  },
  {
    pattern: 'https?:\\/\\/(?:www\\.)?osh\\.santaclaracounty\\.gov\\/?|(?<![@\\w.-])osh\\.santaclaracounty\\.gov\\b\\/?',
    href: OFFICIAL_URLS.sccOsh,
    domain: 'osh.santaclaracounty.gov',
  },
  {
    pattern: 'SCCHA\\s*\\(Santa Clara County Housing Authority\\)',
    href: OFFICIAL_URLS.scchaMain,
    domain: 'www.scchousingauthority.org',
  },
  {
    pattern: 'Santa Clara County Housing Authority\\s*\\(SCCHA\\)',
    href: OFFICIAL_URLS.scchaMain,
    domain: 'www.scchousingauthority.org',
  },
  {
    pattern: '\\bSanta Clara County Office of Supportive Housing\\b',
    href: OFFICIAL_URLS.sccOsh,
    domain: 'osh.santaclaracounty.gov',
  },
  {
    pattern: '\\bSanta Clara County Housing Authority\\b',
    href: OFFICIAL_URLS.scchaMain,
    domain: 'www.scchousingauthority.org',
  },
  {
    pattern: '\\bSCCHA\\b',
    href: OFFICIAL_URLS.scchaMain,
    domain: 'www.scchousingauthority.org',
  },
  {
    pattern: '\\bWeHOPE\\b',
    href: OFFICIAL_URLS.wehope,
    domain: 'wehope.org',
  },
  {
    pattern: '\\bHomeFirst\\b',
    href: OFFICIAL_URLS.homefirst,
    domain: 'www.homefirstservices.org',
  },
];

const COMBINED_REGEX = new RegExp(
  OFFICIAL_LINK_RULES.map((rule, idx) => `(?<g${idx}>${rule.pattern})`).join('|'),
  'g'
);

export function tokenizeOfficialLinks(text: string): RichTextSegment[] {
  if (!text) return [];

  const segments: RichTextSegment[] = [];
  let lastIndex = 0;

  COMBINED_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null = COMBINED_REGEX.exec(text);

  while (match !== null) {
    const start = match.index;
    const matchedText = match[0];

    if (start > lastIndex) {
      segments.push({
        type: 'text',
        text: text.slice(lastIndex, start),
      });
    }

    let matchedRule: OfficialLinkRule | undefined;
    if (match.groups) {
      for (let i = 0; i < OFFICIAL_LINK_RULES.length; i += 1) {
        if (match.groups[`g${i}`] !== undefined) {
          matchedRule = OFFICIAL_LINK_RULES[i];
          break;
        }
      }
    }

    if (matchedRule) {
      segments.push({
        type: 'link',
        text: matchedText,
        href: matchedRule.href,
        domain: matchedRule.domain,
      });
    } else {
      segments.push({
        type: 'text',
        text: matchedText,
      });
    }

    lastIndex = start + matchedText.length;
    match = COMBINED_REGEX.exec(text);
  }

  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      text: text.slice(lastIndex),
    });
  }

  return segments;
}

export function getDisplayDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
