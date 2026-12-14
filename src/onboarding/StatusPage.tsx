'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ClipboardList, Loader2, Search, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { ApiError, api } from './api/onboarding';
import type { PublicStatus } from './api/onboarding';
import ProgressTracker from './ProgressTracker';
import { Field, StatusBadge } from './onboardUi';

/**
 * The "Track your application" popup: reference number + the email used to apply, then the same pipeline the applicant saw
 * after submitting. Same look as the wizard / Contact us (w-bg, w-dialog, w-head, compact fields, w-foot; the result is a
 * w-sum card like the step 4 review). Plain <div>s only: the site's global <header>/<section> CSS bleeds into the popup.
 */
export default function StatusPanel({ onApply, onClose }: { onApply: () => void; onClose: () => void }) {
  const [ref, setRef] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [found, setFound] = useState<PublicStatus | null>(null);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const ready = ref.trim().length >= 4 && emailOk;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true);
    setError('');
    setFound(null);
    try {
      const res = await api.status(ref.trim().toUpperCase(), email.trim());
      setFound(res);
      trackEvent('onboarding_status_check', { status: res.status });
    } catch (err) {
      setError(err instanceof ApiError && err.statusCode === 404
        ? "We couldn't find an application with those details. Check the reference number and the email you applied with."
        : 'We could not check the status right now. Please try again in a moment.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-bg" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="w-dialog st-dialog" role="dialog" aria-modal="true" aria-labelledby="st-title">
        <div className="w-head">
          <button type="button" className="ob-icon-btn w-x" aria-label="Close" onClick={onClose}><X size={18} /></button>
          <h2 id="st-title">Track your application</h2>
          <p>Enter the reference number from your confirmation email.</p>
        </div>

        <form onSubmit={(e) => void submit(e)} noValidate className="w-form">
          <div className="w-body st-body">
            <div className="w-fields w-compact st-grid">
              <Field label="Reference number" htmlFor="st-ref" required>
                <input id="st-ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. ONB-20261103-7KQ2X"
                  autoComplete="off" spellCheck={false} autoFocus />
              </Field>
              <Field label="Email used to apply" htmlFor="st-email" required error={email && !emailOk ? 'Enter a valid email address.' : undefined}>
                <input id="st-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="e.g. admin@yourclinic.in"
                  autoComplete="email" inputMode="email" aria-invalid={email && !emailOk ? true : undefined} />
              </Field>
            </div>
            {error && <p className="o-alert" role="alert">{error}</p>}

            {found && (
              <div className="w-sum st-res" role="group" aria-label="Application status" aria-live="polite">
                <div className="w-sum-h">
                  <span className="w-sum-ic"><ClipboardList size={15} /></span>
                  <h3>Application status</h3>
                  <StatusBadge status={found.status} />
                </div>
                <dl>
                  <div><dt>Clinic</dt><dd>{found.clinic_name}</dd></div>
                  <div><dt>Reference</dt><dd className="st-mono">{found.reference_number}</dd></div>
                </dl>
                <ProgressTracker requestId={found.request_id} initial={found.status} />
              </div>
            )}
          </div>

          <div className="w-foot">
            <p className="st-apply">Haven&apos;t applied yet? <a href="#" onClick={(e) => { e.preventDefault(); onApply(); }}>Start an application <ArrowRight size={14} /></a></p>
            <button type="submit" className="ob-btn ob-btn-primary" disabled={!ready || busy}>
              {busy ? <><Loader2 size={16} className="spin" /> Checking…</> : <><Search size={16} /> Check status</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
