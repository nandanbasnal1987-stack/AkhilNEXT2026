export default function Faq() {
  return (
    <section className="sec ag-fq" id="faq" aria-labelledby="fq-h">
      <div className="wrap fq-g">{" "}<div className="fq-l">
          <h2 id="fq-h" className="rv">{"Questions, "}<span className="grad-a">answered</span></h2>
          <p className="rv">{"Can't find what you need? Ask Akhil AI below, or write to "}<a href="mailto:sales@akhilsystems.com">sales@akhilsystems.com</a>.</p>
        </div>{" "}<div className="fq-list">
          <details className="fq rv" open>
            <summary>
              <span>Is Augastam HIS the same as Augastam EMR?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Augastam HIS is what Augastam EMR has grown into. The EMR is still at its heart, and the platform now adds Augastam Clinic, IPD, emergency, OT, nursing, pharmacy, LIS, RIS, revenue cycle and the Patient and Doctor apps, all on one patient record.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>Who is Augastam HIS for?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Every scale: a single clinic, a polyclinic with many doctors, a clinic chain with central MIS, a hospital with OPD, IPD, ED and OT, or a multi-tenant hospital network.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>Can we run it on the cloud or on our own servers?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Both, with the same product. On the cloud you get self-service onboarding and updates delivered centrally. On-premise it runs on your servers, patient data stays on site, and your IT team controls access and backups.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>Which standards does it support?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>HL7, FHIR, DICOM and REST APIs for integration, ICD-10, SNOMED CT and LOINC for coded data, and ABDM consent with ABHA IDs. It follows NABH digital standards and is NHA approved.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>How does the AI work, and who checks it?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>The doctor speaks with the patient and Augastam turns the conversation into a structured note, in 80+ languages. It also drafts discharge and 48-hour handover summaries. Nothing is final until a clinician reviews and signs it.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>How is patient data protected?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Role-based access, an audit trail on every action and a password policy are built in. The hospital owns its data, and we sign an NDA with no data sharing.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>Can we change forms and workflows ourselves?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Yes. The form builder, workflow engine, rule engine, template bank, roles and dashboards let your team change Augastam without a new release or custom development.</p>
            </div>
          </details>
          <details className="fq rv">
            <summary>
              <span>Does it connect to our existing lab, PACS or billing systems?</span>
              <i aria-hidden="true" />
            </summary>
            <div className="fq-a">
              <p>Yes. Augastam HIS connects to PACS and modalities, payers and TPAs, the ABDM network and third-party apps through its integration layer.</p>
            </div>
          </details>
        </div>{" "}</div>
    </section>
  );
}
