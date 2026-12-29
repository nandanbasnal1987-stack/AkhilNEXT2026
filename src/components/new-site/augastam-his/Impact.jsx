export default function Impact() {
  return (
    <section className="sec ag-im" id="impact" aria-labelledby="im-h">
      <div className="wrap">{" "}<div className="sec-head rv">
          <h2 id="im-h">{"One patient. "}<span className="grad-a">One record.</span>{" Every handover."}</h2>
          <p>Most hospitals run a different system for each department, so every handover means typing it again, waiting, and risk. Drag the handle to see the difference.</p>
        </div>{" "}<div className="ba rv" id="ba" style={{"--x": "50%"}}>{" "}<div className="ba-side ba-before" aria-hidden="true"><span className="ba-tag bad">Without Augastam</span><svg className="ba-lines" viewBox="0 0 1000 520" preserveAspectRatio="none">
              <g id="ba-lb" />
            </svg>{" "}<div className="ba-core b">
              <b>Patient</b>
              <small>10 systems, 10 logins</small>
            </div><ul className="ba-nodes" id="ba-nb">
              <li>EMR</li>
              <li>Lab system</li>
              <li>Pharmacy software</li>
              <li>Billing and TPA</li>
              <li>Nursing charts</li>
              <li>Reports and MIS</li>
              <li>Appointment app</li>
              <li>PACS viewer</li>
              <li>Excel registers</li>
              <li>Paper case sheets</li>
            </ul></div>{" "}<div className="ba-side ba-after" aria-hidden="true"><span className="ba-tag good">With Augastam HIS</span><svg className="ba-lines" viewBox="0 0 1000 520" preserveAspectRatio="none">
              <g id="ba-la" />
            </svg>{" "}<div className="ba-core a">
              <b>Augastam HIS</b>
              <small>One patient record<br />One data layer</small>
            </div><ul className="ba-nodes" id="ba-na">
              <li>Augastam Clinic</li>
              <li>Augastam EMR</li>
              <li>LIS</li>
              <li>RIS</li>
              <li>Pharmacy</li>
              <li>Nursing</li>
              <li>Billing and TPA</li>
              <li>Patient app</li>
              <li>Doctor app</li>
              <li>Diet and physio</li>
            </ul></div>{" "}<div className="ba-h" id="ba-h" role="slider" tabIndex="0" aria-label="Compare without and with Augastam" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
              </svg>
            </span>
          </div>{" "}</div>{" "}<ul className="cmp" aria-label="What changes">
          <li className="cmp-hd">
            <span>Without Augastam</span>
            <span />
            <span>With Augastam HIS</span>
          </li>
          <li className="cmp-r rv" style={{"--d": "0.00s"}}>
            <span className="x"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>Re-entering the same details at every desk</span>
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="o"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </i>Registered once, documented once</span>
          </li>
          <li className="cmp-r rv" style={{"--d": "0.05s"}}>
            <span className="x"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>A separate login for EMR, lab, pharmacy and billing</span>
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="o"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </i>One login and one patient record</span>
          </li>
          <li className="cmp-r rv" style={{"--d": "0.10s"}}>
            <span className="x"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>Paper case sheets and Excel registers</span>
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="o"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </i>Structured, coded data: ICD-10, SNOMED CT, LOINC</span>
          </li>
          <li className="cmp-r rv" style={{"--d": "0.15s"}}>
            <span className="x"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>MIS stitched together from different systems</span>
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="o"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </i>Live reports from one data layer</span>
          </li>
          <li className="cmp-r rv" style={{"--d": "0.20s"}}>
            <span className="x"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 7l10 10M17 7 7 17" />
                </svg>
              </i>Handovers by phone and paper</span>
            <span className="ar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12h15M14 6l6 6-6 6" />
              </svg>
            </span>
            <span className="o"><i className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" />
                </svg>
              </i>Alerts, tasks and AI handover summaries</span>
          </li>
        </ul>{" "}<div className="cs rv" id="cs">{" "}<div className="cs-c">{" "}<span className="cs-k">One record, four care settings</span>{" "}<h3>Every care setting opens the same record</h3>{" "}<p>Outpatients, wards, emergency and theatres work from one patient file. Switch a tab to see each list in the demo account.</p>{" "}<div className="cs-tabs" role="tablist" aria-label="Care settings">
              <button type="button" role="tab" className="on" data-i="0" aria-selected="true">OP</button>
              <button type="button" role="tab" data-i="1" aria-selected="false">IP</button>
              <button type="button" role="tab" data-i="2" aria-selected="false">ER</button>
              <button type="button" role="tab" data-i="3" aria-selected="false">OT</button>
            </div>{" "}<p className="cs-cap" id="cs-cap" aria-live="polite">Outpatients: the day's queue, visit status and vitals, in one list.</p>{" "}<div className="cs-cta">
              <a className="btn" href="#demo">Book a demo</a>
              <a className="ag-lk" href="#features">Explore features<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></a>
            </div>{" "}</div>{" "}<div className="mon" aria-hidden="false">{" "}<div className="mon-scr">
              <figure className="bw cs-f">
                <div className="bw-bar">
                  <i />
                  <i />
                  <i />
                  <span id="cs-url">demo.augastam.com/visit-list</span>
                </div>
                <div className="cs-st">
                  <img className="on" src="/assets/4983bfd0af.webp" alt="Outpatient visit list with queue numbers and visit status" data-u="demo.augastam.com/visit-list" />
                  <img loading="lazy" src="/assets/fa74b4bc29.webp" alt="Inpatient list with overdue tasks, alerts and risk flags" data-u="demo.augastam.com/ipd/ip-visit-list" />
                  <img loading="lazy" src="/assets/147ee57f2a.webp" alt="Emergency list with triage beds and ESI scores" data-u="demo.augastam.com/ipd/er-visit-list" />
                  <img loading="lazy" src="/assets/1ec6915e7f.webp" alt="OT bookings by surgeon, theatre and status" data-u="demo.augastam.com/ipd/ot-visit-list" />
                </div>
                <span className="cs-prog" aria-hidden="true">
                  <i id="cs-bar" />
                </span>
              </figure>
            </div>{" "}<span className="mon-chin" aria-hidden="true" /><span className="mon-neck" aria-hidden="true" /><span className="mon-base" aria-hidden="true" />{" "}</div>{" "}</div>{" "}</div>
    </section>
  );
}
