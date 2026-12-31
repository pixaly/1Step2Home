export type SiteContextKey = "general" | "psh" | "rrh" | "th";

export interface RoadmapItem {
  id: string;
  text: string;
}

export interface RoadmapStep {
  id: string;
  step: string;
  title: string;
  priorityLabel: string;
  items: RoadmapItem[];
}

export interface MythItem {
  id: string;
  label: string;
  mythQuote: string;
  realityText: string;
}

export const ROADMAP_DATA: RoadmapStep[] = [
  {
    id: "step1",
    step: "Step 1",
    title: "CoC Intake Documents & Clarity HMIS / MyConnectSV Readiness",
    priorityLabel: "CoC Intake #1",
    items: [
      {
        id: "s1_id",
        text: "Government Photo ID & Social Security documentation gathered for lease-up and uploaded to Clarity HMIS / MyConnectSV (intake remains low-barrier under Housing First)"
      },
      {
        id: "s1_inc",
        text: "Income proof (SSI/SSDI/GA award letter, pay stubs) or signed Zero-Income Affidavit on file for CoC rent calculation (24 CFR 578.77)"
      },
      {
        id: "s1_roi",
        text: "Signed Santa Clara County Clarity HMIS Release of Information (ROI) & Coordinated Entry consent active"
      }
    ]
  },
  {
    id: "step2",
    step: "Step 2",
    title: "Coordinated Entry (CES) & CoC Eligibility Verification",
    priorityLabel: "CA-500 Queue",
    items: [
      {
        id: "s2_vispdat",
        text: "Current VI-SPDAT / Coordinated Entry assessment active in Clarity HMIS for CA-500 Community Queue prioritization"
      },
      {
        id: "s2_chronic",
        text: "Homelessness verification on file (Third-Party Chronic Homelessness & Disability forms for CoC PSH; Category 1/4 verification for CoC RRH or TH)"
      },
      {
        id: "s2_plan",
        text: "Individualized CoC Housing Stability Plan documented and reviewed with case manager"
      }
    ]
  },
  {
    id: "step3",
    step: "Step 3",
    title: "CA-500 Community Queue & CoC Component Match",
    priorityLabel: "CoC Match",
    items: [
      {
        id: "s3_contact",
        text: "Active contact preferences and case manager backup updated in Clarity HMIS / MyConnectSV so CES match alerts are not missed"
      },
      {
        id: "s3_component",
        text: "Matched CoC-funded component confirmed (Permanent Supportive Housing, Rapid Re-Housing, or Transitional / Joint TH-RRH)"
      },
      {
        id: "s3_referral",
        text: "Coordinated Entry referral accepted by CoC-funded subrecipient and intake eligibility packet verified"
      }
    ]
  },
  {
    id: "step4",
    step: "Step 4",
    title: "CoC Program Enrollment & Housing Barrier Prep",
    priorityLabel: "Retention & Prep",
    items: [
      {
        id: "s4_enroll",
        text: "CoC project enrollment recorded in Clarity HMIS with required HUD CoC universal & program-specific data elements"
      },
      {
        id: "s4_annual",
        text: "Annual CoC eligibility/income re-evaluation schedule and MyConnectSV document check-in tracked"
      },
      {
        id: "s4_credit",
        text: "Tenant screening barriers reviewed (eviction history, credit, reasonable accommodation letters) for private-market CoC lease-up"
      }
    ]
  },
  {
    id: "step5",
    step: "Step 5",
    title: "Unit Habitability, Rent Reasonableness & CoC Lease-Up",
    priorityLabel: "CoC Lease-Up",
    items: [
      {
        id: "s5_rent",
        text: "CoC Rental Assistance / Leasing packet completed with Rent Reasonableness and Fair Market Rent (FMR) compliance (24 CFR 578.51)"
      },
      {
        id: "s5_deposit",
        text: "CoC-eligible security deposit / move-in stabilization assistance coordinated directly through the CoC PSH or RRH provider"
      },
      {
        id: "s5_inspect",
        text: "HQS / NSPIRE habitability inspection passed (24 CFR 578.75) and move-in warm handoff documented in Clarity HMIS"
      }
    ]
  }
];

export const SITE_LABELS: Record<SiteContextKey, string> = {
  general: "Santa Clara County CoC (CA-500) General Navigation",
  psh: "CoC Permanent Supportive Housing (PSH)",
  rrh: "CoC Rapid Re-Housing (RRH)",
  th: "CoC Transitional Housing / Joint TH-RRH"
};

export const SITE_OPTIONS: { value: SiteContextKey; label: string }[] = [
  { value: "general", label: "General CA-500 CoC Program" },
  { value: "psh", label: "CoC Permanent Supportive Housing (PSH)" },
  { value: "rrh", label: "CoC Rapid Re-Housing (RRH)" },
  { value: "th", label: "CoC Transitional Housing / Joint TH-RRH" }
];

export const MYTH_ITEMS: MythItem[] = [
  {
    id: "myth1",
    label: "Myth 1",
    mythQuote: "\"Entering an emergency shelter automatically puts me at the front of the line for CoC housing.\"",
    realityText:
      "CoC permanent housing matches (PSH and RRH) are prioritized through Santa Clara County's Coordinated Entry System (CES) based on vulnerability and acuity—not shelter entry order. An active VI-SPDAT assessment and updated Clarity HMIS / MyConnectSV profile are required."
  },
  {
    id: "myth2",
    label: "Myth 2",
    mythQuote: "\"Every CoC-funded housing program works the same way with the same time limits.\"",
    realityText:
      "HUD CoC funds distinct components under 24 CFR Part 578. Permanent Supportive Housing (PSH) provides long-term housing and services for chronically homeless households with disabilities, while Rapid Re-Housing (RRH) and Transitional Housing (TH) provide time-limited assistance (up to 24 months) focused on rapid stabilization."
  },
  {
    id: "myth3",
    label: "Myth 3",
    mythQuote: "\"If I switch case managers or nonprofit providers, I lose my place in the Coordinated Entry queue.\"",
    realityText:
      "Your CA-500 Coordinated Entry priority and housing history live in Santa Clara County's shared Clarity HMIS system—administered by the County Office of Supportive Housing (OSH) as the CoC HMIS and CES Lead—not inside a single nonprofit's private files."
  },
  {
    id: "myth4",
    label: "Myth 4",
    mythQuote: "\"I must prove sobriety, employment, or Section 214 immigration status before entering a CoC program.\"",
    realityText:
      "HUD CoC-funded programs follow Housing First principles with no sobriety or income preconditions for entry, and CoC programs under 24 CFR Part 578 are not subject to HUD Section 214 immigration verification rules."
  }
];
