export interface PublicStep {
  id: number;
  title: string;
  time: string;
  summary: string;
  details: string[];
}

export interface MythRealityItem {
  myth: string;
  reality: string;
}

export interface CesVsSection8Row {
  feature: string;
  ces: string;
  section8: string;
  cesStatus?: 'included' | 'not-included';
  section8Status?: 'included' | 'not-included';
}

export interface SystemWorkItem {
  title: string;
  body: string;
}

export interface WeHopeProgram {
  name: string;
  locations: string;
  desc: string;
}

export interface ScamShieldRule {
  id: number;
  title: string;
  body: string;
  actionNote: string;
}

export interface SimulatorScreen {
  step: number;
  title: string;
  fieldLabel: string;
  sampleValue: string;
  coachTip: string;
  practiceOptions?: string[];
}

export interface PartnerLane {
  stepNumber: string;
  partner: string;
  role: string;
  description: string;
}

export interface DepositChecklistItem {
  id: string;
  label: string;
  note: string;
}

export const PUBLIC_STEPS: PublicStep[] = [
  {
    id: 1,
    title: 'Step 1: Get Core Documents Ready',
    time: '15–30 mins',
    summary: 'Gather your photo ID, Social Security verification, and proof of income or benefits.',
    details: [
      'Government Photo ID (California ID or Driver License). Missing yours? Unhoused residents can ask a WeHOPE case manager or shelter provider for a California DMV No-Fee ID verification form (DL 933).',
      'Social Security Card or official SSA benefit printout.',
      'Proof of Income (SSI/SSDI award letter, pay stubs, GA/CalWORKs, or a signed Zero-Income Certification).',
    ],
  },
  {
    id: 2,
    title: 'Step 2: Unlock Every RentCafé Option',
    time: '20 mins',
    summary: 'Apply on SCCHA RentCafé for HCV and PBV lists, and check partner-referred special voucher programs.',
    details: [
      'Do not stop at the standard Section 8 (HCV) box—also select Project-Based Vouchers (PBV) and the 5-year Santa Clara County Live/Work Preference.',
      'Ask a case manager to screen you for agency-referred Special Purpose Vouchers (Mainstream, HUD-VASH via the VA, or FUP/FYI via DFCS), which use partner referrals rather than the open RentCafé lottery.',
    ],
  },
  {
    id: 3,
    title: 'Step 3: Renew Every 6 Months',
    time: '5 mins',
    summary: 'Log into your housing portal and update your contact info every 6 months so your application stays active.',
    details: [
      'If your phone number or shelter site changes, update your profile immediately so you never miss a match letter.',
      'Use a permanent personal email address rather than a temporary site email.',
    ],
  },
  {
    id: 4,
    title: 'Step 4: Lease-Up & Move-In Deposit',
    time: '1–2 weeks',
    summary: 'Once matched to a unit, pair your voucher with security deposit assistance.',
    details: [
      'While WeHOPE provides temporary placement and navigation, partners like HomeFirst assist specifically with security deposits once you have a unit match.',
      'Bring your match letter to your case manager right away to start your deposit request.',
    ],
  },
];

export interface CoordinatedEntrySubSection {
  id: string;
  label: string;
  title: string;
  readTime: string;
  summary: string;
  bullets: string[];
  actionTip: string;
}

export interface CoordinatedEntryGuideContent {
  eyebrow: string;
  title: string;
  time: string;
  summary: string;
  details: string[];
  subSections: CoordinatedEntrySubSection[];
  actionTipHeading: string;
  directContactsHeading: string;
  homefirstCeLabel: string;
  wehopeEpaLabel: string;
  wehopeSjLabel: string;
  jumpFromGuideHint: string;
  jumpFromGuideBtn: string;
}

export const COORDINATED_ENTRY_GUIDE_EN: CoordinatedEntryGuideContent = {
  eyebrow: 'Regional Housing Pool · Unhoused & Crisis Pathway',
  title: 'Connect to Coordinated Entry',
  time: '45 mins',
  summary:
    'Permanent housing placements in Santa Clara & San Mateo counties start with a local Coordinated Entry assessment.',
  details: [
    'Being in a shelter or safe parking site keeps you safe, but does not automatically place you on a permanent housing list.',
    'Complete a Coordinated Entry (VI-SPDAT / HMIS) assessment through WeHOPE or a county access point to enter the regional housing pool.',
  ],
  subSections: [
    {
      id: 'ce-assessment',
      label: 'Part 01',
      title: 'Coordinated Entry Assessment (VI-SPDAT / HMIS)',
      readTime: '4 min read',
      summary: 'Enter the regional Santa Clara & San Mateo County permanent housing pool.',
      bullets: [
        'Ask a WeHOPE case manager or county access point to complete or update your Coordinated Entry assessment.',
        'Confirm your contact phone, shelter site, and emergency backup contact are current inside HMIS.',
      ],
      actionTip:
        'If you are unhoused, fleeing domestic violence, or a transition-age youth (18–24), request a Coordinated Entry referral right away.',
    },
    {
      id: 'live-work-preference',
      label: 'Part 02',
      title: 'Claiming Your 5-Year Live/Work Preference',
      readTime: '2 min read',
      summary: 'Verify history of living or working in Santa Clara County for priority consideration.',
      bullets: [
        'Anyone can apply to SCCHA, but households who lived or worked in Santa Clara County within the past 5 years qualify for local lottery priority.',
        'Gather simple proof such as shelter verification letters, mail, pay stubs, or school/clinic records if selected later.',
      ],
      actionTip:
        'Check the Santa Clara County Live/Work Preference box during your RentCafé intake if anyone in your household qualifies.',
    },
  ],
  actionTipHeading: 'Action Tip',
  directContactsHeading: 'Request a Coordinated Entry Assessment',
  homefirstCeLabel: 'HomeFirst Santa Clara County',
  wehopeEpaLabel: 'WeHOPE East Palo Alto',
  wehopeSjLabel: 'Santa Clara County OSH',
  jumpFromGuideHint:
    'Ready to complete a VI-SPDAT / HMIS assessment or verify your 5-year Santa Clara County Live/Work Preference?',
  jumpFromGuideBtn: 'Open Connect to Coordinated Entry Guide',
};

