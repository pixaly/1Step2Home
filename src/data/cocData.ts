export type CocTrackKey = "general" | "psh" | "rrh" | "th";

export interface CocRoadmapItem {
  id: string;
  text: string;
}

export interface CocRoadmapStep {
  id: string;
  step: string;
  title: string;
  priorityLabel: string;
  items: CocRoadmapItem[];
}

export interface CocMythItem {
  id: string;
  label: string;
  mythQuote: string;
  realityText: string;
}

export const COC_ROADMAP_DATA: CocRoadmapStep[] = [
  {
    id: "step1",
    step: "Step 1",
    title: "Basic Paperwork & Sharing Permission (Intake / Clarity HMIS)",
    priorityLabel: "24 CFR § 578.103",
    items: [
      {
        id: "coc_s1_id",
        text: "Photo ID or identity papers gathered as needed for landlords and benefits (not required just to check housing eligibility under 24 CFR Part 578)"
      },
      {
        id: "coc_s1_inc",
        text: "Proof of income (SSI/SSDI, CalWORKs, General Assistance, pay stubs) or a signed No-Income Form (Zero-Income Affidavit) on file (24 CFR § 578.103(a)(7); § 578.77 for PH-PSH/TH; CA-500 written standards for PH-RRH)"
      },
      {
        id: "coc_s1_roi",
        text: "Signed Permission Form to Share Your Info (ROI) and housing matching consent active in the county system (Santa Clara County Clarity HMIS / Coordinated Entry · 24 CFR § 578.103(b) confidentiality)"
      }
    ]
  },
  {
    id: "step2",
    step: "Step 2",
    title: "Housing Check-In & Eligibility Review (CES)",
    priorityLabel: "County Priority List",
    items: [
      {
        id: "coc_s2_vispdat",
        text: "Up-to-date Housing Needs & Priority Check-In (Coordinated Entry / vulnerability assessment prep) active in Clarity HMIS for the County Housing Priority List (CA-500 Community Queue · 24 CFR § 578.7(a)(8))"
      },
      {
        id: "coc_s2_chronic",
        text: "Housing history paperwork on file (24 CFR § 578.103(a)(3)-(4)): written proof of Long-term or repeated time unhoused — separate from any medical or disability form (Chronic Homelessness & disability verification for PH-PSH; or literally unhoused / fleeing domestic violence or trafficking [Category 1 or 4] for PH-RRH or TH)"
      },
      {
        id: "coc_s2_plan",
        text: "Support services and housing stability goals reviewed together with your case manager (24 CFR § 578.75(e) & § 578.103(a)(8))"
      }
    ]
  },
  {
    id: "step3",
    step: "Step 3",
    title: "County Housing Priority List (CA-500 Community Queue) & Program Match",
    priorityLabel: "24 CFR § 578.37",
    items: [
      {
        id: "coc_s3_contact",
        text: "Best phone, email, or backup case manager contact info updated in Clarity HMIS / MyConnectSV so you do not miss a housing match"
      },
      {
        id: "coc_s3_component",
        text: "Matched housing program confirmed under 24 CFR § 578.37 (Long-Term Supportive Housing [PH-PSH], Rapid Re-Housing [PH-RRH], Transitional Housing [TH], or Joint TH and PH-RRH)"
      },
      {
        id: "coc_s3_referral",
        text: "Housing referral accepted by the housing provider and eligibility packet verified for grant records (5-year retention · 24 CFR § 578.103(c))"
      }
    ]
  },
  {
    id: "step4",
    step: "Step 4",
    title: "Program Enrollment, Survivor Rights (VAWA) & Yearly Check-In",
    priorityLabel: "Rights & Compliance",
    items: [
      {
        id: "coc_s4_enroll",
        text: "Housing program enrollment recorded in the county system (Clarity HMIS) with required HUD program details (24 CFR § 578.57)"
      },
      {
        id: "coc_s4_annual",
        text: "Yearly income check-in (PH-PSH/TH under 24 CFR § 578.77), yearly support review (§ 578.103(a)(8)), and survivor housing rights & emergency transfer notice (VAWA · § 578.99(j)) documented"
      },
      {
        id: "coc_s4_credit",
        text: "Fair Housing disability accommodation requests and landlord screening barriers reviewed before applying for apartments"
      }
    ]
  },
  {
    id: "step5",
    step: "Step 5",
    title: "Home Safety Check (HQS / NSPIRE inspection), Fair Rent Check & Move-In",
    priorityLabel: "Move-In & Lease-Up",
    items: [
      {
        id: "coc_s5_rent",
        text: "Fair Rent Check (Rent Reasonableness / FMR) and signed lease or sublease packet completed (CoC Leasing under 24 CFR § 578.49 or Rental Assistance under § 578.51)"
      },
      {
        id: "coc_s5_deposit",
        text: "Security deposit (up to 2 months' rent under 24 CFR § 578.51(a)(2) / § 578.49(b)(4)) and reasonable one-time moving costs (§ 578.53(e)(2)) arranged through your housing provider"
      },
      {
        id: "coc_s5_inspect",
        text: "Home Safety Check (HQS / NSPIRE inspection · 24 CFR § 578.75(b) / 24 CFR § 5.703) and lead-safety check (24 CFR Part 35) passed, and move-in recorded in Clarity HMIS"
      }
    ]
  }
];

