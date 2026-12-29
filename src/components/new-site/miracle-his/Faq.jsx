export default function Faq() {
  return (
    <section className="sec mh-sec" id="faq" aria-labelledby="fq2-h">
      <div className="wrap mh-faq">{" "}<div className="dr-c rv">
          <h2 id="fq2-h">{"Questions, "}<span className="grad-a">answered</span></h2>
          <p className="dr-lead">Something else on your mind? Our team is a call away.</p>
          <a className="ag-lk mp-a" href="/contact/">Talk to an expert<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg></a>
        </div>{" "}<div className="mqs rv">
          <details className="mfq" open>
            <summary>Who is Miracle HIS for?</summary>
            <p>Large corporate hospitals and hospital groups that are growing. Its modules also fit single-speciality hospitals and scale to multi-facility networks.</p>
          </details>
          <details className="mfq">
            <summary>Can we start with a few modules?</summary>
            <p>Yes. Miracle HIS is modular. Start with OPD, IPD, pharmacy or diagnostics and add the rest on the same record.</p>
          </details>
          <details className="mfq">
            <summary>Does it work with our existing systems?</summary>
            <p>Yes. It supports HL7, FHIR, CDA, DICOM and APIs, and connects with PACS, RIS, CRM, ERP and IoT devices.</p>
          </details>
          <details className="mfq">
            <summary>Is it ABDM compliant?</summary>
            <p>It syncs in real time with ABDM components: HFR, HPR, Scan and Share, and PHR.</p>
          </details>
          <details className="mfq">
            <summary>How is our data protected?</summary>
            <p>Miracle HIS is ISO/IEC 27001 and 9001 certified, with role-based access and audit trails on every record.</p>
          </details>
        </div>{" "}</div>
    </section>
  );
}