export const MYTHS_VS_REALITY: MythRealityItem[] = [
  {
    myth: '“Being in a shelter or safe parking site automatically puts me in line for an apartment.”',
    reality:
      'Temporary placement gives you stability, but you only enter the permanent housing pool when you actively complete Coordinated Entry and enroll in SCCHA RentCafé.',
  },
  {
    myth: '“One agency handles shelter, monthly rent, and security deposits all together.”',
    reality:
      'Each partner has a specific lane: WeHOPE provides temporary placement and navigation, SCCHA issues monthly vouchers, and partners like HomeFirst cover security deposits.',
  },
  {
    myth: '“Checking one box on RentCafé enters me for every housing program.”',
    reality:
      'On SCCHA RentCafé, register for HCV first and add PBV lists plus the 5-year Live/Work Preference—and ask a case manager about partner-referred vouchers (Mainstream, HUD-VASH, FUP/FYI) so you do not miss faster pathways.',
  },
];

export const CES_VS_SECTION8_ROWS: CesVsSection8Row[] = [
  {
    feature: 'Primary Purpose',
    ces: 'Matches unhoused residents to supportive housing and shelters',
    section8: 'Helps low-income households afford private market rent',
  },
  {
    feature: 'Managing Agency',
    ces: 'Santa Clara County Office of Supportive Housing',
    section8: 'Santa Clara County Housing Authority (SCCHA)',
  },
  {
    feature: 'Eligibility',
    ces: 'Must be unhoused or fleeing domestic violence',
    section8: 'Must meet low-income limits (housing status not required)',
  },
  {
    feature: 'Selection Method',
    ces: 'Vulnerability score (highest need prioritized first)',
    section8: 'Random lottery from online interest lists',
  },
  {
    feature: 'Support Services',
    ces: 'Included (often pairs housing with case management)',
    section8: 'Not included (provides rental payment assistance only)',
    cesStatus: 'included',
    section8Status: 'not-included',
  },
];

export const CES_VS_SECTION8_HOW_IT_WORKS: SystemWorkItem[] = [
  {
    title: 'Coordinated Entry System (CES)',
    body: 'CES acts as a central front door for homelessness services in Santa Clara County. After you complete a vulnerability assessment (VI-SPDAT) at a local access point, your name goes onto the Community Queue. When a spot opens in a Permanent Supportive Housing building, Rapid Rehousing program, or shelter, the system matches the person with the highest vulnerability score and specific eligibility fit.',
  },
  {
    title: 'Section 8 Vouchers',
    body: 'Officially called Housing Choice Vouchers (HCV) or Project-Based Vouchers (PBV), Section 8 is a long-term federal rental subsidy where households generally pay around 30% of adjusted monthly income toward rent (subject to SCCHA payment standards and minimum rent rules) and SCCHA pays the remainder. You do not have to be unhoused to qualify. Because demand is high, SCCHA selects applicants by random computer lottery from its Applicant Portal.',
  },
  {
    title: 'How they overlap',
    body: 'Sometimes, a supportive housing unit matched through CES is funded by a special SCCHA voucher (such as a Mainstream or VASH voucher). In those cases, CES handles the referral based on your need, and SCCHA steps in afterward to process the voucher paperwork—meaning you do not have to win the general Section 8 lottery to receive it.',
  },
];

export const SCAM_SHIELD_RULES: ScamShieldRule[] = [
  {
    id: 1,
    title: 'Never Pay Waitlist or Application Fees',
    body: 'Nobody can charge you cash, gift cards, wire transfers, or Venmo/Zelle payments to join or jump a housing waitlist.',
    actionNote: 'Official WeHOPE navigation, Coordinated Entry, and SCCHA RentCafé lists are always 100% free.',
  },
  {
    id: 2,
    title: 'Guard Your SSN and Portal Passwords',
    body: 'Never text your Social Security Number, benefit letters, or RentCafé login password to unknown phone numbers or social media accounts.',
    actionNote: 'Only share verification documents in person or through verified WeHOPE / county case manager channels.',
  },
  {
    id: 3,
    title: 'Verify Official Housing Authority Portals',
    body: 'Lookalike websites often imitate county housing portals to harvest personal data or charge bogus processing fees.',
    actionNote: 'Only log in through official housing authority links provided directly by your case manager.',
  },
];

