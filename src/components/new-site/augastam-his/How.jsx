export default function How() {
  return (
    <section className="sec ag-hw" id="how" aria-labelledby="hw-h">
      <div className="wrap hw-g">{" "}<div className="hw-l">
          <div className="hw-stick">{" "}<h2 id="hw-h" className="rv">{"How "}<span className="grad-a">it works</span></h2>{" "}<p className="rv">From the first consult to follow-up, the record travels with the patient. Registered once, documented once, available at every step.</p>{" "}<figure className="bw hw-f" aria-hidden="true">
              <div className="bw-bar">
                <i />
                <i />
                <i />
                <span>Augastam HIS</span>
              </div>
              <div className="hw-st" id="hw-st">
                <img className="on" src="/assets/4983bfd0af.webp" alt="" />
                <img loading="lazy" src="/assets/48283c44aa.webp" alt="" />
                <img loading="lazy" src="/assets/fa74b4bc29.webp" alt="" />
                <img loading="lazy" src="/assets/1ec6915e7f.webp" alt="" />
                <img loading="lazy" src="/assets/077388d2e9.webp" alt="" />
                <img loading="lazy" src="/assets/5d11224e35.webp" alt="" />
                <img loading="lazy" src="/assets/3b7d1fabbb.webp" alt="" />
              </div>
            </figure>{" "}<div className="hw-meter" aria-hidden="true">
              <span className="hw-ph" id="hw-ph">OPD</span>
              <div className="hw-bar">
                <i id="hw-bar" />
              </div>
              <span className="hw-cnt"><b id="hw-cur">01</b>{" / 07"}</span>
            </div>{" "}</div>
        </div>{" "}<ol className="hw-list" id="hw-list">
          <span className="hw-line" aria-hidden="true">
            <i id="hw-fill" />
          </span>
          <li className="hw-s" style={{"--i": "0"}}>
            <span className="hw-n">01</span>
            <div>
              <span className="hw-k">OPD</span>
              <h3>OPD consult</h3>
              <p>E-prescription and surgery advice, written with AI from the conversation.</p>
              <span className="hw-m">Augastam EMR</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "1"}}>
            <span className="hw-n">02</span>
            <div>
              <span className="hw-k">OPD</span>
              <h3>Pre-admission</h3>
              <p>Orders, bed booking and admission advice raised from the same consult.</p>
              <span className="hw-m">Augastam EMR</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "2"}}>
            <span className="hw-n">03</span>
            <div>
              <span className="hw-k">IPD and OT</span>
              <h3>Admission</h3>
              <p>ADT, bed allocation and consent, on the patient file already open.</p>
              <span className="hw-m">IPD</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "3"}}>
            <span className="hw-n">04</span>
            <div>
              <span className="hw-k">IPD and OT</span>
              <h3>Surgery</h3>
              <p>OT booked by theatre, surgeon and anaesthetist, with checklist and operative notes.</p>
              <span className="hw-m">Operation theatre</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "4"}}>
            <span className="hw-n">05</span>
            <div>
              <span className="hw-k">IPD and OT</span>
              <h3>Inpatient care</h3>
              <p>CPOE, eMAR and nursing tasks, with early warning scores and escalations.</p>
              <span className="hw-m">Nursing</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "5"}}>
            <span className="hw-n">06</span>
            <div>
              <span className="hw-k">IPD and OT</span>
              <h3>Discharge</h3>
              <p>AI discharge summary, final bill and TPA settled in one ledger.</p>
              <span className="hw-m">Revenue cycle</span>
            </div>
          </li>
          <li className="hw-s" style={{"--i": "6"}}>
            <span className="hw-n">07</span>
            <div>
              <span className="hw-k">Home</span>
              <h3>Follow-up</h3>
              <p>Appointment and reminders on the Patient app, with the same record.</p>
              <span className="hw-m">Patient app</span>
            </div>
          </li>
        </ol>{" "}</div>
    </section>
  );
}
