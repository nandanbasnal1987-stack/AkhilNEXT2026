'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Check, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import type { Facility } from './api/onboarding';
import { Field } from './onboardUi';
import SearchSelect from './SearchSelect';
import { cityError, completePin, loadCountries, loadWorld, lookupPin, pinError } from './geo';
import type { CountryInfo, World } from './geo';

interface Props {
  id: string;
  selected: Facility[];
  max: number | null;
  /** Prefills the facility name (numbered once taken); the applicant can change it. */
  clinicName: string;
  /** The clinic's country: where a new facility starts (it can be changed per facility). */
  country: string;
  invalid: boolean;
  onChange: (update: (current: Facility[]) => Facility[]) => void;
}

const lineOf = (f: Facility) => [f.address?.address_line_1, f.address?.city, f.address?.state, f.address?.pincode, f.address?.country].filter(Boolean).join(', ');

// the clinic name, or "<clinic name> 2", "3"... when an added facility already has it (names must differ)
function freeName(clinicName: string, taken: Facility[]) {
  const base = clinicName.trim().replace(/\s+/g, ' ');
  if (!base) return '';
  const used = new Set(taken.map((f) => f.facility_name.toLowerCase()));
  for (let n = 1; ; n += 1) {
    const suffix = n === 1 ? '' : ` ${n}`;
    const name = base.slice(0, 80 - suffix.length).trim() + suffix;
    if (!used.has(name.toLowerCase())) return name;
  }
}

/**
 * The clinic's facilities are created at approval, so the applicant adds each one here with its name and address.
 * Country, state and city are searchable lists for every country (country-state-city); the Add button sits at the end of the form.
 */
