export default function Trust() {
  return (
    <section className="sec mh-sec" id="trust" aria-labelledby="tr-h">
      <div className="wrap">{" "}<div className="dr-c dr-c-center rv">
          <h2 id="tr-h">{"Connected to everything, "}<span className="grad-a">closed to everyone else</span></h2>
        </div>{" "}<div className="tr2">{" "}<div className="trc rv"><div className="trc-v tv1">
              <div className="io2">
                <span className="io2-s" style={{"--k": "0"}}>PACS</span>
                <span className="io2-s" style={{"--k": "1"}}>RIS</span>
                <span className="io2-s" style={{"--k": "2"}}>CRM</span>
                <span className="io2-s" style={{"--k": "3"}}>ERP</span>
                <span className="io2-s" style={{"--k": "4"}}>IoT</span>
                <span className="io2-c">
                  <img src="/images/MiracleHIS.svg" alt="" />
                </span>
              </div>
            </div>{" "}<div className="trc-t"><h3>Interoperable by design</h3><p>HL7, FHIR, CDA, DICOM and APIs. Works with PACS, RIS, CRM, ERP and IoT, and syncs live with ABDM.</p>{" "}<p className="abdm">
                <span>HFR</span>
                <span>HPR</span>
                <span>Scan and Share</span>
                <span>PHR</span>
              </p></div></div>{" "}<div className="trc rv" style={{"--d": ".06s"}}><div className="trc-v tv2">
              <span className="shd">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="scb" style={{"--k": "0"}}>ISO/IEC 27001</span>
              <span className="scb" style={{"--k": "1"}}>ISO 9001</span>
              <span className="scb" style={{"--k": "2"}}>Role-based access</span>
              <span className="scb" style={{"--k": "3"}}>Audit trail</span>
              <span className="scb" style={{"--k": "4"}}>NABH-ready</span>
            </div>{" "}<div className="trc-t">
              <h3>Secure and compliant</h3>
              <p>ISO/IEC 27001 and 9001 certified, with role-based access, full audit trails and NABH-ready configurations.</p>
            </div></div>{" "}</div>{" "}</div>
    </section>
  );
}
