import intakeImg from "../assets/images/guide_intake_prep_1798766346496.jpg";
import supportImg from "../assets/images/guide_vawa_support_1798766347536.jpg";
import keysImg from "../assets/images/guide_home_keys_1798766347656.jpg";

export interface StepPlainGuide {
  stepId: string;
  stepNumber: number;
  shortNavLabel: string;
  plainTitle: string;
  whatThisMeans: string;
  imageSrc: string;
  imageAlt: string;
  itemGuides: Record<
    string,
    {
      shortTitle: string;
      plainTip: string;
    }
  >;
}

export interface QuickStartPath {
  id: string;
  audienceCue: string;
  title: string;
  description: string;
  actionLabel: string;
  targetType: "step" | "handout" | "myths";
  targetStepId?: string;
}

export const QUICK_START_PATHS: QuickStartPath[] = [
  {
    id: "path_start",
    audienceCue: "Step 1",
    title: "I'm just getting started",
    description: "See which basic IDs, income papers, and sharing permissions help you begin.",
    actionLabel: "Start at Step 1",
    targetType: "step",
    targetStepId: "step1"
  },
  {
    id: "path_checkin",
    audienceCue: "Step 2 & Handout",
    title: "Preparing for my check-in",
    description: "Learn what happens during your Housing Needs & Priority Check-In with zero stress.",
    actionLabel: "Open Prep Guide",
    targetType: "handout"
  },
  {
    id: "path_waiting",
    audienceCue: "Step 3",
    title: "Waiting for a housing match",
    description: "Keep your contact info current so you never miss a call from the priority list.",
    actionLabel: "Go to Step 3",
    targetType: "step",
    targetStepId: "step3"
  },
  {
    id: "path_movein",
    audienceCue: "Steps 4 & 5",
    title: "Rights, inspection & move-in",
    description: "Review survivor rights, fair rent rules, deposits, and the home safety check.",
    actionLabel: "Go to Step 5",
    targetType: "step",
    targetStepId: "step5"
  }
];

