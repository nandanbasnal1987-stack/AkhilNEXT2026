export default function Dash() {
  return (
    <section className="sec dr-sec" id="dash" aria-labelledby="ds-h">
      <div className="wrap dr-split">{" "}<div className="dr-c rv"><h2 id="ds-h">{"Your OPD day, "}<span className="grad-a">on one screen</span></h2>{" "}<p className="dr-lead">Open the app and see how many patients are booked, who has arrived and what is next, before you reach the clinic.</p>{" "}<ul className="pts">
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4" />
                </svg>
              </span>
              <div>
                <h3>Appointments and visits</h3>
                <p>Walk-ins, video consultations and booked appointments counted, with new and free visits beside them.</p>
              </div>
            </li>
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div>
                <h3>Today's schedule</h3>
                <p>Every slot with its time, the patient, in-hospital or video, and whether they have checked in.</p>
              </div>
            </li>
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </span>
              <div>
                <h3>Any date range</h3>
                <p>Switch between today, yesterday, this week and this month, or pick your own dates.</p>
              </div>
            </li>
          </ul></div>{" "}<div className="dr-v rv">{" "}<div className="glow" aria-hidden="true" />{" "}<div className="phn phn-md">
            <div className="phn-s">
              <div className="ph-sb" aria-hidden="true">
                <b>9:41</b>
                <span className="ph-isl" />
                <i>
                  <svg viewBox="0 0 18 12">
                    <path d="M1 11h2V8H1zm4 0h2V6H5zm4 0h2V3H9zm4 0h2V0h-2z" fill="currentColor" />
                  </svg>
                  <svg viewBox="0 0 26 12">
                    <rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" />
                    <rect x="2" y="2" width="17" height="8" rx="1.6" fill="currentColor" />
                    <rect x="23.5" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".5" />
                  </svg>
                </i>
              </div>
              <div className="phn-v">
                <img src="/assets/c561a05fad.webp" alt="Doctor App dashboard with appointment and visit counts and today's schedule" loading="lazy" />
              </div>
              <span className="phn-hb" />
            </div>
          </div>{" "}<div className="tag t-a" aria-hidden="true">
            <b>4</b>
            <span>Appointments<small>2 video, 3 booked</small></span>
          </div>{" "}<div className="tag t-b" aria-hidden="true">
            <span className="dot g" />
            <span>12:45 PM · Checked in<small>Next: 01:30 PM, in hospital</small></span>
          </div>{" "}</div>{" "}</div>
    </section>
  );
}