export const WEHOPE_PROGRAMS: WeHopeProgram[] = [
  {
    name: 'Emergency & Transitional Shelters',
    locations: 'East Palo Alto (1854 Bay Rd) · Coast House (Half Moon Bay) · The Monarch Site (SF)',
    desc: '24-hour supportive beds, hot meals, laundry, medical access, and dedicated housing navigation.',
  },
  {
    name: 'Vehicle & RV Safe Parking',
    locations: 'East Palo Alto · Berryessa Safe RV Parking (San Jose)',
    desc: 'Safe overnight parking with restrooms, showers, meals, and on-site case management.',
  },
  {
    name: 'Dignity on Wheels (Mobile Hygiene)',
    locations: 'Santa Clara & San Mateo Counties',
    desc: 'Free mobile showers, restrooms, and laundry services bringing health and dignity to unhoused neighbors.',
  },
  {
    name: 'HOPE Jobs & Dignity @ Work',
    locations: 'Bay Area Regional Training',
    desc: 'Industry-certified job training, life skills, and re-entry employment pathways to sustain housing.',
  },
];

export const WEHOPE_LOCATIONS = [
  {
    label: 'East Palo Alto Headquarters & Shelter',
    address: '1854 Bay Rd, East Palo Alto, CA 94303',
    phone: '(650) 330-8000',
    tel: 'tel:+16503308000',
  },
  {
    label: 'WeHOPE at Berryessa (San Jose Safe RV Parking)',
    address: '1300 Berryessa Rd, San Jose, CA 95133',
    phone: '(650) 330-8000 · Dial 211 for 24/7 referrals',
    tel: 'tel:+16503308000',
  },
];

export const SIMULATOR_SCREENS: SimulatorScreen[] = [
  {
    step: 1,
    title: 'Account & Contact Setup',
    fieldLabel: 'Primary Contact Email & Backup Phone',
    sampleValue: 'jordan.rivera.sj@gmail.com | (408) 555-0194',
    coachTip:
      'Always use a personal email the guest controls long-term—never a temporary shelter address—and add the WeHOPE case manager as an alternate contact.',
  },
  {
    step: 2,
    title: 'Local & Residency Preferences',
    fieldLabel: 'Santa Clara County Live/Work Preference',
    sampleValue: 'Checked: Currently lives or works in Santa Clara County',
    coachTip:
      'Guests often skip this box! Selecting Local Preference significantly improves priority on SCCHA interest lists.',
  },
  {
    step: 3,
    title: 'Voucher Interest Lists & Referral Programs',
    fieldLabel: 'Selected Interest Lists & Partner Referral Pathways',
    sampleValue: 'Housing Choice Voucher (HCV) + Project-Based Vouchers (PBV)',
    coachTip:
      'On SCCHA RentCafé, select HCV first and add PBV property lists—PBV units are tied to specific developments and often move faster. Special Purpose Vouchers (Mainstream, HUD-VASH via VA, FUP/FYI via DFCS) require partner agency referrals rather than open self-registration.',
    practiceOptions: [
      'Housing Choice Voucher (HCV / Section 8) — RentCafé List',
      'Project-Based Vouchers (PBV) — RentCafé Lists',
      'Mainstream Vouchers (18–61 w/ Disability) — Partner Referral',
      'HUD-VASH (Veterans) — VA Referral',
      'FUP / FYI (Foster Youth 18–24) — DFCS Referral',
    ],
  },
  {
    step: 4,
    title: '6-Month Active Renewal Confirmation',
    fieldLabel: 'Active Pool Maintenance Agreement',
    sampleValue: 'Confirmed: Calendar reminder set for 180-day portal check-in',
    coachTip:
      'Set a phone alarm or HMIS case note 5 months out so the guest logs in before their profile expires.',
  },
];

export const PARTNER_LANES: PartnerLane[] = [
  {
    stepNumber: '01',
    partner: 'WeHOPE',
    role: 'Temporary Placement & Navigation',
    description:
      'Stabilizes guests in shelter or safe parking, completes Coordinated Entry, gathers IDs and income proof, and unlocks all SCCHA RentCafé vouchers.',
  },
  {
    stepNumber: '02',
    partner: 'SCCHA / Housing Authorities',
    role: 'Ongoing Rental Subsidy',
    description:
      'Issues the ongoing monthly voucher (HCV, PBV, Mainstream, HUD-VASH) once pulled from the interest list or Coordinated Entry pool.',
  },
  {
    stepNumber: '03',
    partner: 'HomeFirst & Move-In Partners',
    role: 'Security Deposits',
    description:
      'Partners like HomeFirst assist specifically with security deposits once the guest has a verified voucher and unit match.',
  },
];

export const DEPOSIT_HANDOFF_CHECKLIST: DepositChecklistItem[] = [
  {
    id: 'match-letter',
    label: 'Official voucher or unit match letter verified',
    note: 'Confirm unit address, move-in date, and monthly rent share.',
  },
  {
    id: 'landlord-w9',
    label: 'Landlord W-9 & rent reasonableness packet ready',
    note: 'Required before deposit partner funds can be disbursed.',
  },
];

export interface ScchaPortalStep {
  step: number;
  title: string;
  detail: string;
  tip: string;
}

export const SCCHA_INCOME_LIMITS: Record<number, number> = {
  1: 71950,
  2: 82200,
  3: 92500,
  4: 102750,
  5: 111000,
  6: 119200,
  7: 127450,
  8: 135650,
  9: 143850,
  10: 152100,
  11: 160300,
  12: 168550,
  13: 176750,
  14: 184950,
};

