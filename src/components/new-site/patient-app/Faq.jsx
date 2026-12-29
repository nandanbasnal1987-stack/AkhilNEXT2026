export default function Faq() {
  return (
    <section className="sec pa-faq-s" id="faq" aria-labelledby="fq-h">
      <div className="wrap pa-faq">{" "}<div className="dr-c rv">
          <h2 id="fq-h">{"Common "}<span className="grad-a">questions</span></h2>
          <p className="dr-lead">Something else on your mind? Our team is a call away.</p>
          <a className="ag-lk mp-a" href="/contact/">Talk to us<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg></a>
        </div>{" "}<div className="mqs rv" style={{"--d": ".06s"}}>
          <details className="mfq" open>
            <summary>How do I sign in?</summary>
            <p>Enter your mobile number and confirm with a one-time password. You can also log in with a password.</p>
          </details>
          <details className="mfq">
            <summary>Can I book for my family?</summary>
            <p>Yes. Add family members as profiles and book, view and manage their visits from the same app.</p>
          </details>
          <details className="mfq">
            <summary>Can I see a doctor without going to the hospital?</summary>
            <p>Yes. Choose Video when you book, or pick a specialty under Video Consultation.</p>
          </details>
          <details className="mfq">
            <summary>What can Sarvagya answer?</summary>
            <p>Questions about your appointments, visits, vitals and diagnoses, using your hospital record. It can also book, reschedule or cancel once you confirm. It does not diagnose or suggest doses.</p>
          </details>
          <details className="mfq">
            <summary>Can I share my old reports with the doctor?</summary>
            <p>Yes. Attach prescriptions or lab reports as PDF, JPG or PNG while booking, so the doctor can see them before the visit.</p>
          </details>
        </div>{" "}</div>
    </section>
  );
}
