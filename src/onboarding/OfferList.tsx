'use client';

import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import type { PricingOffer, Quote } from './api/onboarding';

/** How many offers show before "Show all": one row of the popup. */
const FIRST = 3;

/** "Ends today", "Ends tomorrow" or "Ends 3 Jan", by the visitor's own calendar. */
function endsOn(iso: string | null): { text: string; soon: boolean } {
  if (!iso) return { text: '', soon: false };
  const end = new Date(iso);
  const now = new Date();
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const days = Math.round((day(end) - day(now)) / 86_400_000);
  if (days <= 0) return { text: 'Ends today', soon: true };
  if (days === 1) return { text: 'Ends tomorrow', soon: true };
  const year = end.getFullYear() === now.getFullYear() ? undefined : 'numeric';
  return { text: `Ends ${end.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year })}`, soon: false };
}

function discountText(o: PricingOffer, money: (n: number) => string) {
  if (o.discount_type === 'percent') return `${o.value}% off${o.max_discount ? `, up to ${money(o.max_discount)}` : ''}`;
  try {
    return `${o.value.toLocaleString(undefined, { style: 'currency', currency: o.currency || 'USD', minimumFractionDigits: 0 })} off`;
  } catch {
    return `${o.currency} ${o.value} off`; // the currency is typed in by an admin and may not be a real code
  }
}

/** The label only when it says more than the code does ("Test 100" next to TEST100 says nothing new). */
const plain = (s: string) => s.replace(/[^a-z0-9]/gi, '').toUpperCase();
const titleOf = (o: PricingOffer) => o.banner || (plain(o.label) === plain(o.code) ? '' : o.label);

/** Offers that apply by themselves first, then percentages before fixed amounts, the biggest first: only a few show at once. */
const bestFirst = (a: PricingOffer, b: PricingOffer) =>
  Number(a.kind === 'coupon') - Number(b.kind === 'coupon') || Number(a.discount_type === 'fixed') - Number(b.discount_type === 'fixed') || b.value - a.value;

/** The offers running, one card each: what it takes off, when it ends, and for a coupon its code with an Apply button. */
export default function OfferList({ offers, quote, busy, couponCode, canApply, money, onApply, onRemove }: {
  offers: PricingOffer[];
  quote: Quote | null;
  busy: boolean;
  couponCode: string;
  /** False when the chosen plan has nothing to discount (free). */
  canApply: boolean;
  money: (n: number) => string;
  onApply: (code: string) => void;
  onRemove: () => void;
}) {
  const [all, setAll] = useState(false);
  // the applied coupon stays in view even when it is past the first row
  const sorted = [...offers].sort(bestFirst);
  const shown = all ? sorted : sorted.filter((o, i) => i < FIRST || o.code === couponCode);

  return (
    <div className="pl-offers">
      <div className="pl-offers-h">
        <Sparkles size={15} aria-hidden="true" /> Offers for you
        {offers.length > FIRST && <button type="button" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${offers.length}`}</button>}
      </div>
      <ul>
        {shown.map((o) => {
          const coupon = o.kind === 'coupon';
          const picked = coupon && couponCode === o.code;
          const applied = canApply && !busy && (!coupon || picked) && !!quote?.offers_applied.some((x) => x.code === o.code);
          const answer = picked && !busy && quote?.coupon?.code === o.code ? quote.coupon : null;
          const ends = endsOn(o.valid_to);
          const title = titleOf(o);
          return (
            <li key={o.code} className={`pl-offer${applied ? ' on' : ''}`}>
              <div className="pl-offer-top">
                <b>{discountText(o, money)}</b>
                {applied
                  ? <small className="ok"><Check size={12} aria-hidden="true" /> Applied</small>
                  : <small className={ends.soon ? 'soon' : undefined}>{ends.text}</small>}
              </div>
              {title && <p>{title}</p>}
              {o.billing_cycle && o.billing_cycle !== 'any' && <p>{o.billing_cycle === 'annual' ? 'Annual' : 'Monthly'} billing only</p>}
              <div className="pl-offer-row">
                {coupon ? <span className="pl-offer-code">{o.code}</span> : <span className="pl-offer-auto">No code needed</span>}
                {coupon && canApply && (picked
                  ? <button type="button" className="pl-offer-btn ghost" aria-label={`Remove coupon ${o.code}`} onClick={onRemove}>Remove</button>
                  : <button type="button" className="pl-offer-btn" aria-label={`Apply coupon ${o.code}`} onClick={() => onApply(o.code)}>Apply</button>)}
              </div>
              {!applied && answer?.reason && <p className={answer.valid ? 'pl-note' : 'pl-bad'}>{answer.reason}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
