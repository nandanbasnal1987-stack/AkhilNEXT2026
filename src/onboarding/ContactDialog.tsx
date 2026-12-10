'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, Copy, Loader2, X } from 'lucide-react';
import { ApiError, api } from './api/onboarding';
import { Field } from './onboardUi';
import { contactPhoneError, DEFAULT_DIAL, joinPhone, splitPhone } from './geo';
import PhoneCode from './PhoneCode';
import { trackEvent } from '@/lib/analytics';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Values { name: string; email_id: string; phone: string; organisation: string; facilities: string; message: string }
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', email_id: '', phone: '', organisation: '', facilities: '', message: '' };

function check(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name.';
  if (!v.email_id.trim()) e.email_id = 'Enter your email address.';
  else if (!EMAIL_RE.test(v.email_id.trim())) e.email_id = 'Enter a valid email address.';
  if (v.phone.trim()) e.phone = contactPhoneError(v.phone);
  if (v.organisation.trim().length < 2) e.organisation = 'Enter your organisation name.';
  if (v.facilities.trim() && !/^[0-9]{1,5}$/.test(v.facilities.trim())) e.facilities = 'Enter a number, for example 12.';
  (Object.keys(e) as (keyof Values)[]).forEach((k) => { if (!e[k]) delete e[k]; });
  return e;
}