export const SCCHA_PORTAL_STEPS: ScchaPortalStep[] = [
  {
    step: 1,
    title: 'Create Your RentCafé Account',
    detail:
      'Go to portal.scchousingauthority.org. When asked for a letter or registration code, select "I do NOT have a registration code" to create a new applicant account.',
    tip: 'Use an email address you check regularly—SCCHA sends critical lottery and verification notices there.',
  },
  {
    step: 2,
    title: 'Choose Language & Contact Info',
    detail:
      'Select your preferred language (English, Spanish, or Vietnamese) and enter your primary phone number and mailing address.',
    tip: 'If you do not have a permanent mailing address, use a trusted shelter, service center, or family address.',
  },
  {
    step: 3,
    title: 'Household Members & Gross Annual Income',
    detail:
      'List everyone living in the household (related or unrelated) and enter total gross annual income before taxes.',
    tip: 'Do NOT store SSNs or birth dates in this helper app—enter them directly inside the official SCCHA portal.',
  },
  {
    step: 4,
    title: 'Accessibility & Special Circumstances',
    detail:
      'Indicate if anyone in the household needs reasonable accommodations (ground-floor unit, hearing/visual accessibility, or live-in aide).',
    tip: 'Documenting accessibility needs early helps match you to appropriate units later.',
  },
  {
    step: 5,
    title: 'Claim Local Live/Work Preference',
    detail:
      'Confirm whether anyone in your household has lived or worked in Santa Clara County within the last 5 years.',
    tip: 'Anyone can apply, but claiming the 5-year live/work preference gives priority in the lottery pool.',
  },
  {
    step: 6,
    title: 'Select Interest Lists (HCV First!)',
    detail:
      'Register for the Housing Choice Voucher (HCV) interest list first, then select any Project-Based Voucher (PBV) property lists you want.',
    tip: 'SCCHA selects applicants via a random computer lottery—there is no numbered waiting list position.',
  },
];

export const SCCHA_PREP_CHECKLIST: string[] = [
  'Primary email address and password written down safely',
  'Gross annual income figures (before taxes) for all household members',
  'Full legal names, dates of birth, and SSNs (ready on paper for the official portal)',
  'Proof/history of living or working in Santa Clara County in the last 5 years',
  'List of any disability or accessibility accommodation needs',
];

export const SCCHA_HELP_CONTACTS = [
  {
    label: 'SCCHA Customer Service',
    value: '(408) 275-8770',
    href: 'tel:4082758770',
  },
  {
    label: 'TDD Line',
    value: '(408) 993-3041',
    href: 'tel:4089933041',
  },
  {
    label: 'Accommodations Email',
    value: 'fairhousing@scchousingauthority.org',
    href: 'mailto:fairhousing@scchousingauthority.org',
  },
];

export interface SubStepItem {
  id: string;
  stepId: number;
  subLabel: string;
  title: string;
  readTime: string;
  summary: string;
  bullets: string[];
  actionTip: string;
}

