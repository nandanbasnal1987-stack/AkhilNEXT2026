// data/pricing.ts
/* ================================================================
   SINGLE SOURCE OF TRUTH — every piece of pricing data
   ================================================================ */

export const CFG = {
  gst: 0.18,
  createOrderUrl: "", // set to your Razorpay/PayU/Cashfree order endpoint
  workspaceDomain: "augastam.in",
  trainingUrl: "#",
  appUrl: "#",
  supportPhone: "+91 8447846239",
  supportEmail: "sales@akhilsystems.com",
} as const;

export type TeamKey = "a" | "b" | "c";

export const TEAMS: Record<TeamKey, string> = {
  a: "1 Doctor",
  b: "1 Doctor + 1 Staff",
  c: "2 Doctors + Staff",
};

export type PlanId = "starter" | "value" | "pro";

export type Plan = {
  id: PlanId;
  n: string;
  tg: string;
  pop?: 1;
  pr: Record<TeamKey, number>;
  setup: number;
  mig: number;
  wa: number;
  xd: number; // extra doctor / month (0 = not available)
  xs: number; // extra staff / month (0 = not available)
  mini: [string, string][];
  inc: string;
  f: string[];
};

export const PLANS: Plan[] = [
  {
    id: "starter",
    n: "Starter",
    tg: "Go digital the smart way",
    pr: { a: 599, b: 799, c: 999 },
    setup: 4000,
    mig: 10000,
    wa: 5000,
    xd: 0,
    xs: 0,
    mini: [
      ["AI scribe", "30 min/mo"],
      ["OCR", "5 pages/mo"],
      ["Storage", "15 GB"],
      ["Training", "60 min free"],
    ],
    inc: "Core EMR and AI notes",
    f: [
      "Doctor-wise EMR configuration",
      "Ambient conversational AI notes",
      "AI visit summary and patient summary",
      "ABDM integration, consent-based sharing",
      "Digital prescriptions and billing",
      "Growth, vitals and immunisation charts",
      "Split screen, configurable printouts",
      "Configurable alerts and staff chat",
    ],
  },
  {
    id: "value",
    n: "Value",
    tg: "Run the whole clinic day",
    pop: 1,
    pr: { a: 1199, b: 1199, c: 1699 },
    setup: 6000,
    mig: 10000,
    wa: 4000,
    xd: 699,
    xs: 499,
    mini: [
      ["AI scribe", "120 min/mo"],
      ["OCR", "20 pages/mo"],
      ["SMS", "200/mo"],
      ["Storage", "25 GB"],
      ["Training", "120 min free"],
    ],
    inc: "Everything in Starter, plus",
    f: [
      "Appointments, online booking, queue (QMS)",
      "WhatsApp, SMS and email reminders",
      "Patient app and portal",
      "Multi-doctor clinic management",
      "WhatsApp and multilingual prescriptions",
      "AI care plans and autosuggestions",
      "Analytics dashboard, lab charts",
      "Pharmacy integration",
    ],
  },
  {
    id: "pro",
    n: "Pro",
    tg: "Specialty and tele-care",
    pr: { a: 1999, b: 1999, c: 2499 },
    setup: 10000,
    mig: 10000,
    wa: 0,
    xd: 1699,
    xs: 699,
    mini: [
      ["AI scribe", "300 min/mo"],
      ["OCR", "50 pages/mo"],
      ["SMS", "500/mo"],
      ["Storage", "40 GB"],
      ["Training", "120 min free"],
    ],
    inc: "Everything in Value, plus",
    f: [
      "Doctor mobile app",
      "Teleconsultation",
      "Lab integration",
      "Ophthalmology EMR",
      "Paediatric dose calculator, ANC card",
      "Staff assignment workflow",
      "WhatsApp setup free (saves ₹4,000)",
    ],
  },
];

