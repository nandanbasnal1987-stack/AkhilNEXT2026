/**
 * Address and phone checks for the wizard (India).
 *  - phone: libphonenumber-js (small "min" metadata, loaded with the app)
 *  - states: fixed list of the 36 Indian states and union territories (ISO codes match country-state-city)
 *  - city suggestions: country-state-city, imported on demand once a state is chosen (it is ~2 MB gzipped)
 *  - PIN <-> state: pincodes-india (every district has a first/last PIN; a valid PIN always falls inside the range of its district)
 * Until the data is loaded the helpers only check the format and never reject a value they cannot judge.
 */
import { getCountries, getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js/min';
import type { CountryCode } from 'libphonenumber-js/min';

export const PIN_RE_IN = /^[1-9][0-9]{5}$/;
export const CITY_RE = /^[A-Za-z][A-Za-z .'()-]{1,79}$/;

const STATES: Array<[string, string]> = [
  ['Andaman and Nicobar Islands', 'AN'], ['Andhra Pradesh', 'AP'], ['Arunachal Pradesh', 'AR'], ['Assam', 'AS'], ['Bihar', 'BR'],
  ['Chandigarh', 'CH'], ['Chhattisgarh', 'CT'], ['Dadra and Nagar Haveli and Daman and Diu', 'DH'], ['Delhi', 'DL'], ['Goa', 'GA'],
  ['Gujarat', 'GJ'], ['Haryana', 'HR'], ['Himachal Pradesh', 'HP'], ['Jammu and Kashmir', 'JK'], ['Jharkhand', 'JH'],
  ['Karnataka', 'KA'], ['Kerala', 'KL'], ['Ladakh', 'LA'], ['Lakshadweep', 'LD'], ['Madhya Pradesh', 'MP'],
  ['Maharashtra', 'MH'], ['Manipur', 'MN'], ['Meghalaya', 'ML'], ['Mizoram', 'MZ'], ['Nagaland', 'NL'],
  ['Odisha', 'OR'], ['Puducherry', 'PY'], ['Punjab', 'PB'], ['Rajasthan', 'RJ'], ['Sikkim', 'SK'],
  ['Tamil Nadu', 'TN'], ['Telangana', 'TG'], ['Tripura', 'TR'], ['Uttar Pradesh', 'UP'], ['Uttarakhand', 'UT'], ['West Bengal', 'WB'],
];
const ISO_OF: Record<string, string> = Object.fromEntries(STATES);

type Range = [number, number];
type District = { stateName: string; pincodeStart: string; pincodeEnd: string };

let rangesOf: Record<string, Range[]> | null = null;
let pinLoading: Promise<void> | null = null;
let cityLookup: ((iso: string) => string[]) | null = null;
let cityLoading: Promise<void> | null = null;

const norm = (s: string) => s.toUpperCase().replace(/\s+AND\s+/g, ' & ').replace(/\s+/g, ' ').trim();

/** State names in the PIN data that differ from the modern names. */
const PIN_DATA_NAMES: Record<string, string[]> = {
  [norm('Chhattisgarh')]: ['CHATTISGARH'],
  [norm('Puducherry')]: ['PONDICHERRY'],
  [norm('Ladakh')]: ['JAMMU & KASHMIR'],
  [norm('Dadra and Nagar Haveli and Daman and Diu')]: ['DAMAN & DIU', 'DADRA & NAGAR HAVELI'],
};

/** PIN ranges per state (about 1 MB, separate chunk). */
export function loadGeo(): Promise<void> {
  if (rangesOf) return Promise.resolve();
  pinLoading ??= import('pincodes-india').then((pin) => {
    const mod = pin as unknown as { districts?: District[]; default?: { districts?: District[] } };
    const districts = mod.districts ?? mod.default?.districts ?? [];
    const byLegacy: Record<string, Range[]> = {};
    districts.forEach((d) => {
      const r: Range = [Number(d.pincodeStart), Number(d.pincodeEnd)];
      if (Number.isFinite(r[0]) && Number.isFinite(r[1])) (byLegacy[norm(d.stateName)] ??= []).push(r);
    });
    const out: Record<string, Range[]> = {};
    STATES.forEach(([name]) => {
      const keys = PIN_DATA_NAMES[norm(name)] ?? [norm(name)];
      out[name] = keys.flatMap((k) => byLegacy[k] ?? []);
    });
    rangesOf = out;
  });
  return pinLoading;
}

/** City lists (large, separate chunk): loaded the first time a state is chosen. */
export function loadCities(): Promise<void> {
  if (cityLookup) return Promise.resolve();
  cityLoading ??= import('country-state-city').then((csc) => {
    const cache: Record<string, string[]> = {};
    cityLookup = (iso) => (cache[iso] ??= Array.from(new Set(csc.City.getCitiesOfState('IN', iso).map((c) => c.name))).sort((a, b) => a.localeCompare(b)));
  });
  return cityLoading;
}

export interface CountryInfo { name: string; iso: string; currency: string }
let countriesP: Promise<CountryInfo[]> | null = null;

/** All countries with their ISO code and currency (separate chunk, loaded on first use). India comes first. */
export function loadCountries(): Promise<CountryInfo[]> {
  countriesP ??= import('country-state-city').then((csc) => {
    const all = csc.Country.getAllCountries().map((c) => ({ name: c.name, iso: c.isoCode, currency: c.currency }));
    return [...all.filter((c) => c.iso === 'IN'), ...all.filter((c) => c.iso !== 'IN').sort((a, b) => a.name.localeCompare(b.name))];
  });
  return countriesP;
}

export interface World {
  states: (countryIso: string) => { name: string; iso: string }[];
  cities: (countryIso: string, stateIso: string) => string[];
}
let worldP: Promise<World> | null = null;

/** States and cities of every country (country-state-city, separate chunk, loaded on first use). */
export function loadWorld(): Promise<World> {
  worldP ??= import('country-state-city').then((csc) => {
    const st: Record<string, { name: string; iso: string }[]> = {};
    const ci: Record<string, string[]> = {};
    return {
      states: (iso) => (st[iso] ??= csc.State.getStatesOfCountry(iso).map((s) => ({ name: s.name, iso: s.isoCode })).sort((a, b) => a.name.localeCompare(b.name))),
      cities: (iso, stateIso) => (ci[iso + '-' + stateIso] ??= Array.from(new Set(csc.City.getCitiesOfState(iso, stateIso).map((c) => c.name))).sort((a, b) => a.localeCompare(b))),
    };
  });
  return worldP;
}

export interface PinHit { state: string; city: string }

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** The listed city of a district: the same name, or one that differs by whole words ("Kanpur Nagar" -> "Kanpur"); else the district itself. */
function cityOf(district: string, cities: string[]): string {
  const same = cities.find((c) => squash(c) === squash(district));
  if (same) return same;
  const d = words(district) + ' ';
  const near = cities.filter((c) => d.startsWith(words(c) + ' ') || (words(c) + ' ').startsWith(d)).sort((a, b) => a.length - b.length);
  return near[0] ?? district;
}

/** An Indian PIN (6 digits): state and district from India Post data (india-post-pincode), city matched to country-state-city's list. */
async function pinIndia(pin: string): Promise<PinHit | null> {
  const { lookupPincode } = await import('india-post-pincode');
  const hit = lookupPincode(pin);
  if (!hit?.district) return null;
  await loadGeo();
  const csc = await import('country-state-city');
  const states = csc.State.getStatesOfCountry('IN');
  const want = squash(hit.state);
  const st = states.find((s) => squash(s.name) === want) ?? states.find((s) => squash(s.name).includes(want) || want.includes(squash(s.name)));
  const cities = st ? Array.from(new Set(csc.City.getCitiesOfState('IN', st.isoCode).map((c) => c.name))) : [];
  const state = st?.name ?? hit.state;
  // the two PIN data sets disagree on a few codes: never fill a state that the check on "Add" would reject
  if (pinError(pin, state)) return null;
  return { state, city: cityOf(hit.district, cities) };
}

/** A US ZIP code (5 digits): city and state from the zipcodes package. */
async function pinUS(pin: string): Promise<PinHit | null> {
  const mod = await import('zipcodes');
  const z = (mod.default ?? (mod as unknown as typeof mod.default)).lookup(pin);
  if (!z) return null;
  const csc = await import('country-state-city');
  const st = csc.State.getStateByCodeAndCountry(z.state, 'US');
  return { state: st?.name ?? z.state, city: z.city };
}

/**
 * The complete postal code in what has been typed so far, or '' while it is incomplete or the country has no lookup data:
 * 6 digits in India, a 5-digit ZIP (ZIP+4 allowed) in the United States.
 */
export function completePin(raw: string, country: string): string {
  const p = raw.replace(/\s+/g, '');
  if (isIndia(country)) return /^\d{6}$/.test(p) ? p : '';
  if (country === 'United States') return /^\d{5}(-\d{0,4})?$/.test(p) ? p.slice(0, 5) : '';
  return '';
}

/** Looks a complete postal code up offline and returns its state and city, within the chosen country only. */
export async function lookupPin(raw: string, country: string): Promise<PinHit | null> {
  const pin = completePin(raw, country);
  if (!pin) return null;
  try {
    return await (isIndia(country) ? pinIndia(pin) : pinUS(pin));
  } catch {
    return null; // data not available: the fields are left as they are
  }
}

export const stateNames = (): string[] => STATES.map(([name]) => name);

export const citiesOf = (state: string): string[] => {
  const iso = ISO_OF[state];
  return cityLookup && iso ? cityLookup(iso) : [];
};

/** States whose PIN ranges contain this PIN (borders can give two). */
function statesOfPin(pin: string): string[] {
  if (!rangesOf) return [];
  const all = rangesOf;
  const n = Number(pin);
  return Object.keys(all).filter((s) => all[s].some(([a, b]) => n >= a && n <= b));
}

/** Returns an error text, or undefined when the PIN is fine (or cannot be judged yet). */
export const PIN_RE_OTHER = /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/;
export const CITY_RE_OTHER = /^[\p{L}][\p{L}\p{M} .'()-]{1,79}$/u;

/** "India" (the default) uses the Indian rules; "Others" accepts any country's postal code, city and international phone number. */
export const isIndia = (country: string): boolean => (country || 'India') === 'India';

export function pinError(pin: string, state: string, country = 'India'): string | undefined {
  const p = pin.trim();
  if (!isIndia(country)) return PIN_RE_OTHER.test(p) ? undefined : 'Enter a valid postal code (3-10 letters or digits).';
  if (!PIN_RE_IN.test(p)) return 'Enter a valid 6-digit PIN code.';
  if (!rangesOf || !state) return undefined;
  const known = rangesOf[state];
  if (!known || !known.length) return undefined;
  const found = statesOfPin(p);
  if (found.includes(state)) return undefined;
  if (found.length) return `This PIN code is in ${found.slice(0, 2).join(' / ')}, not ${state}. Check the state or the PIN.`;
  // inside no district range (the data has small gaps, e.g. 110001): accept when its first two digits are used by the chosen state
  const prefixes = new Set(known.flatMap(([a, b]) => [String(a).slice(0, 2), String(b).slice(0, 2)]));
  return prefixes.has(p.slice(0, 2)) ? undefined : `This PIN code does not match ${state}. Check the state or the PIN.`;
}

export function cityError(city: string, country = 'India'): string | undefined {
  if (!isIndia(country)) return CITY_RE_OTHER.test(city.trim()) ? undefined : 'Enter a valid city name (letters only).';
  return CITY_RE.test(city.trim()) ? undefined : 'Enter a valid city name (letters only).';
}

/** Indian numbers may be typed with or without +91. */
export function phoneError(phone: string, country = 'India'): string | undefined {
  if (!isIndia(country)) {
    const t = phone.trim();
    const intl = parsePhoneNumberFromString(t);
    if (intl?.isValid()) return undefined;
    const digits = t.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15 && /^[+\d][\d\s().-]*$/.test(t) ? undefined : 'Enter a valid phone number with the country code, for example +1 415 555 0100.';
  }
  const parsed = parsePhoneNumberFromString(phone.trim(), 'IN');
  return parsed?.isValid() ? undefined : 'Enter a valid phone number, for example 98765 43210 or +91 98765 43210.';
}

/* ---- country code of the contact phone (step 2) ---- */

/** A country's telephone code, as offered by the code picker next to the phone field. */
export interface DialCode { iso: string; name: string; dial: string }
export const DEFAULT_DIAL: DialCode = { iso: 'IN', name: 'India', dial: '+91' };

/** Free country-code list (no key; CORS open). libphonenumber-js corrects its codes and is the offline fallback. */
const DIAL_API = 'https://countriesnow.space/api/v0.1/countries/codes';
const DIAL_CACHE = 'ob-dial-codes-v1';
const DIAL_TTL = 7 * 24 * 3600 * 1000;

function regionName(iso: string): string {
  try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(iso) ?? ''; } catch { return ''; }
}

/** libphonenumber's code when it knows the country (the API lists some area codes such as "+1 684", and "+379" for the Vatican). */
function dialOf(iso: string, fallback = ''): string {
  try { return '+' + getCountryCallingCode(iso as CountryCode); } catch { return fallback.replace(/\s+/g, ''); }
}

/** The main country of a code several countries share (libphonenumber's first country for it): "+1" is the US, not Antigua. */
const MAIN_OF_DIAL: Record<string, string> = { '+1': 'US', '+7': 'RU', '+39': 'IT', '+44': 'GB', '+47': 'NO', '+61': 'AU', '+212': 'MA', '+262': 'RE', '+290': 'SH', '+358': 'FI', '+590': 'GP', '+599': 'CW' };
export const isMainOfDial = (c: DialCode): boolean => (MAIN_OF_DIAL[c.dial] ?? c.iso) === c.iso;

/** "+91" for "IN"; '' when the country has no known code. */
export const dialOfIso = (iso: string): string => dialOf(iso);

/** India first, then by name; one row per country. */
function sortDial(list: DialCode[]): DialCode[] {
  const seen = new Set<string>();
  const rows = list.filter((c) => c.dial && !seen.has(c.iso) && seen.add(c.iso));
  return [...rows.filter((c) => c.iso === 'IN'), ...rows.filter((c) => c.iso !== 'IN').sort((a, b) => a.name.localeCompare(b.name))];
}

let dialP: Promise<DialCode[]> | null = null;

/** Every country's telephone code: from the API (kept for a week in localStorage), or built in when the API cannot be reached. */
export function loadDialCodes(): Promise<DialCode[]> {
  dialP ??= (async () => {
    try {
      const c = JSON.parse(localStorage.getItem(DIAL_CACHE) || 'null');
      if (c && Date.now() - c.at < DIAL_TTL && Array.isArray(c.list) && c.list.length > 100) return c.list as DialCode[];
    } catch { /* no cache */ }
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 8000);
      const body = await fetch(DIAL_API, { signal: ctl.signal }).then((r) => r.json()).finally(() => clearTimeout(t));
      const rows: { code?: unknown; name?: unknown; dial_code?: unknown }[] = Array.isArray(body?.data) ? body.data : [];
      const list = sortDial(rows
        .filter((r) => typeof r.code === 'string' && /^[A-Z]{2}$/.test(r.code) && typeof r.dial_code === 'string' && /^\+\d/.test(r.dial_code))
        .map((r) => ({ iso: r.code as string, name: regionName(r.code as string) || String(r.name), dial: dialOf(r.code as string, r.dial_code as string) })));
      if (list.length > 100) {
        try { localStorage.setItem(DIAL_CACHE, JSON.stringify({ at: Date.now(), list })); } catch { /* private mode */ }
        return list;
      }
    } catch { /* offline list below */ }
    return sortDial(getCountries().map((iso) => ({ iso, name: regionName(iso) || iso, dial: dialOf(iso) })));
  })();
  return dialP;
}