export const STEP_SUB_STEPS: SubStepItem[] = [
  {
    id: '1.1',
    stepId: 1,
    subLabel: 'Step 1.1',
    title: 'Four Core Truths About the Interest List',
    readTime: '3 min read',
    summary:
      'Understand how Santa Clara County housing lists actually work before filling out forms.',
    bullets: [
      'Truth 1 — Temporary shelter or safe parking keeps you safe, but does NOT automatically put you on permanent housing lists.',
      'Truth 2 — SCCHA selects Section 8 / HCV applicants through a random computer lottery, not a numbered first-come line.',
      'Truth 3 — Selecting only one box limits your options; on RentCafé unlock HCV, PBV, and Local Preference, and ask a case manager about partner-referred vouchers (Mainstream, HUD-VASH, FUP/FYI).',
      'Truth 4 — Each agency has a specific lane: WeHOPE handles temporary placement & navigation, SCCHA issues ongoing rental vouchers, and partners like HomeFirst cover security deposits.',
    ],
    actionTip:
      'Write down your permanent personal email and backup phone number before opening any portal.',
  },
  {
    id: '1.2',
    stepId: 1,
    subLabel: 'Step 1.2',
    title: 'Core Documents Readiness Checklist',
    readTime: '4 min read',
    summary: 'Assemble your photo ID, Social Security verification, and proof of income or benefits.',
    bullets: [
      'Government Photo ID (California ID or Driver License). Missing yours? Unhoused residents can ask a WeHOPE case manager for a California DMV No-Fee ID verification form (DL 933).',
      'Social Security Card or official SSA benefit verification letter (keep paper copies for the official portal only).',
      'Proof of Gross Annual Income before taxes (SSI/SSDI award letter, pay stubs, GA/CalWORKs, or SCCHA Zero-Income Certification).',
    ],
    actionTip:
      'Never upload or type SSNs or birth dates into unofficial helper tools—save them strictly for portal.scchousingauthority.org.',
  },
  {
    id: '2.1',
    stepId: 2,
    subLabel: 'Step 2.1',
    title: 'RentCafé Account Setup & "No Registration Code" Rule',
    readTime: '3 min read',
    summary: 'Create your official SCCHA applicant account safely at portal.scchousingauthority.org.',
    bullets: [
      'When asked for a letter or registration code, select "I do NOT have a registration code" to create a new applicant profile.',
      'Choose your preferred language (English, Spanish, or Vietnamese) and enter a personal email you check regularly.',
    ],
    actionTip:
      'Save your RentCafé username and password on paper or in a secure personal password manager—never share it over text.',
  },
  {
    id: '2.2',
    stepId: 2,
    subLabel: 'Step 2.2',
    title: 'Unlock Every Eligible Voucher (HCV First!)',
    readTime: '4 min read',
    summary: 'Register for Housing Choice Voucher (HCV) first, then add PBV and targeted programs.',
    bullets: [
      'Register for the Housing Choice Voucher (HCV / Section 8) interest list FIRST before selecting Project-Based Voucher (PBV) property lists.',
      'Ask a case manager to screen for agency-referred Special Purpose Vouchers: Mainstream (18–61 with disability), HUD-VASH (Veterans via the VA), and FUP/FYI (Foster Youth 18–24 via DFCS).',
      'List any disability or reasonable accommodation needs (ground-floor unit, visual/hearing access, or live-in aide) during intake.',
    ],
    actionTip:
      'PBV units are tied to specific supportive developments and frequently move faster than general tenant-based HCV.',
  },
  {
    id: '3.1',
    stepId: 3,
    subLabel: 'Step 3.1',
    title: '6-to-12 Month Active Renewal Habit',
    readTime: '2 min read',
    summary: 'Keep your RentCafé profile active so you are never dropped from interest lists.',
    bullets: [
      'Log into your SCCHA RentCafé portal every 6 to 12 months to confirm your continued interest.',
      'Set a recurring calendar alarm every 180 days or ask your case manager to add an HMIS check-in note.',
    ],
    actionTip:
      'Inactive profiles risk removal from the lottery pool even if your housing situation has not changed.',
  },
  {
    id: '3.2',
    stepId: 3,
    subLabel: 'Step 3.2',
    title: '15-Business-Day Update Rule & Contact Changes',
    readTime: '2 min read',
    summary: 'Report phone, email, mailing address, or household income changes promptly.',
    bullets: [
      'Update your email, phone number, or shelter mailing address in RentCafé immediately if anything changes.',
      'Once leased with an active voucher, SCCHA requires written updates via the Tenant Portal within 15 business days of any household or income change.',
    ],
    actionTip:
      'Missed selection letters or emails are one of the most common reasons applicants lose a housing match.',
  },
  {
    id: '4.1',
    stepId: 4,
    subLabel: 'Step 4.1',
    title: 'Unit Match & Landlord Packet Readiness',
    readTime: '3 min read',
    summary: 'Move quickly when your voucher or unit match letter arrives.',
    bullets: [
      'Bring your official voucher briefing or unit match letter to your WeHOPE case manager immediately.',
      'Confirm unit address, move-in date, monthly tenant share, and landlord W-9 / rent reasonableness documents.',
    ],
    actionTip:
      'Having your ID and income packet already organized cuts days off the lease-up timeline.',
  },
  {
    id: '4.2',
    stepId: 4,
    subLabel: 'Step 4.2',
    title: 'Security Deposit Assistance Partners',
    readTime: '3 min read',
    summary: 'Bridge your monthly voucher with move-in security deposit assistance.',
    bullets: [
      'While WeHOPE provides temporary placement and navigation and SCCHA pays monthly rental subsidies, partners like HomeFirst cover security deposits.',
      'Submit your deposit assistance request as soon as your landlord packet and unit match letter are verified.',
    ],
    actionTip:
      'Never sign a deposit payment plan with an unverified third party—verify deposit checks directly with the housing agency or landlord.',
  },
];

export const SCAM_VERIFICATION_CHECKLIST: string[] = [
  'Domain check: Official SCCHA portal links end in scchousingauthority.org (never .com or random shortened links).',
  'Zero-fee check: No one is charging application fees, processing fees, gift cards, or Zelle/Venmo deposits.',
  'Channel check: Sensitive SSNs and birth dates are entered ONLY inside portal.scchousingauthority.org—never texted or emailed.',
  'Caseworker check: Any urgent message claiming you won a unit is verified by calling SCCHA (408) 275-8770 or your WeHOPE office.',
];

export interface AdvocateSupportResource {
  name: string;
  category: 'Navigation & Shelter' | 'Coordinated Entry & Deposits' | 'Legal Aid & Fair Housing' | 'Housing Authority';
  phone: string;
  tel: string;
  website?: string;
  notes: string;
}

