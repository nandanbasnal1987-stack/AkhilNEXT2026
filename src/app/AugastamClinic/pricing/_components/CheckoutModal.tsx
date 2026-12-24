'use client';
import { useEffect, useState } from 'react';
import styles from '../pricing.module.css';
import { PLANS, TEAM_LABELS, type PlanId, type TeamKey } from './PricingClient';

const CFG = {
  gst: 0.18,
  createOrderUrl: '', // Hook your backend API here
  workspaceDomain: 'augastam.in',
  trainingUrl: '#',
  appUrl: '#',
};

const NM = ['Customise', 'Your clinic', 'Pay', 'Get started'];
const SPECIALTIES = ['General medicine', 'Paediatrics', 'Gynaecology', 'Ophthalmology', 'ENT', 'Dermatology', 'Cardiology', 'Dental', 'Other'];
const PAY_METHODS = ['UPI', 'Cards', 'Netbanking', 'Wallets'];

const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

interface Customer {
  clinic?: string; doc?: string; mob?: string; em?: string;
  city?: string; sp?: string; gst?: string; tc?: boolean;
}

interface Cart {
  t: TeamKey; plan: PlanId; xd: number; xs: number; mig: number; wa: number;
}

export default function CheckoutModal({
  open, onClose, initialPlan, initialTeam,
}: {
  open: boolean; onClose: () => void; initialPlan: PlanId; initialTeam: TeamKey;
}) {
  const [step, setStep] = useState(1);
  const [cart, setCart] = useState<Cart>({ t: initialTeam, plan: initialPlan, xd: 0, xs: 0, mig: 0, wa: 0 });
  const [payMethod, setPayMethod] = useState('UPI');
  const [customer, setCustomer] = useState<Customer>({ sp: SPECIALTIES[0] });
  const [err, setErr] = useState('');
  const [done, setDone] = useState<number[]>([]);
  const [orderId, setOrderId] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(1);
      setCart({ t: initialTeam, plan: initialPlan, xd: 0, xs: 0, mig: 0, wa: 0 });
      setErr('');
      setPaying(false);
    }
  }, [open, initialPlan, initialTeam]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const plan = PLANS.find(p => p.id === cart.plan)!;
  const monthlyPlanPrice = plan.pr[cart.t];

  // Compute summary
  const L: [string, number][] = [[`${plan.n} plan, ${TEAM_LABELS[cart.t]}`, monthlyPlanPrice]];
  if (cart.xd) L.push([`${cart.xd} extra doctor(s)`, cart.xd * plan.xd]);
  if (cart.xs) L.push([`${cart.xs} extra staff`, cart.xs * plan.xs]);
  const mo = L.reduce((a, x) => a + x[1], 0);
  const O: [string, number][] = [['Assisted setup (one-time)', plan.setup]];
  if (cart.mig) O.push(['Data migration (one-time)', plan.mig]);
  if (cart.wa && plan.wa) O.push(['WhatsApp setup (one-time)', plan.wa]);
  const sub = mo + O.reduce((a, x) => a + x[1], 0);
  const g = sub * CFG.gst;
  const total = sub + g;

  const valid = () => {
    const e: string[] = [];
    if (!customer.clinic || customer.clinic.length < 2) e.push('Enter your clinic name.');
    if (!customer.doc || customer.doc.length < 2) e.push('Enter the doctor’s name.');
    if (!/^[6-9]\d{9}$/.test(customer.mob || '')) e.push('Enter a 10-digit Indian mobile number.');
    if (!/^\S+@\S+\.\S+$/.test(customer.em || '')) e.push('Enter a valid email address.');
    if (customer.gst && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/i.test(customer.gst))
      e.push('GSTIN looks incorrect. Leave it blank or check all 15 characters.');
    if (!customer.tc) e.push('Accept the terms to continue.');
    setErr(e[0] || '');
    return e.length === 0;
  };

  const pay = async () => {
    setPaying(true);
    setErr('');
    try {
      if (CFG.createOrderUrl) {
        const r = await fetch(CFG.createOrderUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            plan: cart.plan, team: cart.t, extraDoctors: cart.xd, extraStaff: cart.xs,
            migration: cart.mig, whatsapp: cart.wa, method: payMethod, customer, amount: total,
          }),
        });
        if (!r.ok) throw new Error();
      } else {
        await new Promise(r => setTimeout(r, 1400));
      }
      setOrderId('AUG' + Date.now().toString().slice(-8));
      setStep(4);
    } catch {
      setPaying(false);
      setErr('Payment could not start. Nothing was charged. Try again or call +91 8447846239.');
    }
  };

  const summaryEl = (
    <aside className={styles.sum}>
      <b>Order summary</b>
      {L.map(([k, val]) => (
        <div key={k}><span>{k}</span><span>{inr(val)}</span></div>
      ))}
      <div className={styles.mu}><span>Billed monthly</span><span>{inr(mo)}</span></div>
      {O.map(([k, val]) => (
        <div key={k}><span>{k}</span><span>{inr(val)}</span></div>
      ))}
      <div><span>GST (18%)</span><span>{inr(g)}</span></div>
      <div className={styles.t}><span>Due today</span><span>{inr(total)}</span></div>
    </aside>
  );

  return (
    <div className={`${styles.ov}${open ? ` ${styles.ovOn}` : ''}`} role="dialog" aria-modal="true" aria-label="Sign up and pay">
      <div className={styles.md}>
        <div className={styles.steps}>
          {NM.map((_, i) => <i key={i} className={i < step ? styles.d : ''} />)}
          <span>{NM[step - 1]}</span>
          <button className={styles.x} aria-label="Close" onClick={onClose}>×</button>
        </div>

        <div>
          {step === 1 && (
            <>
              <h3>Customise your plan</h3>
              <label className={styles.label}>Plan</label>
              <div className={styles.chips}>
                {PLANS.map(x => (
                  <button key={x.id} aria-pressed={x.id === cart.plan}
                    onClick={() => setCart(c => ({ ...c, plan: x.id, xd: 0, xs: 0, wa: x.wa ? c.wa : 0 }))}>
                    {x.n} {inr(x.pr[cart.t])}
                  </button>
                ))}
              </div>
              <label className={styles.label}>Team size</label>
              <div className={styles.chips}>
                {(Object.keys(TEAM_LABELS) as TeamKey[]).map(k => (
                  <button key={k} aria-pressed={cart.t === k} onClick={() => setCart(c => ({ ...c, t: k }))}>
                    {TEAM_LABELS[k]}
                  </button>
                ))}
              </div>

              {plan.xd ? (
                <>
                  <div className={styles.st}>
                    <button aria-label="Fewer" onClick={() => setCart(c => ({ ...c, xd: Math.max(0, c.xd - 1) }))}>−</button>
                    <b>{cart.xd}</b>
                    <button aria-label="More" onClick={() => setCart(c => ({ ...c, xd: Math.min(20, c.xd + 1) }))}>+</button>
                    <span>Extra doctors <span className={styles.mu}>{inr(plan.xd)}/month each</span></span>
                  </div>
                  <div className={styles.st}>
                    <button aria-label="Fewer" onClick={() => setCart(c => ({ ...c, xs: Math.max(0, c.xs - 1) }))}>−</button>
                    <b>{cart.xs}</b>
                    <button aria-label="More" onClick={() => setCart(c => ({ ...c, xs: Math.min(20, c.xs + 1) }))}>+</button>
                    <span>Extra staff <span className={styles.mu}>{inr(plan.xs)}/month each</span></span>
                  </div>
                </>
              ) : (
                <p className={styles.mu}>Need more doctors or staff? Value and Pro let you add them any time.</p>
              )}

              <label className={styles.ck}>
                <input type="checkbox" checked={!!cart.mig}
                  onChange={e => setCart(c => ({ ...c, mig: e.target.checked ? 1 : 0 }))} />
                <span>Move my existing patient data from my current EMR ({inr(plan.mig)} one-time, quoted after a data review)</span>
              </label>

              {(plan.wa || plan.id === 'pro') && (
                <label className={styles.ck}>
                  <input type="checkbox" checked={!!cart.wa}
                    onChange={e => setCart(c => ({ ...c, wa: e.target.checked ? 1 : 0 }))} />
                  <span>Set up WhatsApp reminders and prescriptions ({plan.wa ? inr(plan.wa) + ' one-time' : 'free on Pro'}, then ₹0.90 a message)</span>
                </label>
              )}

              <button className={styles.btn} onClick={() => setStep(2)}>Continue</button>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Tell us about your clinic</h3>
              <div className={styles.row}>
                <div>
                  <label className={styles.label} htmlFor="clinic">Clinic name</label>
                  <input id="clinic" value={customer.clinic || ''} onChange={e => setCustomer(c => ({ ...c, clinic: e.target.value }))} autoComplete="organization" />
                </div>
                <div>
                  <label className={styles.label} htmlFor="doc">Doctor name</label>
                  <input id="doc" value={customer.doc || ''} onChange={e => setCustomer(c => ({ ...c, doc: e.target.value }))} autoComplete="name" />
                </div>
              </div>
              <div className={styles.row}>
                <div>
                  <label className={styles.label} htmlFor="mob">Mobile number</label>
                  <input id="mob" inputMode="numeric" maxLength={10} value={customer.mob || ''} onChange={e => setCustomer(c => ({ ...c, mob: e.target.value }))} autoComplete="tel-national" />
                </div>
                <div>
                  <label className={styles.label} htmlFor="em">Email</label>
                  <input id="em" type="email" value={customer.em || ''} onChange={e => setCustomer(c => ({ ...c, em: e.target.value }))} autoComplete="email" />
                </div>
              </div>
              <div className={styles.row}>
                <div>
                  <label className={styles.label} htmlFor="city">City</label>
                  <input id="city" value={customer.city || ''} onChange={e => setCustomer(c => ({ ...c, city: e.target.value }))} />
                </div>
                <div>
                  <label className={styles.label} htmlFor="sp">Specialty</label>
                  <select id="sp" value={customer.sp} onChange={e => setCustomer(c => ({ ...c, sp: e.target.value }))}>
                    {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <label className={styles.label} htmlFor="gst">GSTIN (optional, for a tax invoice)</label>
              <input id="gst" maxLength={15} value={customer.gst || ''} onChange={e => setCustomer(c => ({ ...c, gst: e.target.value }))} />
              <label className={styles.ck}>
                <input type="checkbox" checked={!!customer.tc} onChange={e => setCustomer(c => ({ ...c, tc: e.target.checked }))} />
                <span>I agree to the terms of service and privacy policy of Akhil Systems.</span>
              </label>
              <div className={styles.err} role="alert">{err}</div>
              <div className={styles.row}>
                <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setStep(1)}>Back</button>
                <button className={styles.btn} onClick={() => { if (valid()) { setErr(''); setStep(3); } }}>Continue to payment</button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h3>Pay securely</h3>
              <p className={styles.mu}>Choose how you want to pay. You will complete the payment on our secure gateway page.</p>
              <div className={styles.chips}>
                {PAY_METHODS.map(m => (
                  <button key={m} aria-pressed={payMethod === m} onClick={() => setPayMethod(m)}>{m}</button>
                ))}
              </div>
              <p>Paying <b>{inr(total)}</b> today for <b>{customer.clinic}</b>. From next month: <b>{inr(mo * (1 + CFG.gst))}</b> including GST.</p>
              <div className={styles.err} role="alert">{err}</div>
              <div className={styles.row}>
                <button className={`${styles.btn} ${styles.btnGhost}`} onClick={() => setStep(2)}>Back</button>
                <button className={styles.btn} disabled={paying} onClick={pay}>
                  {paying ? 'Creating your workspace…' : `Pay ${inr(total)}`}
                </button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className={styles.ok}>✓</div>
              <h3>You’re in, {(customer.doc || '').split(' ')[0]}. Your clinic workspace is ready.</h3>
              <p className={styles.mu}>Order {orderId}. A receipt and login details are on the way to {customer.em} and +91 {customer.mob}.</p>
              <p><b>Your workspace:</b> https://{((customer.clinic || 'myclinic').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30))}.{CFG.workspaceDomain}</p>
              <a className={styles.btn} style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }} href={CFG.appUrl}>Open my workspace</a>
              <h3 style={{ marginTop: 22, fontSize: 20 }}>Get started in 7 steps</h3>
              <div className={styles.bar}><i style={{ width: `${(done.length / 7) * 100}%` }} /></div>
              {[
                'Complete your clinic profile and letterhead',
                'Add your doctors and staff logins',
                'Pick your specialty templates',
                `Book your free ${plan.id === 'starter' ? '60' : '120'}-minute training`,
                `Import existing patients${cart.mig ? ' (our team will contact you)' : ''}`,
                'Connect WhatsApp for reminders',
                'Run your first AI-assisted consultation',
              ].map((t, i) => (
                <label key={i} className={styles.ck}>
                  <input type="checkbox" checked={done.includes(i)}
                    onChange={e => setDone(e.target.checked ? [...done, i] : done.filter(x => x !== i))} />
                  <span>{t}</span>
                </label>
              ))}
              <a href={CFG.trainingUrl} className={`${styles.btn} ${styles.btnGhost}`} style={{ display: 'block', textAlign: 'center', textDecoration: 'none', marginTop: 10 }}>
                Book my training session
              </a>
            </>
          )}
        </div>

        {step < 4 ? summaryEl : (
          <aside className={styles.sum}>
            <b>Need a hand?</b>
            <p>Call +91 8447846239 or write to sales@akhilsystems.com.</p>
          </aside>
        )}
      </div>
    </div>
  );
}