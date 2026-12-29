export default function Hero() {
  return (
    <section className="mh-hero mh-lite" id="hero" aria-labelledby="mh-h">{" "}<span className="mh-aur" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>{" "}<div className="wrap mh-hc2">{" "}<h1 id="mh-h" className="rv" style={{"--d": ".05s"}}>{"Grow your hospital's topline, "}<span className="grad-a">with less revenue leakage.</span></h1>{" "}<p className="rv" style={{"--d": ".1s"}}>OPD, IPD, pharmacy, diagnostics, billing and finance on one platform, with live dashboards that show where revenue slips.</p>{" "}<div className="mh-cta2 rv" style={{"--d": ".15s"}}>
          <a className="btn" href="#demo">Book a demo</a>
          <a className="btn btn-o" href="#modules">See the modules<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg></a>
        </div>{" "}</div>{" "}<div className="wrap mdev2 rv" style={{"--d": ".2s"}} aria-label="Interactive preview of Miracle HIS: command centre, OPD queue, IPD beds and billing">{" "}<div className="lap2">
          <div className="mapp" data-app="">{" "}<div className="ap-top">
              <span className="hx-dot" />
              <b>Miracle HIS</b>
              <span className="ap-crumb" data-crumb="">Command centre</span>
              <span className="ap-srch">Search patients, bills, beds</span>
              <span className="ap-av">DR</span>
            </div>{" "}<div className="ap-body">{" "}<nav className="ap-side" aria-label="Demo modules">
                <button type="button" className="ap-n on" data-v="cc">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 3v18h18" />
                    <path d="m7 15 4-4 3 3 5-6" />
                  </svg>
                  <span>Command centre</span>
                </button>
                <button type="button" className="ap-n" data-v="opd">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3v6a4 4 0 0 0 8 0V3" />
                    <path d="M10 13v3a5 5 0 0 0 10 0v-2" />
                    <circle cx="20" cy="12" r="2" />
                  </svg>
                  <span>OPD queue</span>
                </button>
                <button type="button" className="ap-n" data-v="ipd">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 18V8M3 14h18v4M21 18v-6a3 3 0 0 0-3-3h-7v5" />
                    <circle cx="7" cy="11" r="2" />
                  </svg>
                  <span>IPD beds</span>
                </button>
                <button type="button" className="ap-n" data-v="bill">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                    <path d="M9 8h6M9 12h6M9 16h3" />
                  </svg>
                  <span>Billing</span>
                </button>
              </nav>{" "}<div className="ap-main">{" "}<section className="ap-v on" data-view="cc">{" "}<div className="ap-kp">
                    <div className="kp">
                      <span>Revenue today</span>
                      <b data-tw="42.6" data-pre="₹" data-suf="L">₹42.6L</b>
                      <small className="up">+8% vs last Monday</small>
                    </div>
                    <div className="kp">
                      <span>Bed occupancy</span>
                      <b data-tw="86" data-suf="%">86%</b>
                      <small>412 of 480 beds</small>
                    </div>
                    <div className="kp">
                      <span>OPD visits</span>
                      <b data-tw="1284" data-int="">1,284</b>
                      <small>Across 3 facilities</small>
                    </div>
                    <div className="kp warn">
                      <span>Unbilled</span>
                      <b data-tw="3.1" data-pre="₹" data-suf="L">₹3.1L</b>
                      <small>7 items to review</small>
                    </div>
                  </div>{" "}<div className="ap-row"><div className="ap-card">
                      <span className="hx-h">Revenue, last 12 weeks</span>
                      <div className="hx-bars">
                        <i style={{"--h": "42%"}} />
                        <i style={{"--h": "55%"}} />
                        <i style={{"--h": "48%"}} />
                        <i style={{"--h": "63%"}} />
                        <i style={{"--h": "58%"}} />
                        <i style={{"--h": "71%"}} />
                        <i style={{"--h": "66%"}} />
                        <i style={{"--h": "78%"}} />
                        <i style={{"--h": "74%"}} />
                        <i style={{"--h": "86%"}} />
                        <i style={{"--h": "81%"}} />
                        <i style={{"--h": "92%"}} />
                      </div>
                    </div>{" "}<div className="ap-card ap-al">
                      <span className="hx-h">Leakage alerts</span>
                      <p>
                        <b>Consumables not billed</b>
                        <small>Ward 4B · ₹18,200</small>
                      </p>
                      <p>
                        <b>Procedure pending</b>
                        <small>OT 2 · ₹9,600</small>
                      </p>
                      <p>
                        <b>X-ray not charged</b>
                        <small>ER · ₹2,400</small>
                      </p>
                    </div></div>{" "}</section>{" "}<section className="ap-v" data-view="opd">{" "}<div className="ap-hd">
                    <b>Cardiology OPD</b>
                    <span>Dr. Mehta · Room 12</span>
                    <button type="button" className="ap-btn" data-call="">Call next</button>
                  </div>{" "}<ul className="ap-ql" data-queue="">
                    <li className="ap-q qc">
                      <b>A-21</b>
                      <span>Riya Sharma<small>Cardiology</small></span>
                      <em>In consult</em>
                    </li>
                    <li className="ap-q qw">
                      <b>A-22</b>
                      <span>Mohit Verma<small>Cardiology</small></span>
                      <em>Waiting</em>
                    </li>
                    <li className="ap-q qw">
                      <b>A-23</b>
                      <span>Ananya Iyer<small>Orthopaedics</small></span>
                      <em>Waiting</em>
                    </li>
                    <li className="ap-q qw">
                      <b>A-24</b>
                      <span>Kabir Khan<small>General medicine</small></span>
                      <em>Waiting</em>
                    </li>
                  </ul>{" "}</section>{" "}<section className="ap-v" data-view="ipd">{" "}<div className="ap-hd">
                    <b>Ward 4B</b>
                    <span data-occ="">31 of 36 occupied</span>
                    <button type="button" className="ap-btn" data-admit="">Admit patient</button>
                  </div>{" "}<div className="ap-beds" data-beds="">
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="f" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="c" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="f" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="c" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="f" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                    <i className="c" />
                    <i className="o" />
                    <i className="o" />
                    <i className="o" />
                  </div>{" "}<p className="ap-lg"><i className="o" />Occupied<i className="f" />Free<i className="c" />Cleaning</p>{" "}</section>{" "}<section className="ap-v" data-view="bill">{" "}<div className="ap-hd">
                    <b>IP bill · Riya Sharma</b>
                    <span>UHID 204518</span>
                  </div>{" "}<div className="ap-bill"><ul className="ap-bl">
                      <li>
                        <span>Room charges, 3 days</span>
                        <b>₹14,400</b>
                      </li>
                      <li>
                        <span>Consultation, cardiology</span>
                        <b>₹2,500</b>
                      </li>
                      <li>
                        <span>CBC and lipid profile</span>
                        <b>₹1,850</b>
                      </li>
                      <li>
                        <span>ECG</span>
                        <b>₹600</b>
                      </li>
                      <li className="ap-add" data-line="">
                        <span>Consumables, Ward 4B</span>
                        <b>₹18,200</b>
                      </li>
                    </ul>{" "}<div className="ap-flag" data-flag="">
                      <b>Consumables not billed</b>
                      <small>Issued from Ward 4B store, not on the bill</small>
                      <button type="button" className="ap-btn" data-addbill="">Add to bill</button>
                    </div></div>{" "}<div className="ap-tot">
                    <span>Total</span>
                    <b data-total="">₹19,350</b>
                  </div>{" "}</section>{" "}<span className="ap-toast" data-toast="" />{" "}</div>{" "}</div>{" "}<span className="ap-cur" data-cur="" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 3l14 8-6 1.6L10 19z" fill="#0F1C2E" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </span>{" "}</div>
        </div>{" "}<span className="dtg t1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>Web</span><span className="dtg t3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z" />
          </svg>Cloud or on-premise</span>{" "}</div>{" "}</section>
  );
}