export const SCC_ADVOCATE_DIRECTORY: AdvocateSupportResource[] = [
  {
    name: 'WeHOPE — East Palo Alto & Berryessa (San Jose)',
    category: 'Navigation & Shelter',
    phone: '(650) 330-8000 · Dial 211 (24/7)',
    tel: 'tel:+16503308000',
    website: 'https://wehope.org/',
    notes: 'Temporary shelter (1854 Bay Rd, East Palo Alto), Berryessa Safe RV Parking, DMV No-Fee ID verification (DL 933), and 1-on-1 RentCafé navigation.',
  },
  {
    name: 'SCCHA (Santa Clara County Housing Authority)',
    category: 'Housing Authority',
    phone: '(408) 275-8770 · TDD (408) 993-3041',
    tel: 'tel:4082758770',
    website: 'https://www.scchousingauthority.org/',
    notes: 'Official HCV & PBV interest lists, Tenant Portal support (888) 827-7090, and fairhousing@scchousingauthority.org.',
  },
  {
    name: 'Santa Clara County Office of Supportive Housing (OSH) & Here4You',
    category: 'Coordinated Entry & Deposits',
    phone: '(408) 278-6400 · Here4You (408) 385-2400',
    tel: 'tel:4082786400',
    website: 'https://osh.santaclaracounty.gov/',
    notes: 'Manages Santa Clara County Coordinated Entry (VI-SPDAT) access points and countywide emergency shelter intake via Here4You (daily 9 AM–7 PM).',
  },
  {
    name: 'HomeFirst — Santa Clara County Shelter & HOPE Deposits',
    category: 'Coordinated Entry & Deposits',
    phone: '(408) 539-2100',
    tel: 'tel:4085392100',
    website: 'https://www.homefirstservices.org/',
    notes: 'Coordinated Entry access point in San Jose, emergency shelters (Boccardo Reception Center), Veterans services, and HOPE security deposit assistance.',
  },
  {
    name: 'Bill Wilson Center (Youth 18–24 & Family Intake)',
    category: 'Coordinated Entry & Deposits',
    phone: '(408) 243-0222',
    tel: 'tel:4082430222',
    notes: 'Youth Coordinated Entry, FUP/FYI foster youth voucher referrals, and transitional housing.',
  },
  {
    name: 'Sunnyvale Community Services',
    category: 'Coordinated Entry & Deposits',
    phone: '(408) 738-4321',
    tel: 'tel:4087384321',
    notes: 'Emergency rent/deposit prevention, food support, and Santa Clara County access point intake.',
  },
  {
    name: 'Law Foundation of Silicon Valley & Bay Area Legal Aid',
    category: 'Legal Aid & Fair Housing',
    phone: '(408) 280-2424 / (800) 551-5554',
    tel: 'tel:4082802424',
    notes: 'Free tenant defense, voucher discrimination help, and reasonable accommodation appeals.',
  },
];

export const CASEWORKER_PREP_TIPS: string[] = [
  'Bring your permanent personal email address and a backup phone number where messages can always reach you.',
  'Know your approximate gross annual household income before taxes (count SSI, SSDI, GA, CalWORKs, and wages).',
  'Tell your caseworker if anyone in the household is 18–61 with a disability, a U.S. veteran, or former foster youth (18–24).',
  'Mention any mobility, hearing, visual, or live-in aide accessibility needs so they are documented from day one.',
  'Ask for a Coordinated Entry (VI-SPDAT) check-in alongside your SCCHA RentCafé application.',
];

export interface ApplicationOrderItem {
  order: number;
  phase: string;
  task: string;
}

export const TWENTY_ITEM_APPLICATION_CHECKLIST: ApplicationOrderItem[] = [
  { order: 1, phase: 'Prep', task: 'Confirm head of household is 18+ (or legally emancipated) and review federal HUD citizenship/eligible immigration status rules (24 CFR Part 5) with SCCHA or legal aid.' },
  { order: 2, phase: 'Prep', task: 'Set up a permanent personal email address you can access long-term.' },
  { order: 3, phase: 'Prep', task: 'Record a reliable phone number and backup contact (caseworker or relative).' },
  { order: 4, phase: 'Prep', task: 'Gather California Photo ID or request a California DMV No-Fee ID verification form (DL 933) if unhoused.' },
  { order: 5, phase: 'Prep', task: 'Have Social Security numbers and full birth dates ready on paper (never enter in helper apps).' },
  { order: 6, phase: 'Prep', task: 'Calculate total gross annual household income before taxes (compare against 50% AMI Very Low Income limits: $71,950–$184,950 for 1–14 people; verify current HUD limits with SCCHA).' },
  { order: 7, phase: 'Prep', task: 'List any disability or accessibility accommodations needed (ground-floor, aide, hearing/visual).' },
  { order: 8, phase: 'Prep', task: 'Verify whether anyone lived or worked in Santa Clara County in the last 5 years.' },
  { order: 9, phase: 'Coordinated Entry', task: 'Complete or update Coordinated Entry (VI-SPDAT / HMIS) through WeHOPE, HomeFirst, or a Santa Clara County access point.' },
  { order: 10, phase: 'Coordinated Entry', task: 'Flag urgent homelessness, youth (18–24), or domestic violence crises for priority partner routing.' },
  { order: 11, phase: 'RentCafé Setup', task: 'Go directly to portal.scchousingauthority.org (verify .org domain).' },
  { order: 12, phase: 'RentCafé Setup', task: 'Select "I do NOT have a registration code" to create a new applicant account.' },
  { order: 13, phase: 'RentCafé Setup', task: 'Choose preferred language (English, Spanish, or Vietnamese) and mailing address.' },
  { order: 14, phase: 'Portal Entry', task: 'Enter all household members, gross annual income, and accessibility accommodations.' },
  { order: 15, phase: 'Portal Entry', task: 'Claim the Santa Clara County 5-year Live/Work Preference if eligible.' },
  { order: 16, phase: 'List Selection', task: 'Register for the Housing Choice Voucher (HCV / Section 8) interest list FIRST.' },
  { order: 17, phase: 'List Selection', task: 'Select eligible Project-Based Voucher (PBV) property lists on RentCafé, and ask a case manager about partner-referred vouchers (Mainstream, HUD-VASH via VA, or FUP/FYI via DFCS).' },
  { order: 18, phase: 'Retention', task: 'Set a recurring 6-month calendar reminder to log in and keep your profile active.' },
  { order: 19, phase: 'Retention', task: 'Update email, phone, address, or income changes immediately (within 15 business days in writing once leased).' },
  { order: 20, phase: 'Lease-Up', task: 'Bring any unit match letter to WeHOPE & HomeFirst right away for security deposit assistance.' },
];

export interface HomeFirstProgram {
  id: string;
  name: string;
  scope: string;
  phone: string;
  tel: string;
  emailOrPortal?: string;
  hoursOrSite: string;
  description: string;
}