export const COC_TRACK_LABELS: Record<CocTrackKey, string> = {
  general: "Santa Clara County Housing Prep (CA-500 CoC)",
  psh: "Long-Term Supportive Housing (PH-PSH)",
  rrh: "Short-Term Rent Help / Rapid Re-Housing (PH-RRH)",
  th: "Transitional Housing (TH / Joint TH & PH-RRH)"
};

export const COC_TRACK_OPTIONS: { value: CocTrackKey; label: string }[] = [
  { value: "general", label: "All County Housing Programs (CA-500 CoC)" },
  { value: "psh", label: "Long-Term Supportive Housing (PH-PSH)" },
  { value: "rrh", label: "Rapid Re-Housing (PH-RRH)" },
  { value: "th", label: "Transitional Housing (TH / Joint TH & PH-RRH)" }
];

export const COC_MYTH_ITEMS: CocMythItem[] = [
  {
    id: "myth1",
    label: "Myth 1",
    mythQuote:
      "\"Joining a Transitional Housing (TH) or support-only (SSO) program puts me first in line for long-term supportive housing (PH-PSH).\"",
    realityText:
      "Housing matches (PH-PSH and PH-RRH) are prioritized through Santa Clara County's Housing Needs & Priority Check-In system (Coordinated Entry / CES · 24 CFR § 578.7(a)(8)) based on need and county standards—not by who enrolled first. An active check-in and updated contact info in Clarity HMIS / MyConnectSV are what matter."
  },
  {
    id: "myth2",
    label: "Myth 2",
    mythQuote: "\"Every county housing program uses the exact same rent rules and time limits.\"",
    realityText:
      "HUD funds different housing tracks (24 CFR § 578.37). Long-Term Supportive Housing (PH-PSH) and Transitional Housing (TH) follow set rent formulas under § 578.77 (highest of 30% adjusted monthly income, 10% gross monthly income, or designated welfare rent), while Rapid Re-Housing (PH-RRH) is exempt from § 578.77 and follows CA-500 written standards."
  },
  {
    id: "myth3",
    label: "Myth 3",
    mythQuote: "\"If I switch case managers or agencies, I lose my spot on the County Housing Priority List (CA-500 Community Queue).\"",
    realityText:
      "Your spot on the County Housing Priority List (CA-500 Community Queue) and your service history live in Santa Clara County's shared system (Bitfocus Clarity HMIS)—managed by the County Office of Supportive Housing (OSH)—not inside a single case manager's or agency's private files."
  },
  {
    id: "myth4",
    label: "Myth 4",
    mythQuote: "\"Survivors of domestic violence can lose housing help if they need to leave an unsafe home.\"",
    realityText:
      "Federal survivor protections (VAWA · 24 CFR § 578.99(j)) forbid housing programs from denying housing, ending help, or evicting participants due to domestic violence, dating violence, sexual assault, or stalking, and require confidential emergency transfer plans to keep your location safe."
  }
];
