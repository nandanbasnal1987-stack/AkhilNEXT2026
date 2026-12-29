export default function Hero() {
  return (
    <section className="ag-hero ag-dark" id="hero" aria-labelledby="ah-h"><div className="wrap ag-hg">{" "}<div className="ag-hc">{" "}<h1 id="ah-h" className="rv" style={{"--d": ".05s"}}>{"One platform. "}<span className="grad-a">Every care setting.</span></h1>{" "}<p className="rv" style={{"--d": ".1s"}}>Augastam HIS runs a single clinic, a busy hospital or a whole network on one patient record: OPD, IPD, emergency, OT, nursing, billing and AI notes, in one place.</p>{" "}<div className="cta rv" style={{"--d": ".15s"}}>
            <a className="btn" href="#demo">Book a demo</a>
            <a className="ag-lk" href="#how">See how it works<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg></a>
          </div>{" "}<dl className="ag-proof rv" style={{"--d": ".2s"}}>{" "}<div>
              <dt>
                <span data-to="25">0</span>
                <i>+</i>
              </dt>
              <dd>Facilities live</dd>
            </div>{" "}<div>
              <dt>
                <span>1</span>
                <i>{" lakh+"}</i>
              </dt>
              <dd>Prescriptions written</dd>
            </div>{" "}<div>
              <dt>
                <span data-to="80">0</span>
                <i>+</i>
              </dt>
              <dd>Languages for AI notes</dd>
            </div>{" "}</dl>{" "}</div>{" "}<div className="ag-hv rv" style={{"--d": ".1s"}}>{" "}<div className="ag-ph" id="ag-ph">
            <figure className="bw bw-main">
              <div className="bw-bar">
                <i />
                <i />
                <i />
                <span>demo.augastam.com/ipd/patient-dashboard</span>
              </div>
              <img src="/assets/5d11224e35.webp" alt="Augastam HIS inpatient dashboard with vitals, allergy, diagnosis and medication" />
            </figure>
            <figure className="bw bw-sub">
              <div className="bw-bar">
                <i />
                <i />
                <i />
                <span>Augastam AI · Structured notes</span>
              </div>
              <img src="/assets/bf1772e998.webp" alt="Augastam AI turning a typed note into structured vitals, complaints and orders" />
            </figure>
          </div>{" "}<div className="ag-chip c1" data-par="-18">
            <span className="d g" />
            <b>ESI 2 · Morphine allergy flagged</b>
            <small>Inpatient dashboard, live</small>
          </div>{" "}<div className="ag-chip c2" data-par="22">
            <span className="sp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
              </svg>
            </span>
            <b>Note structured by AI</b>
            <small>Vitals, complaints, CBC · LFT · KFT</small>
          </div>{" "}</div>{" "}</div>{" "}</section>
  );
}
