export type SiteContextKey = "general" | "arena" | "eih" | "motel";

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

export interface VoucherOption {
  id: string;
  title: string;
  desc: string;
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
    title: "Core Vital Documents & MyConnectSV Readiness",
    priorityLabel: "Audit Priority #1",
    items: [
      { id: "s1_id", text: "Government Photo ID & Social Security Card verified and uploaded to MyConnectSV" },
      { id: "s1_inc", text: "Income proof (SSI/SSDI/GA award letter) or signed Zero-Income Affidavit on file" },
      { id: "s1_214", text: "Signed HUD Section 214 Citizenship/Eligible Immigration Declaration & SCC HMIS ROI" }
    ]
  },
  {
    id: "step2",
    step: "Step 2",
    title: "Coordinated Entry & Chronic Homelessness Verification",
    priorityLabel: "HMIS Queue",
    items: [
      { id: "s2_vispdat", text: "Current VI-SPDAT / Coordinated Entry assessment active in Clarity HMIS" },
      { id: "s2_chronic", text: "Third-party Chronic Homelessness & Disability verification forms signed and uploaded" },
      { id: "s2_plan", text: "Individualized Housing Navigation Plan signed by resident & case manager (annual audit rule)" }
    ]
  },
  {
    id: "step3",
    step: "Step 3",
    title: "SCCHA RentCafé Multi-Voucher & Waitlist Registration",
    priorityLabel: "Subsidy Match",
    items: [
      { id: "s3_portal", text: "SCCHA RentCafé applicant portal active with personal email + backup agency contact" },
      { id: "s3_lists", text: "Selected all eligible lists (HCV, Project-Based Vouchers, Mainstream, HUD-VASH, or FUP/FYI)" },
      { id: "s3_roi", text: "SCCHA Third-Party Advocate Release signed so case manager can receive match alerts" }
    ]
  },
  {
    id: "step4",
    step: "Step 4",
    title: "6-Month Portal Renewal & EIH Throughput Prep",
    priorityLabel: "Retention Guard",
    items: [
      { id: "s4_renew", text: "6-month SCCHA RentCafé interest renewal confirmed with recurring calendar reminder" },
      { id: "s4_transfer", text: "If in a transitional motel, transfer packet prepped for EIH tiny home village placement" },
      { id: "s4_credit", text: "Tenant screening barriers reviewed (eviction history, reasonable accommodation letters)" }
    ]
  },
  {
    id: "step5",
    step: "Step 5",
    title: "Voucher Issuance, RFTA Packet & Deposit Handoff",
    priorityLabel: "Lease-Up",
    items: [
      { id: "s5_rfta", text: "SCCHA Eligibility Packet & Request for Tenancy Approval (RFTA) assembled for landlord" },
      { id: "s5_deposit", text: "Single-agency deposit assistance / Homelessness Prevention System (HPS) referral verified" },
      { id: "s5_inspect", text: "HQS / NSPIRE unit inspection scheduled and move-in warm handoff documented in HMIS" }
    ]
  }
];

export const SITE_LABELS: Record<SiteContextKey, string> = {
  general: "Santa Clara County Housing Navigation",
  arena: "Arena Hotel Voucher Waiting Hub",
  eih: "San José Tiny Home EIH (Cherry / Cerone / Guadalupe)",
  motel: "Transitional Motel / Safe Parking Bridge"
};

export const SITE_OPTIONS: { value: SiteContextKey; label: string }[] = [
  { value: "general", label: "General Santa Clara County Site" },
  { value: "arena", label: "Arena Hotel (Voucher Waiting Hub)" },
  { value: "eih", label: "Tiny Home EIH (Cherry / Cerone / Guadalupe)" },
  { value: "motel", label: "Transitional Motel / Safe Parking" }
];

export const VOUCHER_OPTIONS: VoucherOption[] = [
  {
    id: "HCV",
    title: "Housing Choice Voucher (HCV / Section 8)",
    desc: "Tenant-based rental subsidy usable in private market units across Santa Clara County."
  },
  {
    id: "PBV",
    title: "Project-Based Voucher (PBV)",
    desc: "Subsidy attached to specific supportive or affordable apartment developments."
  },
  {
    id: "Mainstream",
    title: "Mainstream Voucher (Non-Elderly Disabled)",
    desc: "For households with at least one adult aged 18–61 with a documented disability."
  },
  {
    id: "VASH",
    title: "HUD-VASH (Veterans)",
    desc: "Requires VA healthcare eligibility verification and military service documentation."
  },
  {
    id: "FUP",
    title: "FUP / FYI (Families & Transition-Age Youth)",
    desc: "Family Unification Program or Foster Youth to Independence referrals via DFCS."
  }
];

export const MYTH_ITEMS: MythItem[] = [
  {
    id: "myth1",
    label: "Myth 1",
    mythQuote: "\"Being in a tiny home or shelter automatically puts me in line for an apartment.\"",
    realityText:
      "Emergency Interim Housing (EIH) provides a safe bed and case management, not an automatic apartment lease. Permanent housing matches require an active VI-SPDAT / Coordinated Entry assessment in Clarity HMIS, uploaded vital documents in MyConnectSV, and active SCCHA or county housing applications."
  },
  {
    id: "myth2",
    label: "Myth 2",
    mythQuote: "\"One housing agency handles my shelter, monthly voucher, and security deposit.\"",
    realityText:
      "These are three separate systems. Shelter operators run daily site support; SCCHA issues monthly rental vouchers; and local deposit assistance / Homelessness Prevention System (HPS) lead agencies fund move-in deposits (subject to single-agency enrollment rules)."
  },
  {
    id: "myth3",
    label: "Myth 3",
    mythQuote: "\"If a new nonprofit takes over my shelter site, I lose my room or waitlist spot.\"",
    realityText:
      "During San José operator transitions (such as Guadalupe or Arena Hotel management handoffs), residents keep their beds. County housing priority is stored in Santa Clara County's shared HMIS system—not owned by a single nonprofit."
  },
  {
    id: "myth4",
    label: "Myth 4",
    mythQuote: "\"I can stay in a leased transitional motel indefinitely until a permanent unit opens.\"",
    realityText:
      "Under San José's throughput policy, leased motels serve as short-term bridges. When a tiny home village bed (such as Cherry Avenue or Cerone) is offered, residents are generally required to transfer or risk losing program eligibility."
  }
];
