export default function Records() {
  return (
    <section className="sec dr-sec dr-alt" id="records" aria-labelledby="rc-h">
      <div className="wrap">{" "}<div className="dr-c dr-c-center rv"><h2 id="rc-h">{"Know the patient "}<span className="grad-a">before they sit down</span></h2>{" "}<p className="dr-lead">Documents uploaded in the Patient App reach you in the Doctor App, next to the history from the hospital.</p></div>{" "}<ul className="rcds">
          <li className="rcd rv" style={{"--d": "0.00s"}}><div className="rcd-v g1">
              <div className="phn phn-card">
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
                    <img src="/assets/1ee462e519.webp" alt="Appointment card with the PDF and image the patient uploaded" loading="lazy" style={{"objectPosition": "50% 42%"}} />
                  </div>
                  <span className="phn-hb" />
                </div>
              </div>
            </div>{" "}<div className="rcd-t">
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
                </svg>
              </span>
              <h3>Uploads from the Patient App</h3>
              <p>Reports and images the patient adds in the Patient App appear on their appointment card, ready to open.</p>
            </div></li>
          <li className="rcd rv" style={{"--d": "0.06s"}}><div className="rcd-v g2">
              <div className="phn phn-card">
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
                    <img src="/assets/02dd7cd528.webp" alt="Patient record with prescription and discharge summary, vitals, diagnosis and uploaded documents" loading="lazy" style={{"objectPosition": "50% 0%"}} />
                  </div>
                  <span className="phn-hb" />
                </div>
              </div>
            </div>{" "}<div className="rcd-t">
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                  <path d="M14 3v6h6M8 13h8M8 17h5" />
                </svg>
              </span>
              <h3>Prescriptions and discharge summaries</h3>
              <p>Every prescription, discharge summary and case sheet by visit, as a PDF you can open in one tap.</p>
            </div></li>
          <li className="rcd rv" style={{"--d": "0.12s"}}><div className="rcd-v g3">
              <div className="phn phn-card">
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
                    <img src="/assets/0e72a28fbd.webp" alt="Vitals chart by visit with normal and abnormal values" loading="lazy" style={{"objectPosition": "50% 0%"}} />
                  </div>
                  <span className="phn-hb" />
                </div>
              </div>
            </div>{" "}<div className="rcd-t">
              <span className="pt-i">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12h4l3-7 4 14 3-7h4" />
                </svg>
              </span>
              <h3>Vitals with trends</h3>
              <p>BMI, blood pressure, MAP, height and weight by visit, as a list or a chart that flags abnormal values.</p>
            </div></li>
        </ul>{" "}</div>
    </section>
  );
}
