import React from 'react';
import { ExternalLink } from 'lucide-react';
import { getDisplayDomain, tokenizeOfficialLinks } from '../utils/linkifyText';

export type LinkTone = 'teal' | 'green' | 'amber' | 'navy' | 'indigo' | 'on-dark';

const TONE_CLASSES: Record<LinkTone, string> = {
  teal: 'text-[#0F766E] decoration-[#0F766E]/80 hover:text-[#115E59] hover:decoration-[#115E59] focus-visible:outline-[#0F766E]',
  green:
    'text-[#15803D] decoration-[#15803D]/80 hover:text-[#166534] hover:decoration-[#166534] focus-visible:outline-[#15803D]',
  amber:
    'text-[#92400E] decoration-[#B45309]/85 hover:text-[#78350F] hover:decoration-[#78350F] focus-visible:outline-[#B45309]',
  navy: 'text-[#1E3A5F] decoration-[#1E3A5F]/80 hover:text-[#172D4A] hover:decoration-[#172D4A] focus-visible:outline-[#1E3A5F]',
  indigo:
    'text-[#3730A3] decoration-[#3730A3]/80 hover:text-[#312E81] hover:decoration-[#312E81] focus-visible:outline-[#3730A3]',
  'on-dark':
    'text-white decoration-white/85 hover:text-[#CCFBF1] hover:decoration-[#CCFBF1] focus-visible:outline-white',
};

interface OfficialExternalLinkProps {
  href: string;
  children: React.ReactNode;
  domain?: string;
  tone?: LinkTone;
  className?: string;
}

export function OfficialExternalLink({
  href,
  children,
  domain,
  tone = 'teal',
  className = '',
}: OfficialExternalLinkProps) {
  const verifiedDomain = domain ?? getDisplayDomain(href);
  const labelText = typeof children === 'string' ? children : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      title={`Official site: ${href} (opens in new tab)`}
      aria-label={
        labelText
          ? `${labelText} — official site ${verifiedDomain} (opens in new tab)`
          : undefined
      }
      className={`inline underline decoration-[1.5px] underline-offset-[3px] font-semibold break-words rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
      <ExternalLink
        className="inline-block w-[0.85em] h-[0.85em] ml-0.5 align-[-0.1em] shrink-0"
        aria-hidden="true"
      />
    </a>
  );
}

interface LinkedTextProps {
  text: string;
  tone?: LinkTone;
  linkClassName?: string;
}

export function LinkedText({ text, tone = 'teal', linkClassName }: LinkedTextProps) {
  const segments = tokenizeOfficialLinks(text);

  return (
    <>
      {segments.map((segment, index) =>
        segment.type === 'link' ? (
          <OfficialExternalLink
            key={`${segment.href}-${index}`}
            href={segment.href}
            domain={segment.domain}
            tone={tone}
            className={linkClassName}
          >
            {segment.text}
          </OfficialExternalLink>
        ) : (
          <React.Fragment key={index}>{segment.text}</React.Fragment>
        )
      )}
    </>
  );
}