export const STEP_PLAIN_GUIDES: Record<string, StepPlainGuide> = {
  step1: {
    stepId: "step1",
    stepNumber: 1,
    shortNavLabel: "1. Paperwork",
    plainTitle: "Basic Paperwork & Permission to Share",
    whatThisMeans:
      "You do not need every paper on day one just to check if you qualify. Having a few basics—and signing the sharing permission form—helps staff connect your file to housing openings.",
    imageSrc: intakeImg,
    imageAlt: "Clean sunlit desk with a linen folder and blank notebook ready for housing prep",
    itemGuides: {
      coc_s1_id: {
        shortTitle: "Photo ID (gathered for landlords & benefits)",
        plainTip:
          "You do not need a photo ID just to ask for housing help, though landlords and benefit offices will ask for one later."
      },
      coc_s1_inc: {
        shortTitle: "Proof of income — or a signed No-Income Form",
        plainTip:
          "If you have SSI, SSDI, CalWORKs, General Assistance, or pay stubs, keep copies handy. Having zero income is okay—ask for a No-Income Form."
      },
      coc_s1_roi: {
        shortTitle: "Signed Permission Form to Share Info (ROI)",
        plainTip:
          "This lets approved Santa Clara County housing programs see your readiness status so they can match you to openings."
      }
    }
  },
  step2: {
    stepId: "step2",
    stepNumber: 2,
    shortNavLabel: "2. Check-In",
    plainTitle: "Housing Check-In & Eligibility Review",
    whatThisMeans:
      "This conversation helps the county understand how urgent your housing need is. It is not a test you pass or fail—honest answers help match you to the right support.",
    imageSrc: supportImg,
    imageAlt: "Quiet sunlit consultation room with two comfortable chairs by a bright window",
    itemGuides: {
      coc_s2_vispdat: {
        shortTitle: "Complete your Housing Needs & Priority Check-In",
        plainTip:
          "Make sure your check-in is active in Clarity HMIS so you are included on the County Housing Priority List."
      },
      coc_s2_chronic: {
        shortTitle: "Separate housing history & disability paperwork",
        plainTip:
          "Proof of long-term or repeated time unhoused is kept on its own form, separate from any medical or disability letter."
      },
      coc_s2_plan: {
        shortTitle: "Review support goals with your case manager",
        plainTip:
          "Talk together about what kind of help would keep you stable once you move in."
      }
    }
  },
  step3: {
    stepId: "step3",
    stepNumber: 3,
    shortNavLabel: "3. Priority List",
    plainTitle: "Priority List & Staying Reachable",
    whatThisMeans:
      "While you wait for a match on the County Housing Priority List, the most important step is keeping a working phone number, email, or backup contact on file.",
    imageSrc: intakeImg,
    imageAlt: "Organized desk and notebook representing staying reachable on the housing queue",
    itemGuides: {
      coc_s3_contact: {
        shortTitle: "Keep your phone, email & backup contact current",
        plainTip:
          "If your number changes or your phone is lost, update Clarity HMIS / MyConnectSV right away—or list a trusted backup contact."
      },
      coc_s3_component: {
        shortTitle: "Confirm which housing track matches your needs",
        plainTip:
          "Staff will confirm whether you are matched to Long-Term Supportive Housing, Rapid Re-Housing, or Transitional Housing."
      },
      coc_s3_referral: {
        shortTitle: "Housing provider accepts referral & verifies packet",
        plainTip:
          "Once matched, the housing provider checks your eligibility packet before apartment hunting or lease-up begins."
      }
    }
  },
  step4: {
    stepId: "step4",
    stepNumber: 4,
    shortNavLabel: "4. Rights",
    plainTitle: "Program Enrollment, Rights & Privacy",
    whatThisMeans:
      "You have strong legal protections—including survivor safety rights under VAWA and fair housing accommodations if landlord screening is a barrier.",
    imageSrc: supportImg,
    imageAlt: "Calm private room for confidential housing support and rights conversations",
    itemGuides: {
      coc_s4_enroll: {
        shortTitle: "Program enrollment entered in Clarity HMIS",
        plainTip:
          "Your housing provider records your official enrollment so funding and move-in help can start."
      },
      coc_s4_annual: {
        shortTitle: "Know your survivor rights (VAWA) & yearly check-ins",
        plainTip:
          "Survivors cannot lose housing help for fleeing abuse, and confidential emergency transfers are protected by federal law."
      },
      coc_s4_credit: {
        shortTitle: "Ask about Fair Housing & disability accommodations",
        plainTip:
          "If past credit, eviction, or disability needs make applications hard, ask your case manager about reasonable accommodations before applying."
      }
    }
  },
  step5: {
    stepId: "step5",
    stepNumber: 5,
    shortNavLabel: "5. Move-In",
    plainTitle: "Safety Inspection, Fair Rent & Keys",
    whatThisMeans:
      "Before funds are paid, the program checks that the rent is fair and that the home is safe, clean, and lead-safe—and can help cover deposits and moving costs.",
    imageSrc: keysImg,
    imageAlt: "Sunlit apartment entryway with brass house keys on a light oak table",
    itemGuides: {
      coc_s5_rent: {
        shortTitle: "Fair Rent Check & signed lease packet",
        plainTip:
          "The housing program confirms the rent matches local fair market rates before signing the lease."
      },
      coc_s5_deposit: {
        shortTitle: "Security deposit & one-time moving costs arranged",
        plainTip:
          "Programs can help with security deposits (up to 2 months' rent) and reasonable moving expenses."
      },
      coc_s5_inspect: {
        shortTitle: "Home Safety Check (inspection) passed & move-in",
        plainTip:
          "An inspector checks smoke detectors, plumbing, heat, and lead safety so your new home is safe before move-in."
      }
    }
  }
};
