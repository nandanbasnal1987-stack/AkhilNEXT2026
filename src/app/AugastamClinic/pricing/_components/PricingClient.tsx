'use client';
import { useState } from 'react';
import styles from '../pricing.module.css';
import CheckoutModal from './CheckoutModal';
import FaqSectionPricing from "@/components/sections/FaqSectionPricing";

export type TeamKey = 'a' | 'b' | 'c';
export type PlanId = 'starter' | 'value' | 'pro';

export const TEAM_LABELS: Record<TeamKey, string> = {
  a: '1 Doctor',
  b: '1 Doctor + 1 Staff',
  c: '2 Doctors + Staff',
};

export interface Plan {
  id: PlanId;
  n: string;
  tg: string;
  pop?: number;
  pr: Record<TeamKey, number>;
  setup: number;
  mig: number;
  wa: number;
  xd: number;
  xs: number;
  mini: [string, string][];
  inc: string;
  f: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    n: 'Starter',
    tg: 'Go digital the smart way',
    pr: { a: 599, b: 799, c: 999 },
    setup: 4000, mig: 10000, wa: 5000, xd: 0, xs: 0,
    mini: [['AI scribe', '30 min/mo'], ['OCR', '5 pages/mo'], ['Storage', '15 GB'], ['Training', '60 min free']],
    inc: 'Core EMR and AI notes',
    f: [
      'Doctor-wise EMR configuration',
      'Ambient conversational AI notes',
      'AI visit summary and patient summary',
      'ABDM integration, consent-based sharing',
      'Digital prescriptions and billing',
      'Growth, vitals and immunisation charts',
      'Split screen, configurable printouts',
      'Configurable alerts and staff chat',
    ],
  },
  {
    id: 'value',
    n: 'Value',
    tg: 'Run the whole clinic day',
    pop: 1,
    pr: { a: 1199, b: 1199, c: 1699 },
    setup: 6000, mig: 10000, wa: 4000, xd: 699, xs: 499,
    mini: [['AI scribe', '120 min/mo'], ['OCR', '20 pages/mo'], ['SMS', '200/mo'], ['Storage', '25 GB'], ['Training', '120 min free']],
    inc: 'Everything in Starter, plus',
    f: [
      'Appointments, online booking, queue (QMS)',
      'WhatsApp, SMS and email reminders',
      'Patient app and portal',
      'Multi-doctor clinic management',
      'WhatsApp and multilingual prescriptions',
      'AI care plans and autosuggestions',
      'Analytics dashboard, lab charts',
      'Pharmacy integration',
    ],
  },
  {
    id: 'pro',
    n: 'Pro',
    tg: 'Specialty and tele-care',
    pr: { a: 1999, b: 1999, c: 2499 },
    setup: 10000, mig: 10000, wa: 0, xd: 1699, xs: 699,
    mini: [['AI scribe', '300 min/mo'], ['OCR', '50 pages/mo'], ['SMS', '500/mo'], ['Storage', '40 GB'], ['Training', '120 min free']],
    inc: 'Everything in Value, plus',
    f: [
      'Doctor mobile app',
      'Teleconsultation',
      'Lab integration',
      'Ophthalmology EMR',
      'Paediatric dose calculator, ANC card',
      'Staff assignment workflow',
      'WhatsApp setup free (saves ₹4,000)',
    ],
  },
];

const AD: string[][] = [
  ['Extra doctor / month', 'Not available', '₹699', '₹1,699'],
  ['Extra staff / month', 'Not available', '₹499', '₹699'],
  ['Assisted setup (one-time)', '₹4,000', '₹6,000', '₹10,000'],
  ['Data migration (one-time)', '₹10,000', '₹10,000', '₹10,000'],
  ['Free AI scribe minutes / month', '30', '120', '300'],
  ['AI scribe top-up', '₹249 / 60 min · ₹399 / 120 min', '+ ₹999 unlimited', '+ ₹999 unlimited'],
  ['Free OCR pages / month', '5', '20', '50'],
  ['OCR top-up', '₹99 / 20 pages', '₹99 / 20 pages', '₹99 / 20 pages'],
  ['SMS to patients / month', 'Not included', '200', '500'],
  ['WhatsApp setup (one-time)', '₹5,000', '₹4,000', 'Free'],
  ['WhatsApp message', '₹0.90', '₹0.90', '₹0.90'],
  ['Storage', '15 GB', '25 GB', '40 GB'],
  ['Free training', '60 min', '120 min', '120 min'],
  ['Extra training / hour', '₹2,000', '₹2,000', '₹2,000'],
];

const CM: string[][] = [
  ['Comparable plan, per year', '₹14,388', '₹23,988', '₹18,749', '₹18,000'],
  ['Ambient AI note-taking', 'Y', 'Y', 'Y', 'N'],
  ['Unstructured to structured data', 'Y', 'Y', 'N', 'N'],
  ['Split-screen EMR', 'Y', 'Y', 'N', 'N'],
  ['Fully configurable printouts', 'Y', 'Y', 'N', 'N'],
  ['Personalised AI care plan', 'Y', 'Y', 'N', 'N'],
  ['Staff chat inside the EMR', 'Y', 'Y', 'N', 'N'],
  ['Custom form builder', 'Y', 'Y', '₹9,999/yr extra', '—'],
  ['Ophthalmology EMR', 'N', 'Y', 'L', 'L'],
  ['Paediatric dose calculator', 'N', 'Y', 'N', 'N'],
  ['ANC card', 'N', 'Y', 'N', 'N'],
];

