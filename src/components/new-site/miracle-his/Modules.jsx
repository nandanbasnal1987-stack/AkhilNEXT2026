export default function Modules() {
  return (
    <section className="sec mh-sec" id="modules" aria-labelledby="md-h">
      <div className="wrap">{" "}<div className="dr-c dr-c-center rv">
          <h2 id="md-h">{"One system, "}<span className="grad-a">every department</span></h2>
          <p className="dr-lead">Modular, so you start where it hurts most and add the rest when you are ready.</p>
        </div>{" "}<div className="mtabs rv" role="tablist" aria-label="Miracle HIS modules">
          <button type="button" role="tab" className="mt on" data-i="0" aria-selected="true" aria-controls="mp0" id="mtb0">
            <span>Digital OPD</span>
            <i className="mt-p">
              <b />
            </i>
          </button>
          <button type="button" role="tab" className="mt" data-i="1" aria-selected="false" aria-controls="mp1" id="mtb1">
            <span>Digital IPD</span>
            <i className="mt-p">
              <b />
            </i>
          </button>
          <button type="button" role="tab" className="mt" data-i="2" aria-selected="false" aria-controls="mp2" id="mtb2">
            <span>Supply chain and pharmacy</span>
            <i className="mt-p">
              <b />
            </i>
          </button>
          <button type="button" role="tab" className="mt" data-i="3" aria-selected="false" aria-controls="mp3" id="mtb3">
            <span>Diagnostic solutions</span>
            <i className="mt-p">
              <b />
            </i>
          </button>
        </div>{" "}<div className="mps rv" id="mps">
          <div className="mp on" id="mp0" role="tabpanel" aria-labelledby="mtb0"><div className="mp-c">
              <h3>From registration to prescription in one flow.</h3>
              <ul>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Appointments, tokens and queues</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Consult notes and e-prescriptions</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Bills raised at the desk</li>
              </ul>
              <a className="ag-lk mp-a" href="#demo">See it in a demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></a>
            </div>{" "}<figure className="mp-v">
              <img src="/images/dig-opd.webp" alt="Digital OPD" loading="lazy" />
              <div className="lc">
                <span className="lc-k">Token 24</span>
                <b>Dr. Mehta · Cardiology</b>
                <small>In consult · 6 waiting</small>
              </div>
            </figure></div>
          <div className="mp" id="mp1" role="tabpanel" aria-labelledby="mtb1"><div className="mp-c">
              <h3>Admission to discharge, without paper.</h3>
              <ul>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Beds, transfers and packages</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Orders, nursing notes and MAR</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Discharge summary with the final bill</li>
              </ul>
              <a className="ag-lk mp-a" href="#demo">See it in a demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></a>
            </div>{" "}<figure className="mp-v">
              <img src="/images/ipd.png" alt="Digital IPD" loading="lazy" />
              <div className="lc">
                <span className="lc-k">Bed 12 · Ward 4B</span>
                <b>Discharge due today</b>
                <small>Final bill ready</small>
              </div>
            </figure></div>
          <div className="mp" id="mp2" role="tabpanel" aria-labelledby="mtb2"><div className="mp-c">
              <h3>Stock that bills itself.</h3>
              <ul>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Indents, purchase orders and GRN</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Batch, expiry and reorder levels</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Ward and OPD issues charged automatically</li>
              </ul>
              <a className="ag-lk mp-a" href="#demo">See it in a demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></a>
            </div>{" "}<figure className="mp-v">
              <img src="/images/Supply_chain_Pharmacy.png" alt="Supply chain and pharmacy" loading="lazy" />
              <div className="lc">
                <span className="lc-k warn">Low stock</span>
                <b>Paracetamol 650 mg</b>
                <small>120 left · reorder raised</small>
              </div>
            </figure></div>
          <div className="mp" id="mp3" role="tabpanel" aria-labelledby="mtb3"><div className="mp-c">
              <h3>Orders in, reports out.</h3>
              <ul>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Lab and imaging orders from the doctor's screen</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Sample tracking and result validation</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5L20 7" />
                  </svg>Reports to the doctor and patient app</li>
              </ul>
              <a className="ag-lk mp-a" href="#demo">See it in a demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></a>
            </div>{" "}<figure className="mp-v">
              <img src="/images/Diagnostic_Solutions.png" alt="Diagnostic solutions" loading="lazy" />
              <div className="lc">
                <span className="lc-k ok">Report ready</span>
                <b>CBC · Bed 12</b>
                <small>Validated · sent to doctor</small>
              </div>
            </figure></div>
        </div>{" "}</div>
    </section>
  );
}
