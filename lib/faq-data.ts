import { PLACEMENT_RATE } from "@/config/site";

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  label: string;
  items: FaqItem[];
}

/**
 * The single source for the /faq page: FAQAccordion renders it and
 * app/faq/page.tsx builds the FAQPage JSON-LD from it, so the two can
 * never drift apart. Only entries in `faqGroups` are published.
 */
export const faqGroups: FaqGroup[] = [
  {
    id: "programs",
    label: "Programs",
    items: [
      {
        q: "How long are the programs, and can I join while working full-time?",
        a: "Programs range from 8 weeks (AI Beginner Bootcamp) to 6 months (AI Powered Full Stack Dev + DevOps). All batches are structured as weekend cohorts — live sessions run Saturday and/or Sunday so you never have to choose between upskilling and your current job. Every session is recorded and available within 24 hours, so missing one occasionally won't derail your progress.",
      },
      {
        q: "Do I need prior coding experience to join?",
        a: "It depends on the program. The AI Beginner Bootcamp is built for complete beginners — zero coding background required. The Full Stack Dev + DevOps program expects basic familiarity with at least one programming language. Data Science and GenAI Builder both need some Python basics. If you're not sure where you stand, book a free counselling call and we'll give you an honest read.",
      },
      {
        q: "Are sessions live or recorded? What if I miss one?",
        a: "All sessions are live — that's intentional. Real learning happens in interactive classes with live Q&A and real-time project feedback, not passive video playback. Every live session is recorded and made available within 24 hours. We strongly encourage attending live, especially for the project review and debugging portions, but we don't penalise students for occasional absences.",
      },
      {
        q: "How large are the batches? Will I get individual feedback on my work?",
        a: "Batches are deliberately kept small — 15 to 25 students per cohort. Pratik personally reviews project submissions and is active in the dedicated group for each batch throughout the program. Project review is scheduled into every program, not treated as an add-on. The batch size limit is how we protect that quality as we grow.",
      },
      {
        q: "What happens if the batch I want to join is full?",
        a: "If a batch is full before you complete enrollment, we will add you to the waitlist for that cohort and guarantee your spot in the next one at the same price. Waitlist position is based on when your registration fee is received. We will always confirm batch availability before you pay — we do not take payment for a full batch without telling you first.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing",
    items: [
      {
        q: "What do the programs cost? Are there hidden fees after enrolment?",
        a: "Pricing varies by program — book a free consultation for exact details. There are no hidden charges: the fee covers all live sessions, session recordings, project reviews, and 6 months of placement support. You will not be upsold premium mentorship tiers or certificate upgrades after joining.",
      },
      {
        q: "Do you offer EMI or instalment payment options?",
        a: "Yes. All programs offer 0% interest EMI via Razorpay — 9 equal monthly instalments with no processing fee. A registration fee is required upfront to reserve your seat and is adjusted against the total. If you need a custom arrangement, reach out directly — cost should not be the only thing stopping a serious candidate from starting.",
      },
      {
        q: "What is the refund policy if I need to leave the program?",
        a: "If you withdraw within the first 7 days of a batch starting, you receive a full refund minus payment processing fees. After 7 days, refunds are pro-rated based on how much of the program has been delivered. No request is declined without a direct conversation — reach out and we will work through it fairly.",
      },
    ],
  },
  {
    id: "placement",
    label: "Placement",
    items: [
      {
        q: "What does placement support actually include — specifically?",
        a: "Placement support is a structured process, not just a resume template. It includes: a resume and LinkedIn profile review targeted to the roles you are applying for; mock technical interviews conducted by Pratik or a senior from our network; direct introductions to our 60+ hiring partner companies; and active follow-up on live openings for up to 6 months after you complete the program. We track each graduate's progress individually.",
      },
      {
        q: "What's your placement rate? Is placement guaranteed?",
        a: `Our placement support rate is ${PLACEMENT_RATE} across all programs tracked over the last 12 months. We do not guarantee placement — the honest position is that outcomes depend on the quality of what you build during the program, how actively you engage in placement support, and market conditions at the time you graduate. We guarantee the process and the introductions; the result is the combination of that and your work.`,
      },
      {
        q: "How long after completing do you actively support job searches?",
        a: "Active placement support — resume reviews, mock interviews, and hiring partner introductions — runs for 6 months post-completion. After that window, you remain part of the LearnSynaptic alumni network permanently: you will hear about new openings, can request reference letters, and are welcome back to any Q&A session at no cost.",
      },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
 * TODO (owner review) — DRAFT FAQ ENTRIES, NOT PUBLISHED
 * ═══════════════════════════════════════════════════════════════════════════
 * Nothing below renders on /faq or appears in the FAQPage JSON-LD. Every
 * answer is a placeholder: bracketed [CONFIRM: …] items are facts only the
 * business can supply (exact fees, timings, policy terms) and have NOT been
 * invented. To publish an entry: replace its [CONFIRM] placeholders with the
 * real answer, then move it into the matching group in `faqGroups` above.
 */
export const faqDraftGroups: FaqGroup[] = [
  {
    id: "fees-emi",
    label: "Fees & EMI (DRAFT)",
    items: [
      {
        q: "What is the exact fee for each LearnSynaptic course in Pune?",
        a: "[CONFIRM: fee per program — AI Full Stack + DevOps, GenAI Builder, Data Science AI/ML, AI Beginner Bootcamp — and whether GST is included.]",
      },
      {
        q: "Are there scholarships, early-bird or group discounts?",
        a: "[CONFIRM: whether any discount exists, who qualifies, and how long it lasts. Delete this entry if there are none.]",
      },
      {
        q: "How does the EMI work, and do I need a credit card?",
        a: "[CONFIRM: EMI provider, tenure, interest rate, documents needed, and whether a credit card is required. The published FAQ currently says 0% EMI via Razorpay in 9 instalments — verify this is still accurate.]",
      },
    ],
  },
  {
    id: "batch-timings",
    label: "Batch timings (DRAFT)",
    items: [
      {
        q: "What are the batch timings — weekday, weekend or evening?",
        a: "[CONFIRM: actual live-session days and times per program, with time zone. Published FAQ currently says weekend cohorts.]",
      },
      {
        q: "When does the next batch start, and how do I reserve a seat?",
        a: "[CONFIRM: next start date source (see lib/cohortDate), seat-reservation fee and steps.]",
      },
    ],
  },
  {
    id: "online-offline",
    label: "Online vs offline (DRAFT)",
    items: [
      {
        q: "Are the classes online or offline? Can I attend at the Pune centre?",
        a: "[CONFIRM: delivery mode per program (online live / classroom at Kothrud, Pune / hybrid), centre address and visiting hours.]",
      },
      {
        q: "Can I join from outside Pune?",
        a: "[CONFIRM: confirm pan-India online attendance, recording access, and any in-person events.]",
      },
    ],
  },
  {
    id: "placement-support",
    label: "Placement support (DRAFT)",
    items: [
      {
        q: "Which companies have LearnSynaptic students been placed at?",
        a: "[CONFIRM: only companies with verifiable placements. Note: /placements currently marks its cards as demo data — do not publish company names until real, consented records replace it.]",
      },
      {
        q: "Do I get an internship or live project experience during the course?",
        a: "[CONFIRM: internship eligibility, duration, whether it is paid, and certificate details.]",
      },
    ],
  },
  {
    id: "refunds",
    label: "Refunds (DRAFT)",
    items: [
      {
        q: "How do I request a refund, and how long does it take?",
        a: "[CONFIRM: request channel, review time, and refund timeline. Must match /refund-policy exactly.]",
      },
    ],
  },
];