export const HOMEFIRST_PROGRAMS: HomeFirstProgram[] = [
  {
    id: 'here4you',
    name: 'Here4You Shelter Hotline (Santa Clara County)',
    scope: 'Countywide Emergency Shelter Intake',
    phone: '(408) 385-2400',
    tel: 'tel:4083852400',
    hoursOrSite: 'Daily 9:00 AM – 7:00 PM · Santa Clara County',
    description:
      'Central Santa Clara County shelter intake hotline (operated in partnership with Bill Wilson Center and county providers) for emergency shelter beds, family shelter screening, and temporary housing referrals.',
  },
  {
    id: 'coordinated-entry',
    name: 'Santa Clara County Coordinated Entry (OSH & HomeFirst)',
    scope: 'Regional Housing Pool Assessment',
    phone: '(408) 278-6400 / (408) 539-2100',
    tel: 'tel:4082786400',
    emailOrPortal: 'osh.santaclaracounty.gov · Dial 211 (24/7)',
    hoursOrSite: 'Countywide Access Points (OSH, HomeFirst, LifeMoves, PATH)',
    description:
      'Administers VI-SPDAT assessments and updates HMIS chronicity/disability records for Santa Clara County Permanent Supportive Housing (PSH) and Rapid Rehousing pulls.',
  },
  {
    id: 'brc-shelter',
    name: 'Boccardo Reception Center (BRC) & Adult Shelter',
    scope: '24/7 Adult Stabilization & Navigation',
    phone: '(408) 539-2100',
    tel: 'tel:4085392100',
    hoursOrSite: '2011 Little Orchard St, San Jose · Referral via Here4You',
    description:
      'Provides safe emergency beds, meals, showers, medical coordination, and housing case management for single adults in Santa Clara County.',
  },
  {
    id: 'sobrato-family',
    name: 'Sobrato House & Family Living Center',
    scope: 'Family Shelter & Rapid Rehousing',
    phone: '(408) 539-2100',
    tel: 'tel:4085392100',
    hoursOrSite: 'Santa Clara County Family Sites · Intake via Here4You',
    description:
      'Emergency and transitional shelter for households with minor children paired with Rapid Rehousing and move-in deposit planning.',
  },
  {
    id: 'hope-deposits',
    name: 'HOPE Move-In & Security Deposit Assistance',
    scope: 'Lease-Up Deposit & Move-In Bridge',
    phone: '(408) 539-2100',
    tel: 'tel:4085392100',
    hoursOrSite: 'Requires Match Letter & Landlord W-9',
    description:
      'Covers one-time security deposits and essential move-in costs once a household holds a verified voucher briefing or PSH/Rapid Rehousing unit match.',
  },
  {
    id: 'veterans-ssvf',
    name: 'Veterans Supportive Services (SSVF & HUD-VASH Bridge)',
    scope: 'U.S. Military Veterans & Families',
    phone: '(408) 539-2100',
    tel: 'tel:4085392100',
    hoursOrSite: 'Santa Clara & San Mateo Veteran Outreach',
    description:
      'Coordinates SSVF rapid rehousing, eviction prevention, security deposits, and VA Palo Alto / San Jose HUD-VASH voucher referrals.',
  },
];

export const HOMEFIRST_HOPE_CHECKLIST: DepositChecklistItem[] = [
  {
    id: 'hf-match-letter',
    label: 'Verified SCCHA voucher briefing, PSH referral, or unit match letter',
    note: 'Confirm move-in window, unit address, and approved monthly contract rent.',
  },
  {
    id: 'hf-rent-cap',
    label: 'Security deposit checked against California AB 12 (Civ. Code § 1950.5) cap',
    note: 'Generally capped at 1 month’s rent (qualifying small landlords with ≤2 properties and ≤4 total units may charge up to 2 months, except active-duty military tenants remain capped at 1 month).',
  },
  {
    id: 'hf-landlord-w9',
    label: 'Signed Intent to Rent, Landlord W-9, and payee ACH/check form collected',
    note: 'Payments disburse directly to verified property owners or management companies.',
  },
  {
    id: 'hf-rentcafe-active',
    label: 'Confirmed SCCHA RentCafé status & 15-business-day change reporting plan',
    note: 'Verify lease-up contact email and phone are updated inside portal.scchousingauthority.org.',
  },
];

export interface ZeroIncomeOption {
  id: string;
  costLabel: string;
  title: string;
  bestFor: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  isExternal?: boolean;
}

export interface ZeroIncomeGuideContent {
  eyebrow: string;
  title: string;
  intro: string;
  guidanceTitle: string;
  guidancePoints: string[];
  alternatesTitle: string;
  alternatesSubtitle: string;
  alternates: ZeroIncomeOption[];
}