const FAQ = [
  { q: 'What does the monthly price include?', a: 'The EMR, the features listed for your plan, free AI scribe minutes, OCR pages, storage and training. Extra doctors, staff, AI top-ups and messages are charged only if you use them.' },
  { q: 'Is GST included?', a: 'Prices exclude 18% GST. GST is added at checkout and shown in your order summary before you pay.' },
  { q: 'What happens after I pay?', a: 'Your clinic workspace is created straight away. You get a step-by-step checklist to add your team, pick templates, book your free training and run your first AI-assisted consultation.' },
  { q: 'What if I use more AI scribe minutes?', a: 'Each plan includes free minutes every month. After that, top up at ₹249 for 60 minutes or ₹399 for 120 minutes. Value and Pro can add unlimited minutes for ₹999.' },
];

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const planPrice = (p: Plan, t: TeamKey) => p.pr[t];

const v = (x: string) =>
  x === 'Y' ? <span className={styles.y}>✓</span>
  : x === 'N' ? <span className={styles.n}>✗</span>
  : x === 'L' ? <>Limited</>
  : <>{x}</>;

export default function PricingClient() {
  const [team, setTeam] = useState<TeamKey>('b');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('value');

  const openCheckout = (id: PlanId) => {
    setSelectedPlan(id);
    setModalOpen(true);
  };

  return (
    
    <div className={styles.wrapper}>

        {/* Hero Section */}
        <div className={styles.hero}>
          <div className={styles.heroInner}>
            <h1>Powerful AI clinic software, priced for every clinic.</h1>
            <p>
              EMR, appointments, billing, ABDM and an AI scribe that writes your notes. Sign up, pay and start consulting today.
            </p>

            <div className={styles.heroActions}>
              <button
                type="button"
                className={styles.heroBtnPrimary}
                onClick={() => openCheckout('value')}
              >
                Start with the Value plan
              </button>
              <a href="#plans" className={styles.heroBtnSecondary}>
                See plans
              </a>
            </div>

            <div className={styles.strip}>
              <span>From ₹20 a day</span>
              <span>ABDM-ready</span>
              <span>Assisted setup</span>
              <span>Pay monthly</span>
            </div>
          </div>
        </div>
      <div className={styles.w}>
       

              

        {/* Team Size Segmented Control */}
        <div id="plans" className={styles.seg} role="group" aria-label="Choose your team size">
          {(Object.keys(TEAM_LABELS) as TeamKey[]).map(k => (
            <button key={k} aria-pressed={team === k} onClick={() => setTeam(k)}>
              {TEAM_LABELS[k]}
            </button>
          ))}
        </div>
        <div className={styles.mu} style={{ fontSize: 14 }}>
          Choose your team size and every price below updates.
        </div>

        {/* Plan Cards */}
        <div className={styles.grid}>
          {PLANS.map(p => {
            const price = planPrice(p, team);
            return (
              <div key={p.id} className={`${styles.card}${p.pop ? ` ${styles.cardPop}` : ''}`}>
                {p.pop ? <span className={styles.badge}>Most popular</span> : null}
                <h3>{p.n}</h3>
                <span className={styles.mu}>{p.tg}</span>
                <div className={styles.price}>
                  <b>{inr(price)}</b>
                  <span> /month</span>
                </div>
                <p className={styles.pd}>About {inr(price / 30)} a day</p>
                <p className={styles.su}>+ {inr(p.setup)} one-time assisted setup. Excl. 18% GST.</p>
                <button
                  className={`${styles.btn}${p.pop ? '' : ` ${styles.btnGhost}`}`}
                  onClick={() => openCheckout(p.id)}
                >
                  Start with {p.n}
                </button>
                <ul className={styles.mini}>
                  {p.mini.map(([k, val]) => (
                    <li key={k}>{k}<b>{val}</b></li>
                  ))}
                </ul>
                <p className={styles.inc}>{p.inc}</p>
                <ul className={styles.f}>
                  {p.f.map(x => <li key={x}>{x}</li>)}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Add-on Table */}
        <section className={styles.section}>
          <h2>Every charge, in plain sight</h2>
          <p className={styles.mu}>No surprise line items. All prices exclude 18% GST.</p>
          <div className={styles.tw}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th></th><th>Starter</th><th className={styles.us}>Value</th><th>Pro</th>
                </tr>
              </thead>
              <tbody>
                {AD.map(r => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td className={styles.us}>{r[2]}</td>
                    <td>{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Comparison Table */}
        <section className={styles.section}>
          <h2>How Augastam Clinic compares</h2>
          <p className={styles.mu}>Public pricing and plan features of two popular clinic EMRs, side by side.</p>
          <div className={styles.tw}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th></th>
                  <th className={styles.us}>Augastam Value</th>
                  <th className={styles.us}>Augastam Pro</th>
                  <th>Eka Care Doc Pro</th>
                  <th>Healthplix Elite</th>
                </tr>
              </thead>
              <tbody>
                {CM.map(r => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                    {r.slice(1).map((x, i) => (
                      <td key={i} className={i < 2 ? styles.us : undefined}>{v(x)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Competitor prices are per year, excluding 18% GST, taken from public pricing pages on 28 Oct 2026. Eka Doc Pro includes 1 doctor and 2 staff; Healthplix Elite includes 1 doctor. Augastam figures are 1 doctor + 1 staff, monthly price × 12. Entry plans from other vendors cost less (Eka Doc Plus ₹16,999, Healthplix Pro ₹12,000) but exclude features marked above. Plans and prices change; check each vendor before deciding.
          </p>
        </section>
        

        <FaqSectionPricing />

        <div className={styles.cta}>
          <h2>Your first AI-written consultation note is a few minutes away.</h2>
          <button className={styles.btn} onClick={() => openCheckout('value')}>
            Start with the Value plan
          </button>
        </div>
      </div>

      <CheckoutModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initialPlan={selectedPlan}
        initialTeam={team}
      />
    </div>
  );
}