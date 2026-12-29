export default function Section() {
  return (
    <section aria-labelledby="film-h">{" "}<div className="film-head">
        <div className="wrap">{" "}<h2 id="film-h">{"Miracle RIS for a "}<span>seamless patient experience</span></h2>{" "}<p>From the moment a scan is ordered to the moment the report is read, patients and staff always know what happens next.</p>{" "}</div>
      </div>{" "}<div className="film" id="workflow">{" "}<div className="film-media">{" "}<video id="film" muted data-muted="" loop playsInline preload="metadata" poster={"https://images.pexels.com/videos/7088936/pexels-photo-7088936.jpeg?auto=compress&cs=tinysrgb&w=1920"} aria-label="A radiographer preparing a patient for an MRI scan">
            <source src="https://videos.pexels.com/video-files/7088936/7088936-hd_1920_1080_25fps.mp4" type="video/mp4" media="(min-width: 900px)" />
            <source src="https://videos.pexels.com/video-files/7088936/7088936-hd_1280_720_25fps.mp4" type="video/mp4" />
          </video>{" "}<button className="film-ctrl" type="button" id="film-ctrl" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
            <span>Pause video</span>
          </button>{" "}</div>{" "}<div className="film-over" id="hs">{" "}<div className="hs-stick">{" "}<div className="wrap hs-head">
              <h3>How a scan moves through Miracle RIS</h3>
              <span className="hs-hint" aria-hidden="true">Scroll to follow the scan</span>
            </div>{" "}<div className="hs-track" id="hs-track" tabIndex="0" aria-label="Workflow steps, scrolls sideways">{" "}<ol className="wcards" id="wcards">
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 1</span>
                    <span className="tg">From HMIS</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <g transform="rotate(-8 80 80)">
                        <rect x="36" y="22" width="88" height="116" rx="10" fill="#fff" />
                        <rect x="36" y="22" width="88" height="26" rx="10" fill="#0074E4" />
                        <rect x="36" y="38" width="88" height="10" fill="#0074E4" />
                        <circle cx="52" cy="35" r="5" fill="#fff" opacity=".9" />
                        <rect x="62" y="31" width="44" height="7" rx="3.5" fill="#fff" opacity=".7" />
                        <rect x="48" y="62" width="64" height="6" rx="3" fill="#DCE5F0" />
                        <rect x="48" y="76" width="52" height="6" rx="3" fill="#DCE5F0" />
                        <rect x="48" y="90" width="58" height="6" rx="3" fill="#DCE5F0" />
                        <rect x="48" y="112" width="34" height="14" rx="7" fill="#FDECEA" />
                        <text x="65" y="122.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#D23A2E" fontFamily="Instrument Sans, sans-serif">STAT</text>
                      </g>
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Order</h4>
                      <p>OPD, IPD or emergency</p>
                    </div>
                    <span className="meta">History attached</span>
                  </div>{" "}</li>
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 2</span>
                    <span className="tg">Any modality</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <rect x="26" y="34" width="108" height="98" rx="14" fill="#fff" />
                      <path d="M26 48a14 14 0 0 1 14-14h80a14 14 0 0 1 14 14v8H26z" fill="#0074E4" />
                      <rect x="52" y="24" width="8" height="20" rx="4" fill="#0A1A33" />
                      <rect x="100" y="24" width="8" height="20" rx="4" fill="#0A1A33" />
                      <g fill="#E7EDF5">
                        <rect x="38" y="68" width="18" height="14" rx="4" />
                        <rect x="62" y="68" width="18" height="14" rx="4" />
                        <rect x="86" y="68" width="18" height="14" rx="4" />
                        <rect x="110" y="68" width="14" height="14" rx="4" />
                        <rect x="38" y="88" width="18" height="14" rx="4" />
                        <rect x="86" y="88" width="18" height="14" rx="4" />
                        <rect x="110" y="88" width="14" height="14" rx="4" />
                        <rect x="38" y="108" width="18" height="14" rx="4" />
                        <rect x="62" y="108" width="18" height="14" rx="4" />
                        <rect x="86" y="108" width="18" height="14" rx="4" />
                      </g>
                      <rect x="62" y="88" width="18" height="14" rx="4" fill="#0074E4" />
                      <path d="m66 95 3 3 6-6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Schedule</h4>
                      <p>Slot booked by room</p>
                    </div>
                    <span className="meta">Prep sent</span>
                  </div>{" "}</li>
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 3</span>
                    <span className="tg">DICOM worklist</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <ellipse cx="80" cy="132" rx="56" ry="6" fill="#0A1A33" opacity=".18" />
                      <circle cx="80" cy="72" r="52" fill="#fff" />
                      <circle cx="80" cy="72" r="52" fill="none" stroke="#E2E8F0" strokeWidth="2" />
                      <circle cx="80" cy="72" r="26" fill="#0A1A33" />
                      <circle cx="80" cy="72" r="26" fill="none" stroke="#0074E4" strokeWidth="3" opacity=".7" />
                      <rect x="18" y="90" width="124" height="10" rx="5" fill="#C9D6E6" />
                      <rect x="24" y="100" width="10" height="28" rx="3" fill="#C9D6E6" />
                      <rect x="126" y="100" width="10" height="28" rx="3" fill="#C9D6E6" />
                      <circle cx="114" cy="40" r="4" fill="#3CD3A0" />
                      <rect x="58" y="30" width="22" height="5" rx="2.5" fill="#E2E8F0" />
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Acquire</h4>
                      <p>Details reach the scanner</p>
                    </div>
                    <span className="meta">No retyping</span>
                  </div>{" "}</li>
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 4</span>
                    <span className="tg">PACS</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <g transform="translate(14 8)">
                        <rect x="40" y="16" width="76" height="76" rx="12" fill="#5E8FCB" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
                        <rect x="28" y="30" width="76" height="76" rx="12" fill="#3B72B8" stroke="#fff" strokeOpacity=".8" strokeWidth="2" />
                        <rect x="16" y="44" width="76" height="76" rx="12" fill="#061226" stroke="#fff" strokeWidth="2.5" />
                        <ellipse cx="54" cy="82" rx="24" ry="28" fill="none" stroke="#8FB4E0" strokeWidth="3" />
                        <ellipse cx="54" cy="82" rx="12" ry="16" fill="#3E6DA8" opacity=".7" />
                        <path d="M42 74c4-6 20-6 24 0" stroke="#CFE2FA" strokeWidth="2" fill="none" opacity=".7" />
                        <rect x="22" y="110" width="30" height="5" rx="2.5" fill="#5DA8F5" />
                      </g>
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Store</h4>
                      <p>Images saved to PACS</p>
                    </div>
                    <span className="meta">One accession</span>
                  </div>{" "}</li>
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 5</span>
                    <span className="tg">Prioritised</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <rect x="38" y="18" width="84" height="116" rx="10" fill="#fff" />
                      <rect x="50" y="34" width="44" height="7" rx="3.5" fill="#0A1A33" />
                      <rect x="50" y="52" width="60" height="5" rx="2.5" fill="#DCE5F0" />
                      <rect x="50" y="64" width="54" height="5" rx="2.5" fill="#DCE5F0" />
                      <rect x="50" y="76" width="58" height="5" rx="2.5" fill="#DCE5F0" />
                      <rect x="50" y="88" width="40" height="5" rx="2.5" fill="#DCE5F0" />
                      <path d="M50 116c6-8 10 6 16-2s8 4 14-2" stroke="#0074E4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                      <circle cx="116" cy="118" r="20" fill="#1D7A46" />
                      <path d="m107 118 6 6 12-13" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Report</h4>
                      <p>Templates, on site or remote</p>
                    </div>
                    <span className="meta">Signed</span>
                  </div>{" "}</li>
                <li className="wcard">{" "}<div className="wc-top">
                    <span className="tg n">Step 6</span>
                    <span className="tg">SMS</span>
                    <span className="tg">WhatsApp</span>
                  </div>{" "}<div className="obj" aria-hidden="true">
                    <svg viewBox="0 0 160 160">
                      <rect x="48" y="14" width="64" height="128" rx="14" fill="#0A1A33" />
                      <rect x="53" y="24" width="54" height="108" rx="8" fill="#F4F7FB" />
                      <rect x="72" y="18" width="16" height="3" rx="1.5" fill="#3E4C5E" />
                      <rect x="30" y="50" width="100" height="36" rx="12" fill="#fff" />
                      <rect x="30" y="50" width="100" height="36" rx="12" fill="none" stroke="#E2E8F0" />
                      <circle cx="46" cy="68" r="9" fill="#0074E4" />
                      <path d="m42 68 3 3 6-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <rect x="60" y="61" width="50" height="5" rx="2.5" fill="#0A1A33" />
                      <rect x="60" y="71" width="38" height="4" rx="2" fill="#B9C6DA" />
                      <rect x="60" y="98" width="40" height="5" rx="2.5" fill="#DCE5F0" />
                      <rect x="60" y="108" width="30" height="5" rx="2.5" fill="#DCE5F0" />
                    </svg>
                  </div>{" "}<div className="wc-bot">
                    <div>
                      <h4>Deliver</h4>
                      <p>Doctor, ward and patient</p>
                    </div>
                    <span className="meta">Instantly</span>
                  </div>{" "}</li>
              </ol>{" "}</div>{" "}</div>{" "}</div>{" "}</div>{" "}</section>
  );
}