export default function FacilityPicker({ id, selected, max, clinicName, country, invalid, onChange }: Props) {
  const [typedName, setName] = useState<string | null>(null); // null = not typed: take the clinic name
  const [addr, setAddr] = useState('');
  const [ctry, setCtry] = useState(country);
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [pin, setPin] = useState('');
  const [fromPin, setFromPin] = useState(''); // the PIN that filled state and city
  const [pinMiss, setPinMiss] = useState(false);
  const latestPin = useRef(''); // the complete PIN being looked up: a late answer for another one is ignored
  const [msg, setMsg] = useState('');
  const [editing, setEditing] = useState<string | null>(null); // name of the added facility that is loaded in the form
  const [countries, setCountries] = useState<CountryInfo[]>([]);
  const [world, setWorld] = useState<World | null>(null);
  const name = typedName ?? freeName(clinicName, selected);

  useEffect(() => {
    let live = true;
    loadCountries().then((c) => { if (live) setCountries(c); }).catch(() => { /* free text below */ });
    loadWorld().then((w) => { if (live) setWorld(w); }).catch(() => { /* free text below */ });
    return () => { live = false; };
  }, []);

  // a facility starts in the clinic's country; follow it while nothing has been typed for this one
  useEffect(() => { if (!typedName && !addr && !state && !city && !pin) setCtry(country); }, [country]); // eslint-disable-line react-hooks/exhaustive-deps

  // gone from the list (e.g. cut by a smaller plan) = no longer being edited
  const current = selected.find((f) => f.facility_name === editing);
  const full = max !== null && selected.length >= max;
  const info = countries.find((c) => c.name.toLowerCase() === ctry.toLowerCase());
  const states = useMemo(() => (world && info ? world.states(info.iso) : []), [world, info]);
  const stateInfo = states.find((s) => s.name.toLowerCase() === state.toLowerCase());
  const cities = useMemo(() => (world && info && stateInfo ? world.cities(info.iso, stateInfo.iso) : []), [world, info, stateInfo]);
  const countryNames = useMemo(() => (ctry && !countries.some((c) => c.name === ctry) ? [ctry, ...countries.map((c) => c.name)] : countries.map((c) => c.name)), [countries, ctry]);

  const clearMsg = () => { if (msg) setMsg(''); };

  // state or city chosen by hand: they are no longer the PIN's, and a lookup still running must not replace them
  const byHand = () => { latestPin.current = ''; setFromPin(''); setPinMiss(false); };

  // once the whole PIN / postal code is typed it fills state and city (India and the United States); the country is never changed
  const onPin = (value: string) => {
    setPin(value);
    clearMsg();
    const code = completePin(value, ctry);
    if (code === latestPin.current) return;
    latestPin.current = code;
    setPinMiss(false);
    if (fromPin && code !== fromPin) { setState(''); setCity(''); setFromPin(''); }
    if (!code) return;
    lookupPin(code, ctry).then((hit) => {
      if (latestPin.current !== code) return;
      if (!hit) { setPinMiss(true); return; }
      setState(hit.state); setCity(hit.city); setFromPin(code);
    });
  };

  useEffect(() => { if (editing) document.getElementById(id)?.focus(); }, [editing, id]);

  const reset = () => {
    setName(null); setAddr(''); setState(''); setCity(''); setPin(''); setMsg(''); setEditing(null); byHand();
  };
  const edit = (f: Facility) => {
    setEditing(f.facility_name);
    setName(f.facility_name);
    setAddr(f.address?.address_line_1 ?? '');
    setCtry(f.address?.country || country);
    setState(f.address?.state ?? '');
    setCity(f.address?.city ?? '');
    setPin(f.address?.pincode ?? '');
    setMsg(''); byHand();
  };
  const cancel = () => { reset(); setCtry(country); };

  // adds a new facility, or saves the one being edited in its place
  const add = () => {
    const nm = name.trim().replace(/\s+/g, ' ').slice(0, 80);
    if (!nm) { setMsg('Enter the facility name.'); return; }
    if (selected.some((f) => f !== current && f.facility_name.toLowerCase() === nm.toLowerCase())) { setMsg(`"${nm}" is already added.`); return; }
    if (full && !current) { setMsg('Plan limit reached.'); return; }
    const line = addr.trim().replace(/\s+/g, ' ').slice(0, 200);
    if (!line) { setMsg('Enter the address of this facility.'); return; }
    if (!state.trim()) { setMsg('Select the state of this facility.'); return; }
    if (!city.trim()) { setMsg('Enter the city of this facility.'); return; }
    if (cityError(city, ctry)) { setMsg(cityError(city, ctry) as string); return; }
    if (!pin.trim()) { setMsg('Enter the PIN / postal code of this facility.'); return; }
    if (pinError(pin, state.trim(), ctry)) { setMsg(pinError(pin, state.trim(), ctry) as string); return; }
    const entry: Facility = { facility_id: current?.facility_id ?? '', facility_name: nm, address: { address_line_1: line, city: city.trim(), state: state.trim(), pincode: pin.trim(), country: ctry } };
    onChange((cur) => (current ? cur.map((x) => (x.facility_name === current.facility_name ? entry : x)) : [...cur, entry]));
    if (current) cancel(); else reset();
  };
  const remove = (n: string) => {
    if (n === editing) cancel();
    onChange((cur) => cur.filter((x) => x.facility_name !== n));
  };
  const onEnter = (e: KeyboardEvent) => { if (e.key === 'Enter') { e.preventDefault(); add(); } };

  return (
    <div className="fp">
      {/* sits on the "Facilities" label line (positioned in CSS), so it takes no height of its own */}
      <span className="fp-count" aria-live="polite">{max === null ? `${selected.length} added` : `${selected.length} of ${max} added`}</span>
      {full && !current ? (
        <p className="fp-full">You have added the {max} {max === 1 ? 'facility' : 'facilities'} your plan includes. Remove one to add another, or choose a bigger plan on the billing step.</p>
      ) : (
        <div className="fp-form">
          {/* two compact rows so step 1 fits the modal without scrolling; a PIN fills country, state and city of row 2 */}
          <div className="fp-row fp-row-a">
            <Field label="Facility name" htmlFor={id} required>
              <input id={id} value={name} maxLength={80} placeholder="e.g. Sunrise Clinic" autoComplete="off" aria-invalid={invalid ? true : undefined}
                onChange={(e) => { setName(e.target.value); clearMsg(); }} onKeyDown={onEnter} />
            </Field>
            <Field label="Address" htmlFor={`${id}-addr`} required>
              <input id={`${id}-addr`} value={addr} maxLength={200} placeholder="e.g. 12, Rajpur Road" autoComplete="off"
                onChange={(e) => { setAddr(e.target.value); clearMsg(); }} onKeyDown={onEnter} />
            </Field>
            <Field label="PIN / Postal code" htmlFor={`${id}-pin`} required>
              <input id={`${id}-pin`} value={pin} maxLength={ctry === 'India' ? 6 : 10} placeholder={ctry === 'India' ? 'e.g. 248001' : 'Postal / ZIP code'} inputMode={ctry === 'India' ? 'numeric' : undefined} autoComplete="off"
                onChange={(e) => onPin(e.target.value)} onKeyDown={onEnter} />
            </Field>
          </div>
          <div className="fp-row fp-row-b">
            <Field label="Country" htmlFor={`${id}-country`} required>
              <SearchSelect id={`${id}-country`} strict value={ctry} options={countryNames} placeholder="Search country"
                onPick={(c) => { setCtry(c); setState(''); setCity(''); setPin(''); byHand(); clearMsg(); }} />
            </Field>
            <Field label="State / Province" htmlFor={`${id}-state`} required>
              {states.length ? (
                <SearchSelect id={`${id}-state`} strict value={state} options={states.map((s) => s.name)} placeholder="Search state"
                  onPick={(s) => { setState(s); setCity(''); byHand(); clearMsg(); }} />
              ) : (
                <input id={`${id}-state`} value={state} maxLength={80} placeholder="State / province / region" autoComplete="off" onChange={(e) => { setState(e.target.value); setCity(''); byHand(); }} onKeyDown={onEnter} />
              )}
            </Field>
            <Field label="City" htmlFor={`${id}-city`} required>
              {cities.length ? (
                <SearchSelect id={`${id}-city`} value={city} options={cities} placeholder={state ? `Search a city in ${state}` : 'Search city'}
                  onPick={(c) => { setCity(c); byHand(); clearMsg(); }} />
              ) : (
                <input id={`${id}-city`} value={city} maxLength={80} placeholder={state ? 'City' : 'Type the city'} autoComplete="off" onChange={(e) => { setCity(e.target.value); byHand(); clearMsg(); }} onKeyDown={onEnter} />
              )}
            </Field>
            <div className="fp-acts">
              <button type="button" className="ob-btn ob-btn-primary ob-btn-sm fp-add" onClick={add}>
                {current ? <><Check size={14} aria-hidden="true" /> Update</> : <><Plus size={14} aria-hidden="true" /> Add</>}
              </button>
              {current && <button type="button" className="fp-cancel" onClick={cancel}>Cancel</button>}
            </div>
          </div>
          {fromPin && <small className="fp-note">State and city filled from this PIN code. Change them if they are wrong.</small>}
          {pinMiss && <small className="fp-note" role="status">No address found for this PIN code. Check it, or choose the state and city yourself.</small>}
          {msg && <p className="fp-msg" role="alert">{msg}</p>}
        </div>
      )}

      {/* added facilities as compact name chips (several per row); the full address is in the tooltip and on the review step */}
      {selected.length > 0 && (
        <ul className="fp-list" aria-label="Facilities to create">
          {selected.map((f) => (
            <li key={f.facility_name.toLowerCase()} className={f === current ? 'fp-editing' : undefined} title={lineOf(f) || 'No address'}>
              <MapPin size={13} aria-hidden="true" />
              <b className="fp-txt">{f.facility_name}</b>
              <button type="button" className="fp-edit" aria-label={`Edit ${f.facility_name}`} onClick={() => edit(f)}><Pencil size={13} /></button>
              <button type="button" className="fp-del" aria-label={`Remove ${f.facility_name}`} onClick={() => remove(f.facility_name)}><Trash2 size={13} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
