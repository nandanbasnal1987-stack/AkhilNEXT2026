export default function Consult() {
  return (
    <section className="sec dr-sec" id="consult" aria-labelledby="cn-h">
      <div className="wrap dr-split">{" "}<div className="dr-c rv"><h2 id="cn-h">{"Chat, call or video, "}<span className="grad-a">from the appointment</span></h2>{" "}<p className="dr-lead">Every appointment card has Chat, Call and Join, so a consult starts where the patient's details already are.</p>{" "}<ul className="pts">
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z" />
                </svg>
              </span>
              <div>
                <h3>Chat</h3>
                <p>Answer a follow-up question or share advice in a secure chat with the patient.</p>
              </div>
            </li>
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 0-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </span>
              <div>
                <h3>Call</h3>
                <p>Call the patient from their appointment card, without looking up a number.</p>
              </div>
            </li>
            <li>
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="6" width="13" height="12" rx="2" />
                  <path d="m15.5 10 6-3.5v11l-6-3.5" />
                </svg>
              </span>
              <div>
                <h3>Video consult</h3>
                <p>Join a scheduled video consultation with one tap, with the record on the same screen.</p>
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
                <img src="/assets/e9ec04aff5.webp" alt="Appointment cards with Chat, Call and Join buttons" loading="lazy" />
              </div>
              <span className="phn-hb" />
            </div>
          </div>{" "}<div className="vc" aria-hidden="true"><div className="vc-main">
              <span className="vc-av">RS</span>
              <span className="vc-live"><i />Video consult · 04:12</span>
            </div>{" "}<div className="vc-me" /><div className="vc-bar">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z" />
                </svg>
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="6" width="13" height="12" rx="2" />
                  <path d="m15.5 10 6-3.5v11l-6-3.5" />
                </svg>
              </span>
              <span className="end">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 0-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </span>
            </div></div>{" "}<div className="cb" aria-hidden="true">
            <p className="in">Doctor, the fever is down today.</p>
            <p className="out">Good. Continue the tablets for 3 more days.</p>
          </div>{" "}</div>{" "}</div>
    </section>
  );
}
