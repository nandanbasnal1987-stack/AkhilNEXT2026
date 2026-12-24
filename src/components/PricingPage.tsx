// components/PricingPage.tsx
"use client";

import { useMemo, useState } from "react";
import {
  CFG, TEAMS, PLANS, ADDONS, COMPARE, FAQ, HERO, SPECIALTIES, PAY_METHODS, STEPS,
  inr, getPlan,
  type PlanId, type TeamKey,
} from "@/data/pricing";
import "../styles/pricing.css";

type CheckoutState = {
  step: 1 | 2 | 3 | 4;
  plan: PlanId;
  team: TeamKey;
  xd: number;
  xs: number;
  mig: 0 | 1;
  wa: 0 | 1;
  pay: (typeof PAY_METHODS)[number];
  c: { clinic?: string; doc?: string; mob?: string; em?: string; city?: string; sp?: string; gst?: string; tc?: boolean };
  done: number[];
  order?: string;
};

export default function PricingPage() {
  const [team, setTeam] = useState<TeamKey>("b");
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<CheckoutState>({
    step: 1, plan: "value", team: "b", xd: 0, xs: 0, mig: 0, wa: 0,
    pay: "UPI", c: {}, done: [],
  });

  const plan = getPlan(s.plan);
  const price = (id: PlanId, t: TeamKey) => getPlan(id).pr[t];

  const sum = useMemo(() => {
    const p = getPlan(s.plan);
    const m = p.pr[team];
    const L: [string, number][] = [[`${p.n} plan, ${TEAMS[team]}`, m]];
    if (s.xd) L.push([`${s.xd} extra doctor(s)`, s.xd * p.xd]);
    if (s.xs) L.push([`${s.xs} extra staff`, s.xs * p.xs]);
    const mo = L.reduce((a, x) => a + x[1], 0);
    const O: [string, number][] = [["Assisted setup (one-time)", p.setup]];
    if (s.mig) O.push(["Data migration (one-time)", p.mig]);
    if (s.wa && p.wa) O.push(["WhatsApp setup (one-time)", p.wa]);
    const sub = mo + O.reduce((a, x) => a + x[1], 0);
    const g = sub * CFG.gst;
    return { L, O, mo, sub, g, total: sub + g };
  }, [s.plan, s.xd, s.xs, s.mig, s.wa, team]);

  const start = (id: PlanId) => {
    setS((v) => ({ ...v, plan: id, step: 1, xd: 0, xs: 0 }));
    setOpen(true);
  };

  return (
    <div className="w">
      {/* ---------- HERO ---------- */}
      <header className="hero">
        <h1>{HERO.title}</h1>
        <p>{HERO.subtitle}</p>
        <div className="strip">{HERO.strip.map((x) => <span key={x}>{x}</span>)}</div>
        <div className="seg" role="group" aria-label="Choose your team size">
          {(Object.keys(TEAMS) as TeamKey[]).map((k) => (
            <button key={k} aria-pressed={team === k} onClick={() => setTeam(k)}>{TEAMS[k]}</button>
          ))}
        </div>
        <div className="mu" style={{ fontSize: 14 }}>Choose your team size and every price below updates.</div>
      </header>

      {/* ---------- PLAN CARDS ---------- */}
      <div className="grid">
        {PLANS.map((p) => (
          <div key={p.id} className={`card${p.pop ? " pop" : ""}`}>
            {p.pop ? <span className="badge">Most popular</span> : null}
            <h3>{p.n}</h3>
            <span className="mu">{p.tg}</span>
            <div className="price"><b>{inr(p.pr[team])}</b><span> /month</span></div>
            <p className="pd">About {inr(p.pr[team] / 30)} a day</p>
            <p className="su">+ {inr(p.setup)} one-time assisted setup. Excl. 18% GST.</p>
            <button className={`btn${p.pop ? "" : " ghost"}`} onClick={() => start(p.id)}>
              Start with {p.n}
            </button>
            <ul className="mini">
              {p.mini.map((m) => <li key={m[0]}>{m[0]}<b>{m[1]}</b></li>)}
            </ul>
            <p className="inc">{p.inc}</p>
            <ul className="f">{p.f.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>

      {/* ---------- ADD-ON TABLE ---------- */}
      <section>
        <h2>Every charge, in plain sight</h2>
        <p className="mu">No surprise line items. All prices exclude 18% GST.</p>
        <div className="tw">
          <table>
            <thead>
              <tr><th></th><th>Starter</th><th className="us">Value</th><th>Pro</th></tr>
            </thead>
            <tbody>
              {ADDONS.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td><td>{r[1]}</td><td className="us">{r[2]}</td><td>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- COMPARISON TABLE ---------- */}
      <section>
        <h2>How Augastam Clinic compares</h2>
        <p className="mu">Public pricing and plan features of two popular clinic EMRs, side by side.</p>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th></th><th className="us">Augastam Value</th><th className="us">Augastam Pro</th>
                <th>Eka Care Doc Pro</th><th>Healthplix Elite</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r[0]}>
                  <td>{r[0]}</td>
                  {r.slice(1).map((x, i) => (
                    <td key={i} className={i < 2 ? "us" : undefined}>{cmp(x)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section>
        <h2>Questions before you buy</h2>
        {FAQ.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>

      {/* ---------- CTA ---------- */}
      <div className="cta">
        <h2>Your first AI-written consultation note is a few minutes away.</h2>
        <button className="btn" onClick={() => start("value")}>Start with the Value plan</button>
      </div>

      <footer>
        © Akhil Systems Pvt. Ltd. | www.akhilsystems.com | {CFG.supportEmail} | {CFG.supportPhone}
      </footer>

      {/* ---------- CHECKOUT MODAL ---------- */}
      {open && (
        <div className="ov on" role="dialog" aria-modal="true" aria-label="Sign up and pay">
          <div className="md">
            <div className="steps">
              {STEPS.map((_, i) => <i key={i} className={i < s.step ? "d" : ""} />)}
              <span>{STEPS[s.step - 1]}</span>
              <button className="x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            </div>
            <CheckoutBody
              s={s} setS={setS} plan={plan} team={team} sum={sum}
              onPay={async () => {
                if (CFG.createOrderUrl) {
                  const r = await fetch(CFG.createOrderUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      plan: s.plan, team, extraDoctors: s.xd, extraStaff: s.xs,
                      migration: s.mig, whatsapp: s.wa, method: s.pay,
                      customer: s.c, amount: sum.total,
                    }),
                  });
                  if (!r.ok) throw new Error("order failed");
                } else {
                  await new Promise((r) => setTimeout(r, 1400));
                }
                const order = "AUG" + Date.now().toString().slice(-8);
                setS((v) => ({ ...v, order, step: 4 }));
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- tiny helpers ---------- */
function cmp(x: string) {
  if (x === "Y") return <span className="y">✓</span>;
  if (x === "N") return <span className="n">✗</span>;
  if (x === "L") return <>Limited</>;
  return <>{x}</>;
}

/* ---------- checkout body (step 1–4) ---------- */
function CheckoutBody({
  s, setS, plan, team, sum, onPay,
}: {
  s: CheckoutState;
  setS: React.Dispatch<React.SetStateAction<CheckoutState>>;
  plan: ReturnType<typeof getPlan>;
  team: TeamKey;
  sum: { L: [string, number][]; O: [string, number][]; mo: number; sub: number; g: number; total: number };
  onPay: () => Promise<void>;
}) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (patch: Partial<CheckoutState>) => setS((v) => ({ ...v, ...patch }));

  const validate = () => {
    const c = s.c;
    const e: string[] = [];
    if (!c.clinic || c.clinic.length < 2) e.push("Enter your clinic name.");
    if (!c.doc || c.doc.length < 2) e.push("Enter the doctor’s name.");
    if (!/^[6-9]\d{9}$/.test(c.mob || "")) e.push("Enter a 10-digit Indian mobile number.");
    if (!/^\S+@\S+\.\S+$/.test(c.em || "")) e.push("Enter a valid email address.");
    if (c.gst && !/^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/i.test(c.gst))
      e.push("GSTIN looks incorrect. Leave it blank or check all 15 characters.");
    if (!c.tc) e.push("Accept the terms to continue.");
    setErr(e[0] || "");
    return e.length === 0;
  };

  const summary = (
    <aside className="sum">
      <b>Order summary</b>
      {sum.L.map((x) => <div key={x[0]}><span>{x[0]}</span><span>{inr(x[1])}</span></div>)}
      <div className="mu"><span>Billed monthly</span><span>{inr(sum.mo)}</span></div>
      {sum.O.map((x) => <div key={x[0]}><span>{x[0]}</span><span>{inr(x[1])}</span></div>)}
      <div><span>GST (18%)</span><span>{inr(sum.g)}</span></div>
      <div className="t"><span>Due today</span><span>{inr(sum.total)}</span></div>
    </aside>
  );

  if (s.step === 4) {
    const L = [
      "Complete your clinic profile and letterhead",
      "Add your doctors and staff logins",
      "Pick your specialty templates",
      `Book your free ${plan.id === "starter" ? "60" : "120"}-minute training`,
      "Import existing patients" + (s.mig ? " (our team will contact you)" : ""),
      "Connect WhatsApp for reminders",
      "Run your first AI-assisted consultation",
    ];
    const n = s.done.length;
    const slug = (s.c.clinic || "myclinic").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30);
    return (
      <>
        <div>
          <div className="ok">✓</div>
          <h3>You’re in, {(s.c.doc || "").split(" ")[0]}. Your clinic workspace is ready.</h3>
          <p className="mu">
            Order {s.order}. A receipt and login details are on the way to {s.c.em} and +91 {s.c.mob}.
          </p>
          <p><b>Your workspace:</b> https://{slug}.{CFG.workspaceDomain}</p>
          <a className="btn" style={{ display: "block", textAlign: "center", textDecoration: "none" }} href={CFG.appUrl}>
            Open my workspace
          </a>
          <h3 style={{ marginTop: 22, fontSize: 20 }}>Get started in 7 steps</h3>
          <div className="bar"><i style={{ width: `${(n / 7) * 100}%` }} /></div>
          {L.map((t, i) => (
            <label className="ck" key={i}>
              <input
                type="checkbox"
                checked={s.done.includes(i)}
                onChange={(e) =>
                  update({ done: e.target.checked ? [...s.done, i] : s.done.filter((x) => x !== i) })
                }
              />
              <span>{t}</span>
            </label>
          ))}
          <a href={CFG.trainingUrl} className="btn ghost" style={{ display: "block", textAlign: "center", textDecoration: "none", marginTop: 10 }}>
            Book my training session
          </a>
        </div>
        <aside className="sum">
          <b>Need a hand?</b>
          <p>Call {CFG.supportPhone} or write to {CFG.supportEmail}.</p>
        </aside>
      </>
    );
  }

  return (
    <>
      <div>
        {s.step === 1 && (
          <>
            <h3>Customise your plan</h3>
            <label>Plan</label>
            <div className="chips">
              {PLANS.map((x) => (
                <button key={x.id} aria-pressed={x.id === s.plan} onClick={() => update({ plan: x.id, xd: 0, xs: 0 })}>
                  {x.n} {inr(x.pr[team])}
                </button>
              ))}
            </div>
            <label>Team size</label>
            <div className="chips">
              {(Object.keys(TEAMS) as TeamKey[]).map((k) => (
                <button key={k} aria-pressed={team === k} onClick={() => update({ team: k })}>{TEAMS[k]}</button>
              ))}
            </div>
            {plan.xd ? (
              <>
                <Stepper label="Extra doctors" k="xd" value={s.xd} unit={plan.xd} onChange={(v) => update({ xd: v })} />
                <Stepper label="Extra staff" k="xs" value={s.xs} unit={plan.xs} onChange={(v) => update({ xs: v })} />
              </>
            ) : (
              <p className="mu">Need more doctors or staff? Value and Pro let you add them any time.</p>
            )}
            <label className="ck">
              <input type="checkbox" checked={!!s.mig} onChange={(e) => update({ mig: e.target.checked ? 1 : 0 })} />
              <span>Move my existing patient data from my current EMR ({inr(plan.mig)} one-time, quoted after a data review)</span>
            </label>
            {(plan.wa || plan.id === "pro") && (
              <label className="ck">
                <input type="checkbox" checked={!!s.wa} onChange={(e) => update({ wa: e.target.checked ? 1 : 0 })} />
                <span>
                  Set up WhatsApp reminders and prescriptions ({plan.wa ? inr(plan.wa) + " one-time" : "free on Pro"}, then ₹0.90 a message)
                </span>
              </label>
            )}
            <button className="btn" onClick={() => update({ step: 2 })}>Continue</button>
          </>
        )}

        {s.step === 2 && (
          <>
            <h3>Tell us about your clinic</h3>
            <div className="row">
              <div><label htmlFor="clinic">Clinic name</label>
                <input id="clinic" value={s.c.clinic || ""} autoComplete="organization"
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, clinic: e.target.value } }))} /></div>
              <div><label htmlFor="doc">Doctor name</label>
                <input id="doc" value={s.c.doc || ""} autoComplete="name"
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, doc: e.target.value } }))} /></div>
            </div>
            <div className="row">
              <div><label htmlFor="mob">Mobile number</label>
                <input id="mob" inputMode="numeric" maxLength={10} value={s.c.mob || ""} autoComplete="tel-national"
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, mob: e.target.value } }))} /></div>
              <div><label htmlFor="em">Email</label>
                <input id="em" type="email" value={s.c.em || ""} autoComplete="email"
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, em: e.target.value } }))} /></div>
            </div>
            <div className="row">
              <div><label htmlFor="city">City</label>
                <input id="city" value={s.c.city || ""}
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, city: e.target.value } }))} /></div>
              <div><label htmlFor="sp">Specialty</label>
                <select id="sp" value={s.c.sp || SPECIALTIES[0]}
                  onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, sp: e.target.value } }))}>
                  {SPECIALTIES.map((x) => <option key={x}>{x}</option>)}
                </select></div>
            </div>
            <label htmlFor="gst">GSTIN (optional, for a tax invoice)</label>
            <input id="gst" maxLength={15} value={s.c.gst || ""}
              onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, gst: e.target.value } }))} />
            <label className="ck">
              <input type="checkbox" checked={!!s.c.tc}
                onChange={(e) => setS((v) => ({ ...v, c: { ...v.c, tc: e.target.checked } }))} />
              <span>I agree to the terms of service and privacy policy of Akhil Systems.</span>
            </label>
            <div className="err" role="alert">{err}</div>
            <div className="row">
              <button className="btn ghost" onClick={() => update({ step: 1 })}>Back</button>
              <button className="btn" onClick={() => { if (validate()) update({ step: 3 }); }}>Continue to payment</button>
            </div>
          </>
        )}

        {s.step === 3 && (
          <>
            <h3>Pay securely</h3>
            <p className="mu">Choose how you want to pay. You will complete the payment on our secure gateway page.</p>
            <div className="chips">
              {PAY_METHODS.map((m) => (
                <button key={m} aria-pressed={s.pay === m} onClick={() => update({ pay: m })}>{m}</button>
              ))}
            </div>
            <p>
              Paying <b>{inr(sum.total)}</b> today for <b>{s.c.clinic}</b>.
              From next month: <b>{inr(sum.mo * (1 + CFG.gst))}</b> including GST.
            </p>
            <div className="err" role="alert">{err}</div>
            <div className="row">
              <button className="btn ghost" onClick={() => update({ step: 2 })}>Back</button>
              <button className="btn" disabled={busy} onClick={async () => {
                setBusy(true);
                try { await onPay(); }
                catch { setErr("Payment could not start. Nothing was charged. Try again or call " + CFG.supportPhone); }
                finally { setBusy(false); }
              }}>
                {busy ? "Creating your workspace…" : `Pay ${inr(sum.total)}`}
              </button>
            </div>
          </>
        )}
      </div>
      {summary}
    </>
  );
}

function Stepper({ label, value, unit, onChange }: {
  label: string; k: string; value: number; unit: number; onChange: (v: number) => void;
}) {
  return (
    <div className="st">
      <button aria-label="Fewer" onClick={() => onChange(Math.max(0, Math.min(20, value - 1)))}>−</button>
      <b>{value}</b>
      <button aria-label="More" onClick={() => onChange(Math.max(0, Math.min(20, value + 1)))}>+</button>
      <span>{label} <span className="mu">{inr(unit)}/month each</span></span>
    </div>
  );
}