/* ---- Add-on table: row = [label, starter, value, pro] ---- */
export const ADDONS: [string, string, string, string][] = [
  ["Extra doctor / month", "Not available", "₹699", "₹1,699"],
  ["Extra staff / month", "Not available", "₹499", "₹699"],
  ["Assisted setup (one-time)", "₹4,000", "₹6,000", "₹10,000"],
  ["Data migration (one-time)", "₹10,000", "₹10,000", "₹10,000"],
  ["Free AI scribe minutes / month", "30", "120", "300"],
  ["AI scribe top-up", "₹249 / 60 min · ₹399 / 120 min", "+ ₹999 unlimited", "+ ₹999 unlimited"],
  ["Free OCR pages / month", "5", "20", "50"],
  ["OCR top-up", "₹99 / 20 pages", "₹99 / 20 pages", "₹99 / 20 pages"],
  ["SMS to patients / month", "Not included", "200", "500"],
  ["WhatsApp setup (one-time)", "₹5,000", "₹4,000", "Free"],
  ["WhatsApp message", "₹0.90", "₹0.90", "₹0.90"],
  ["Storage", "15 GB", "25 GB", "40 GB"],
  ["Free training", "60 min", "120 min", "120 min"],
  ["Extra training / hour", "₹2,000", "₹2,000", "₹2,000"],
];

/* ---- Competitor comparison: row = [label, augValue, augPro, eka, healthplix] ---- */
export type CompareCell = "Y" | "N" | "L" | string;
export const COMPARE: [string, CompareCell, CompareCell, CompareCell, CompareCell][] = [
  ["Comparable plan, per year", "₹14,388", "₹23,988", "₹18,749", "₹18,000"],
  ["Ambient AI note-taking", "Y", "Y", "Y", "N"],
  ["Unstructured to structured data", "Y", "Y", "N", "N"],
  ["Split-screen EMR", "Y", "Y", "N", "N"],
  ["Fully configurable printouts", "Y", "Y", "N", "N"],
  ["Personalised AI care plan", "Y", "Y", "N", "N"],
  ["Staff chat inside the EMR", "Y", "Y", "N", "N"],
  ["Custom form builder", "Y", "Y", "₹9,999/yr extra", "—"],
  ["Ophthalmology EMR", "N", "Y", "L", "L"],
  ["Paediatric dose calculator", "N", "Y", "N", "N"],
  ["ANC card", "N", "Y", "N", "N"],
];

export const FAQ: [string, string][] = [
  ["What does the monthly price include?",
    "The EMR, the features listed for your plan, free AI scribe minutes, OCR pages, storage and training. Extra doctors, staff, AI top-ups and messages are charged only if you use them."],
  ["Is GST included?",
    "Prices exclude 18% GST. GST is added at checkout and shown in your order summary before you pay."],
  ["What happens after I pay?",
    "Your clinic workspace is created straight away. You get a step-by-step checklist to add your team, pick templates, book your free training and run your first AI-assisted consultation."],
  ["What if I use more AI scribe minutes?",
    "Each plan includes free minutes every month. After that, top up at ₹249 for 60 minutes or ₹399 for 120 minutes. Value and Pro can add unlimited minutes for ₹999."],
];

export const HERO = {
  title: "Powerful AI clinic software, priced for every clinic.",
  subtitle:
    "EMR, appointments, billing, ABDM and an AI scribe that writes your notes. Sign up, pay and start consulting today.",
  strip: ["From ₹20 a day", "ABDM-ready", "Assisted setup", "Pay monthly"],
};

export const SPECIALTIES = [
  "General medicine", "Paediatrics", "Gynaecology", "Ophthalmology",
  "ENT", "Dermatology", "Cardiology", "Dental", "Other",
];

export const PAY_METHODS = ["UPI", "Cards", "Netbanking", "Wallets"] as const;

export const STEPS = ["Customise", "Your clinic", "Pay", "Get started"] as const;

/* ---- helpers ---- */
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const getPlan = (id: PlanId) => PLANS.find((p) => p.id === id)!;