/**
 * The contact phone is stored as before: an Indian number without its code ("98765 43210"), any other as "+<code> <number>".
 * splitPhone / joinPhone convert between that and the picker's code + the typed number.
 */
export function splitPhone(phone: string): { iso: string; dial: string; national: string } | null {
  const t = phone.trim();
  if (!t.startsWith('+')) return null;
  const p = parsePhoneNumberFromString(t);
  if (!p) return null;
  const dial = '+' + p.countryCallingCode;
  const iso = p.country ?? MAIN_OF_DIAL[dial] ?? getCountries().find((c) => dialOf(c) === dial) ?? '';
  return { iso, dial, national: p.nationalNumber };
}

export function joinPhone(dial: string, national: string): string {
  const n = national.trim() ? national : '';
  if (n.trim().startsWith('+')) return n; // an international number being typed; its code moves into the picker once it parses
  if (dial === DEFAULT_DIAL.dial) return indianDigits(n);
  return n ? `${dial} ${n}` : '';
}

/** India (+91): digits only, at most 10; a pasted leading 0 or 91 is dropped ("09876543210", "919876543210"). */
function indianDigits(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.length > 10 && d.startsWith('0')) d = d.replace(/^0+/, '');
  if (d.length > 10 && d.startsWith('91')) d = d.slice(2);
  return d.slice(0, 10);
}

/** The contact phone: Indian rules without a code, otherwise a valid number for the chosen code. */
export function contactPhoneError(phone: string): string | undefined {
  const t = phone.trim();
  if (!t.startsWith('+')) return phoneError(t, 'India');
  return phoneError(t, 'Other') ? 'Enter a valid phone number for the selected country code.' : undefined;
}
