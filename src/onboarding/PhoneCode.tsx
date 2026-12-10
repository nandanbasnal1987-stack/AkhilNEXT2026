'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { DEFAULT_DIAL, isMainOfDial, loadDialCodes } from './geo';
import type { DialCode } from './geo';

/** Small flag image (free flag CDN); the code is shown next to it, so a flag that does not load hides itself. */
function Flag({ iso }: { iso: string }) {
  const [bad, setBad] = useState(false);
  useEffect(() => setBad(false), [iso]);
  if (!iso || bad) return null;
  const c = iso.toLowerCase();
  return <img className="w-tel-flag" src={`https://flagcdn.com/w20/${c}.png`} srcSet={`https://flagcdn.com/w40/${c}.png 2x`} width={20} height={15} alt="" loading="lazy" onError={() => setBad(true)} />;
}

/**
 * Country code button in front of the phone number (India +91 by default). Opens a searchable list of every country
 * (name, code or ISO letters); arrow keys and Enter pick, Escape closes. The list floats in the .ob-root layer like SearchSelect's.
 */
export default function PhoneCode({ id, iso, dial, invalid, onPick }: {
  id: string;
  iso: string;
  dial: string;
  invalid?: boolean;
  onPick: (c: DialCode) => void;
}) {
  const [codes, setCodes] = useState<DialCode[]>([DEFAULT_DIAL]);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [hi, setHi] = useState(0);
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let live = true;
    loadDialCodes().then((all) => { if (live && all.length) setCodes(all); }).catch(() => { /* India only */ });
    return () => { live = false; };
  }, []);

  const current = codes.find((c) => c.iso === iso && c.dial === dial) ?? codes.find((c) => c.dial === dial) ?? { iso, name: '', dial };
  const q = text.trim().toLowerCase().replace(/^\+/, '');
  // a typed code lists its exact match first, the main country of a shared code ("+44": United Kingdom) before the others
  const shown = useMemo(() => {
    if (!q) return codes;
    const hits = codes.filter((c) => c.name.toLowerCase().includes(q) || c.dial.slice(1).startsWith(q) || c.iso.toLowerCase() === q);
    if (!/^\d+$/.test(q)) return hits;
    const rank = (c: DialCode) => (c.dial === `+${q}` ? 0 : 2) + (isMainOfDial(c) ? 0 : 1);
    return [...hits].sort((a, b) => rank(a) - rank(b));
  }, [codes, q]);

  const close = (focusBtn = true) => { setOpen(false); setText(''); if (focusBtn) btn.current?.focus(); };
  const pick = (c: DialCode) => { onPick(c); close(false); root.current?.parentElement?.querySelector<HTMLInputElement>('input')?.focus(); };

  useEffect(() => { setHi(0); }, [q]);
  useEffect(() => {
    if (!open) return;
    const i = shown.findIndex((c) => c.iso === current.iso);
    if (!q && i >= 0) setHi(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => { (list.current?.children[hi] as HTMLElement | undefined)?.scrollIntoView?.({ block: 'nearest' }); }, [hi, open]);

  // close on a click elsewhere
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { const t = e.target as Node; if (!root.current?.contains(t) && !pop.current?.contains(t)) close(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);

  // the list sits under the whole phone field (code + number), at least 17rem wide; upwards when there is more room above
  useEffect(() => {
    if (!open) { setPos(null); return; }
    const place = () => {
      const box = root.current?.parentElement;
      if (!box) return;
      const r = box.getBoundingClientRect();
      const below = window.innerHeight - r.bottom - 12;
      const above = r.top - 12;
      const up = below < 240 && above > below;
      const max = Math.max(160, Math.min(320, up ? above : below));
      const width = Math.max(r.width, 272);
      setPos({
        position: 'fixed', left: Math.max(8, width > r.width ? r.right - width : r.left), width, zIndex: 100002, maxHeight: max,
        ...(up ? { bottom: window.innerHeight - r.top + 6, top: 'auto' } : { top: r.bottom + 6, bottom: 'auto' }),
      });
    };
    place();
    const again = (e: Event) => { if (!pop.current?.contains(e.target as Node)) place(); };
    window.addEventListener('resize', place);
    window.addEventListener('scroll', again, true);
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', again, true); };
  }, [open]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) { e.stopPropagation(); close(); return; }
    if (e.key === 'Tab' && open) { close(false); return; }
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((i) => Math.min(i + 1, shown.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown[hi]) pick(shown[hi]); }
  };

  return (
    <div className="w-tel-cc" ref={root} onKeyDown={onKey}>
      <button
        type="button"
        ref={btn}
        id={`${id}-code`}
        className={`w-tel-btn${open ? ' on' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-codes` : undefined}
        aria-invalid={invalid ? true : undefined}
        aria-label={`Country code ${current.dial}${current.name ? ` (${current.name})` : ''}. Change`}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <Flag iso={current.iso} />
        <span>{current.dial}</span>
        <ChevronDown size={14} className={`w-pp-caret${open ? ' on' : ''}`} aria-hidden="true" />
      </button>
      {open && pos && createPortal(
        <div className="w-tel-pop" ref={pop} style={pos}>
          <label className="w-tel-search">
            <Search size={14} aria-hidden="true" />
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-expanded
              aria-controls={`${id}-codes`}
              aria-autocomplete="list"
              aria-label="Search country or code"
              placeholder="Search country or code"
              autoComplete="off"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </label>
          <ul id={`${id}-codes`} ref={list} className="w-tel-list" role="listbox" aria-label="Country codes">
            {shown.length === 0 && <li className="w-pp-opt" style={{ cursor: 'default', opacity: 0.7 }}>No match.</li>}
            {shown.map((c, i) => {
              const on = c.iso === current.iso && c.dial === current.dial;
              return (
                <li key={c.iso} role="option" aria-selected={on}
                  className={`w-pp-opt${i === hi ? ' hi' : ''}${on ? ' on' : ''}`}
                  onMouseEnter={() => setHi(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(c)}>
                  <Flag iso={c.iso} />
                  <span className="w-pp-name"><b>{c.name}</b></span>
                  <em>{c.dial}</em>
                  {on && <Check size={14} aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        </div>,
        root.current?.closest('.ob-root') ?? document.body,
      )}
    </div>
  );
}