/** "Contact us" for the Custom plan: a short enquiry form, not the onboarding application. */
export default function ContactDialog({ onClose }: { onClose: () => void }) {
  const [v, setV] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [showErrors, setShowErrors] = useState(false);
  const [serverErrors, setServerErrors] = useState<Errors>({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [reference, setReference] = useState('');
  const [copied, setCopied] = useState(false);
  // phone with a country code picker (India +91 by default), stored like the wizard's: see joinPhone in geo.ts
  const [cc, setCc] = useState({ iso: DEFAULT_DIAL.iso, dial: DEFAULT_DIAL.dial });
  const phoneLocal = cc.dial === DEFAULT_DIAL.dial || !v.phone.startsWith(cc.dial) ? v.phone : v.phone.slice(cc.dial.length).trimStart();
  const setPhone = (e: { target: { value: string } }) => {
    const raw = e.target.value.replace(/[^\d\s()+-]/g, '');
    const sp = raw.trim().startsWith('+') ? splitPhone(raw) : null;
    if (sp) setCc({ iso: sp.iso, dial: sp.dial });
    setV((p) => ({ ...p, phone: sp ? joinPhone(sp.dial, sp.national) : joinPhone(cc.dial, raw) }));
    if (serverErrors.phone) setServerErrors((p) => ({ ...p, phone: undefined }));
  };
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !busy) onClose(); };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => dialog.current?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true }), 60);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); clearTimeout(t); };
  }, [busy, onClose]);

  const current = check(v);
  const err = (k: keyof Values) => serverErrors[k] ?? (showErrors || touched[k] ? current[k] : undefined);
  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setV((p) => ({ ...p, [k]: value }));
    if (serverErrors[k]) setServerErrors((p) => ({ ...p, [k]: undefined }));
  };
  const blur = (k: keyof Values) => () => setTouched((p) => ({ ...p, [k]: true }));
  const bind = (k: keyof Values) => ({ id: `c-${k}`, value: v[k], onChange: set(k), onBlur: blur(k), 'aria-invalid': err(k) ? true : undefined });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setShowErrors(true);
    setFormError('');
    if (Object.keys(current).length) {
      dialog.current?.querySelector<HTMLElement>('[data-invalid="true"] input, [data-invalid="true"] textarea')?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await api.contact({ ...v, name: v.name.trim(), email_id: v.email_id.trim(), phone: v.phone.trim(), organisation: v.organisation.trim(), facilities: v.facilities.trim(), message: v.message.trim() });
      setReference(res?.reference ?? '');
      trackEvent('generate_lead', { form: 'contact_enquiry', plan: 'custom', reference: res?.reference ?? '' });
      setSent(true);
    } catch (ex) {
      if (ex instanceof ApiError) {
        setServerErrors(ex.errors as Errors);
        setFormError(ex.message);
      } else setFormError('Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-bg" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div className="w-dialog" role="dialog" aria-modal="true" aria-labelledby="c-title" ref={dialog}>
        <div className="w-head">
          <button type="button" className="ob-icon-btn w-x" aria-label="Close" onClick={onClose} disabled={busy}><X size={18} /></button>
          <h2 id="c-title">Contact us</h2>
          <p>Tell us about your network. Our team will get back to you about the Custom plan.</p>
        </div>

        {sent ? (
          // same look as the wizard's success screen (.w-ok in onboarding.css); plain <div>s because of the site's global <section> CSS
          <div className="w-ok c-ok">
            <div className="w-ok-hero">
              <span className="w-ok-icon"><Check size={26} /></span>
              <h3>Thank you!</h3>
              <p className="w-ok-sub">
                We have received your enquiry and sent a confirmation to <b>{v.email_id.trim()}</b>. Our team will contact you shortly about the Custom plan.
              </p>
            </div>
            {reference && (
              <div className="w-ok-ref">
                <div className="w-ok-refmain">
                  <small>Your reference</small>
                  <strong>{reference}</strong>
                </div>
                <button
                  type="button"
                  className={`w-ok-copy${copied ? ' on' : ''}`}
                  onClick={() => { void navigator.clipboard?.writeText(reference).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => undefined); }}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}
            <div className="row o-center"><button type="button" className="ob-btn ob-btn-primary" onClick={onClose}>Close</button></div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="w-form">
            <div className="w-body c-body">
              {/* compact fields as in the wizard, 2 per row: name | email, then phone / organisation / facilities beside the message box,
                  which runs down to the footer (areas in onboarding.css .c-grid; one column on phones) */}
              <div className="w-fields w-compact c-grid">
                <Field label="Your Name" htmlFor="c-name" required className="c-a-name" error={err('name')}>
                  <input {...bind('name')} placeholder="e.g. Dr. Asha Rawat" autoComplete="name" maxLength={100} />
                </Field>
                <Field label="Email" htmlFor="c-email_id" required className="c-a-email" error={err('email_id')}>
                  <input {...bind('email_id')} type="email" placeholder="e.g. admin@yourclinic.in" autoComplete="email" inputMode="email" maxLength={120} />
                </Field>
                <Field label="Phone (optional)" htmlFor="c-phone" className="c-a-phone" error={err('phone')}>
                  <div className="w-tel">
                    <PhoneCode id="c-phone" iso={cc.iso} dial={cc.dial} invalid={!!err('phone')}
                      onPick={(c) => { setCc({ iso: c.iso, dial: c.dial }); setV((p) => ({ ...p, phone: joinPhone(c.dial, phoneLocal) })); }} />
                    <input {...bind('phone')} value={phoneLocal} onChange={setPhone} type="tel"
                      placeholder={cc.dial === DEFAULT_DIAL.dial ? 'e.g. 9876543210' : 'Phone number'} autoComplete="tel-national" inputMode="tel" maxLength={18} />
                  </div>
                </Field>
                <Field label="Organisation" htmlFor="c-organisation" required className="c-a-org" error={err('organisation')}>
                  <input {...bind('organisation')} placeholder="e.g. Sunshine Healthcare Network" autoComplete="organization" maxLength={120} />
                </Field>
                <Field label="Number of Facilities" htmlFor="c-facilities" className="c-a-fac" error={err('facilities')}>
                  <input {...bind('facilities')} placeholder="e.g. 12 (optional)" inputMode="numeric" maxLength={5} />
                </Field>
                <Field label="How can we help?" htmlFor="c-message" className="c-msg">
                  <textarea {...bind('message')} rows={5} maxLength={1000} placeholder="Optional. e.g. We run 12 hospitals and need a custom workflow and API access." />
                </Field>
              </div>
              {formError && <p className="o-alert" role="alert">{formError}</p>}
            </div>
            <div className="w-foot">
              <button type="button" className="ob-btn ob-btn-outline" disabled={busy} onClick={onClose}>Cancel</button>
              <button type="submit" className="ob-btn ob-btn-primary" disabled={busy}>
                {busy ? <><Loader2 size={16} className="spin" /> Sending…</> : <>Send enquiry <ArrowRight size={16} /></>}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