export const ZERO_INCOME_GUIDE_EN: ZeroIncomeGuideContent = {
  eyebrow: 'Step 1 Document Help · Proof of $0 Income',
  title: 'Proof of Zero Income: Official Guidance & Free Local Options',
  intro:
    'If you currently have no wages, benefits, or regular income, housing authorities and landlords may ask for written proof of $0 income. Use one of the free official or local alternatives below—you never need to pay for a zero-income form.',
  guidanceTitle: 'Important Privacy & Documentation Guidance',
  guidancePoints: [
    'Ask for the free official form first: SCCHA, San Mateo County Housing Authority, and most apartment managers provide their own free Declaration / Certification of Zero Income form and prefer it over outside templates.',
    'Never pay for forms or waitlist access: Official housing authority declarations, case manager letters, and benefits printouts are 100% free. Never pay subscription or waitlist fees to prove $0 income.',
    'Protect your privacy & wait to sign: Never enter your Social Security Number (SSN) into unverified third-party websites. If an office requires notarization, wait to sign until you are in front of a Notary Public.',
  ],
  alternatesTitle: 'Free Choices for Proving $0 Income',
  alternatesSubtitle:
    'Start with the free option that matches whoever is requesting your income verification.',
  alternates: [
    {
      id: 'agency-form',
      costLabel: 'Free · Ask First',
      title: 'Official Housing Authority or Landlord Zero-Income Form',
      bestFor: 'Best for SCCHA Section 8, PBV, or apartment applications',
      description:
        'Request the housing authority or property manager’s own Declaration / Certification of Zero Income form. It is 100% free and already formatted to their rules.',
      actionLabel: 'Call SCCHA (408) 275-8770',
      actionHref: 'tel:4082758770',
      isExternal: false,
    },
    {
      id: 'benefits-printout',
      costLabel: 'Free · Official Portal',
      title: 'BenefitsCal or Social Security Status Printout',
      bestFor: 'Best when an agency needs proof of no active cash benefits',
      description:
        'Download a free current benefits summary or verification letter from BenefitsCal or your SSA account showing $0 active cash benefits or only non-wage support.',
      actionLabel: 'Visit BenefitsCal.com',
      actionHref: 'https://benefitscal.com/',
      isExternal: true,
    },
    {
      id: 'legal-aid',
      costLabel: 'Free · Legal Guidance',
      title: 'Free Legal Aid Help with Sworn Income Statements',
      bestFor: 'Best if a landlord or court demands a formal notarized affidavit',
      description:
        'Law Foundation of Silicon Valley and Bay Area Legal Aid offer free housing guidance and can help you review sworn zero-income declarations safely.',
      actionLabel: 'Call Law Foundation (408) 280-2424',
      actionHref: 'tel:4082802424',
      isExternal: false,
    },
  ],
};

export const IRS_GET_TRANSCRIPT_URL = 'https://www.irs.gov/individuals/get-transcript';
export const SCCHA_TENANT_PORTAL_URL = 'https://portal.scchousingauthority.org/';

export interface ScchaZeroIncomeStep {
  id: string;
  title: string;
  details: string;
  linkText?: string;
  linkUrl?: string;
  linkDomain?: string;
}

export interface ScchaZeroIncomeGuideContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  eivNoteLabel: string;
  eivNoteBody: string;
  completedOfLabel: string;
  resetLabel: string;
  allCompleteLabel: string;
  mainPhoneLabel: string;
  portalHotlineLabel: string;
  steps: ScchaZeroIncomeStep[];
}

export const SCCHA_ZERO_INCOME_GUIDE_EN: ScchaZeroIncomeGuideContent = {
  eyebrow: 'SCCHA Verification Checklist · IRS Non-Filing & Zero Income',
  title: 'SCCHA Zero-Income Verification Guide',
  subtitle:
    'Follow these steps when submitting an IRS Verification of Non-filing Letter to the Santa Clara County Housing Authority.',
  eivNoteLabel: 'Important Note',
  eivNoteBody:
    'SCCHA cross-checks your file against HUD’s Enterprise Income Verification (EIV) system. A non-filing letter confirms you did not file taxes, but any W-2 wages, unemployment, or Social Security benefits in EIV must still be reported.',
  completedOfLabel: 'steps complete',
  resetLabel: 'Reset checklist',
  allCompleteLabel: 'All 4 SCCHA zero-income verification steps checked off.',
  mainPhoneLabel: 'SCCHA Main',
  portalHotlineLabel: 'Tenant Portal Hotline',
  steps: [
    {
      id: 'irs-letter',
      title: '1. Get Your IRS Verification of Non-filing Letter',
      details:
        'Sign in to your IRS Individual Online Account (via ID.me) to download the PDF immediately, or mail/fax IRS Form 4506-T with Box 7 checked and 12/31/YYYY on Line 9 (~10 business days for IRS processing plus mail delivery; current-year letters are generally available after June 15).',
      linkText: 'IRS Get Transcript Portal',
      linkUrl: IRS_GET_TRANSCRIPT_URL,
      linkDomain: 'www.irs.gov',
    },
    {
      id: 'zero-income-form',
      title: '2. Complete SCCHA Zero Income Forms',
      details:
        'Fill out and sign the Zero Income Certification in your SCCHA packet. Every adult (18+) with $0 income must complete their own declaration and get their own IRS letter.',
    },
    {
      id: 'submit-packet',
      title: '3. Submit All Documents Before the Deadline',
      details:
        'Upload your IRS PDF and signed SCCHA forms together through the SCCHA Tenant Portal (or Applicant Portal), or deliver them to your Housing Specialist.',
      linkText: 'SCCHA Tenant Portal',
      linkUrl: SCCHA_TENANT_PORTAL_URL,
      linkDomain: 'portal.scchousingauthority.org',
    },
    {
      id: 'confirm-receipt',
      title: '4. Save Proof & Confirm Receipt',
      details:
        'Save your portal upload confirmation and follow up with your Housing Specialist or call SCCHA at (408) 275-8770 (Tenant Portal Hotline: (888) 827-7090).',
    },
  ],
};



