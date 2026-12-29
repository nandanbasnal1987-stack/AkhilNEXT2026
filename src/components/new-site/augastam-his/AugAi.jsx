export default function AugAi() {
  return (
    <section className="sec ag-ai ag-dark" id="aug-ai" aria-labelledby="ai-h">{" "}<div className="wrap">{" "}<div className="ai-hd rv"><h2 id="ai-h">Less typing. Less scrolling.<br /><span className="grad-c">More time with the patient.</span></h2>{" "}<p>Three AI tools built into the doctor's screen in Augastam HIS. They draft and summarise. The doctor checks and signs.</p></div>{" "}<div className="ai-g">{" "}<ul className="ai-tabs rv" role="tablist" aria-label="Augastam AI tools">
            <li>
              <button type="button" className="ai-tb on" role="tab" id="ai-scribe-t" aria-controls="ai-scribe" aria-selected="true">
                <span className="ft-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </span>
                <span className="ai-tt">
                  <b>AI Scribe</b>
                  <small>Listens to the consult and writes the note: complaints, vitals, diagnosis and orders, each in its own field.</small>
                </span>
                <span className="ai-pg">
                  <i />
                </span>
              </button>
            </li>
            <li>
              <button type="button" className="ai-tb" role="tab" id="ai-sum-t" aria-controls="ai-sum" aria-selected="false">
                <span className="ft-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6h11M9 12h11M9 18h11" />
                    <path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" />
                  </svg>
                </span>
                <span className="ai-tt">
                  <b>Visit summary</b>
                  <small>Reads years of records before the patient walks in, and puts what matters on one card. No scrolling.</small>
                </span>
                <span className="ai-pg">
                  <i />
                </span>
              </button>
            </li>
            <li>
              <button type="button" className="ai-tb" role="tab" id="ai-style-t" aria-controls="ai-style" aria-selected="false">
                <span className="ft-i">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <span className="ai-tt">
                  <b>Learns your style</b>
                  <small>Picks up how you write: your abbreviations, the order of your note, the tests you usually ask for.</small>
                </span>
                <span className="ai-pg">
                  <i />
                </span>
              </button>
            </li>
          </ul>{" "}<div className="ai-st rv" id="ai-st">
            <div className="ap on" role="tabpanel" id="ai-scribe" aria-labelledby="ai-scribe-t">
              <figure className="bw ai-rec"><div className="bw-bar">
                  <i />
                  <i />
                  <i />
                  <span>demo.augastam.com · AI Scribe</span>
                </div>{" "}<div className="ai-vid">
                  <video id="ai-vid2" muted data-muted="" loop playsInline preload="metadata" poster="/assets/f2df3aae32.webp" aria-label="Recording in Augastam: a consult note becomes structured vitals, complaints, orders and medication">
                    <source src="/assets/b4ec2e7575.mp4" type="video/mp4" />
                  </video>
                  <span className="rec"><i />Recorded in Augastam</span>
                </div></figure>
            </div>
            <div className="ap" role="tabpanel" id="ai-sum" aria-labelledby="ai-sum-t">
              <div className="aw ">
                <div className="aw-top">
                  <img src="/assets/6c27126dd9.svg" alt="" />
                  <span className="aw-tabs">
                    <b className="on">OP</b>
                    <b>IP</b>
                    <b>ER</b>
                    <b>OT</b>
                  </span>
                  <span className="aw-q">Search patient, UHID</span>
                  <span className="aw-u" />
                </div>
                <div className="aw-body">
                  <div className="vs">{" "}<div className="vs-l">
                      <div className="pn-h">Records<em>38 entries</em></div>
                      <div className="vs-rl">
                        <div className="vs-roll">
                          <div className="vr">
                            <span>12 Dec 2026</span>
                            <b>OPD · Dr. Sharma</b>
                            <small>Fever, cough. CBC ordered</small>
                          </div>
                          <div className="vr">
                            <span>28 Oct 2026</span>
                            <b>IPD discharge</b>
                            <small>Pneumonia, 6 days. Ceftriaxone</small>
                          </div>
                          <div className="vr">
                            <span>02 Sep 2026</span>
                            <b>Lab</b>
                            <small>HbA1c 7.1%</small>
                          </div>
                          <div className="vr">
                            <span>14 Jun 2026</span>
                            <b>OPD · Dr. Rao</b>
                            <small>BP 150/90. Started Telmisartan</small>
                          </div>
                          <div className="vr">
                            <span>03 Mar 2026</span>
                            <b>Lab</b>
                            <small>HbA1c 8.2%, LDL 142</small>
                          </div>
                          <div className="vr">
                            <span>19 Jan 2026</span>
                            <b>ER</b>
                            <small>Reaction to Morphine, noted</small>
                          </div>
                          <div className="vr">
                            <span>11 Nov 2025</span>
                            <b>OPD · Dr. Sharma</b>
                            <small>Lipitor 20 mg started</small>
                          </div>
                          <div className="vr">
                            <span>05 Aug 2025</span>
                            <b>Radiology</b>
                            <small>Chest X-ray, clear</small>
                          </div>
                          <div className="vr">
                            <span>12 Dec 2026</span>
                            <b>OPD · Dr. Sharma</b>
                            <small>Fever, cough. CBC ordered</small>
                          </div>
                          <div className="vr">
                            <span>28 Oct 2026</span>
                            <b>IPD discharge</b>
                            <small>Pneumonia, 6 days. Ceftriaxone</small>
                          </div>
                          <div className="vr">
                            <span>02 Sep 2026</span>
                            <b>Lab</b>
                            <small>HbA1c 7.1%</small>
                          </div>
                          <div className="vr">
                            <span>14 Jun 2026</span>
                            <b>OPD · Dr. Rao</b>
                            <small>BP 150/90. Started Telmisartan</small>
                          </div>
                          <div className="vr">
                            <span>03 Mar 2026</span>
                            <b>Lab</b>
                            <small>HbA1c 8.2%, LDL 142</small>
                          </div>
                          <div className="vr">
                            <span>19 Jan 2026</span>
                            <b>ER</b>
                            <small>Reaction to Morphine, noted</small>
                          </div>
                          <div className="vr">
                            <span>11 Nov 2025</span>
                            <b>OPD · Dr. Sharma</b>
                            <small>Lipitor 20 mg started</small>
                          </div>
                          <div className="vr">
                            <span>05 Aug 2025</span>
                            <b>Radiology</b>
                            <small>Chest X-ray, clear</small>
                          </div>
                        </div>
                      </div>
                    </div>{" "}<svg className="ai2-f" viewBox="0 0 40 300" preserveAspectRatio="none" aria-hidden="true">{" "}<path className="b" d="M0 60C20 60 20 90 40 90" /><path className="m" d="M0 60C20 60 20 90 40 90" />{" "}<path className="b" d="M0 150C20 150 20 150 40 150" /><path className="m" d="M0 150C20 150 20 150 40 150" style={{"animationDelay": "-.5s"}} />{" "}<path className="b" d="M0 240C20 240 20 210 40 210" /><path className="m" d="M0 240C20 240 20 210 40 210" style={{"animationDelay": "-1s"}} />{" "}</svg>{" "}<div className="vs-r">
                      <div className="pn-h"><span className="sp">
                          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6z" />
                          </svg>
                        </span>Visit summary<em>Before you open the chart</em></div>
                      <div className="fx sl" style={{"--d": "1.0"}}>
                        <span>Allergy</span>
                        <em><b className="red">Morphine</b>{" · reaction in ER, Jan 2026"}</em>
                      </div>
                      <div className="fx sl" style={{"--d": "1.45"}}>
                        <span>Conditions</span>
                        <em>Type 2 diabetes · Hypertension</em>
                      </div>
                      <div className="fx sl" style={{"--d": "1.9"}}>
                        <span>Trend</span>
                        <em>{"HbA1c "}<b>8.2% → 7.1%</b>{" since March"}</em>
                      </div>
                      <div className="fx sl" style={{"--d": "2.35"}}>
                        <span>Last admission</span>
                        <em>Pneumonia, Oct 2026, 6 days</em>
                      </div>
                      <div className="fx sl" style={{"--d": "2.8"}}>
                        <span>On medicines</span>
                        <em>Metformin 500 · Telmisartan 40 · Lipitor 20</em>
                      </div>
                    </div>{" "}</div>
                </div>
              </div>
            </div>
            <div className="ap" role="tabpanel" id="ai-style" aria-labelledby="ai-style-t">
              <div className="aw ">
                <div className="aw-top">
                  <img src="/assets/6c27126dd9.svg" alt="" />
                  <span className="aw-tabs">
                    <b className="on">OP</b>
                    <b>IP</b>
                    <b>ER</b>
                    <b>OT</b>
                  </span>
                  <span className="aw-q">Search patient, UHID</span>
                  <span className="aw-u" />
                </div>
                <div className="aw-body">
                  <div className="ys">{" "}<div className="pn-h"><span className="sp">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6z" />
                        </svg>
                      </span>Draft note in your style<em>Dr. Sharma · General medicine</em></div>{" "}<div className="ys-n">{" "}<div className="fx yl" style={{"--d": "0.3"}}><i className="h">C/O</i>{" chest pain x 1 day, fever at night"}</div>{" "}<div className="fx yl" style={{"--d": "0.9"}}><i className="h">O/E</i>{" chest B/L creps, SpO"}<sub>2</sub>{" 80% RA"}</div>{" "}<div className="fx yl" style={{"--d": "1.5"}}><i className="h">Imp</i>{" CAP, r/o sepsis"}</div>{" "}<div className="fx yl" style={{"--d": "2.1"}}><i className="h">Adv</i>{" CBC, CRP, CXR PA"}</div>{" "}<div className="fx yl" style={{"--d": "2.7"}}><i className="h">Rx</i>{" Inj. Ceftriaxone 1 g IV BD"}</div>{" "}<div className="fx yl" style={{"--d": "3.3"}}><i className="h">R/V</i>{" after 5 days with reports"}</div>{" "}</div>{" "}<div className="ys-t">
                      <span className="fx " style={{"--d": "3.8"}}>Your abbreviations</span>
                      <span className="fx " style={{"--d": "4.0"}}>Your note order</span>
                      <span className="fx " style={{"--d": "4.2"}}>Your usual tests</span>
                      <span className="fx " style={{"--d": "4.4"}}>Your follow-up habit</span>
                    </div>{" "}</div>
                </div>
              </div>
            </div>
          </div>{" "}</div>{" "}<div className="ai-stats" aria-label="Time saved with Augastam AI">{" "}<div className="as rv">
            <span className="as-k">With AI Visit summary</span>
            <b>
              <span data-to="5">0</span>
              <i>{" hrs"}</i>
            </b>
            <p>saved every week, per doctor, on scrolling through records to find what matters</p>
          </div>{" "}<div className="as rv">
            <span className="as-k">With AI Scribe</span>
            <b>
              <span data-to="2">0</span>
              <i>+ hrs</i>
            </b>
            <p>saved every day, per doctor, on documentation</p>
          </div>{" "}<div className="as as-w rv">
            <span className="as-k">With AI that learns your style</span>
            <b className="as-t">Notes that read like yours</b>
            <p>Fewer edits before you sign, so the time goes back to patient care</p>
          </div>{" "}</div>{" "}</div>{" "}</section>
  );
}
