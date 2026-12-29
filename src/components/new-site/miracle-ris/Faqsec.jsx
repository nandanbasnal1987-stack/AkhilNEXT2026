export default function Faqsec() {
  return (
    <section className="sec faqsec" aria-labelledby="faq-h">
      <div className="wrap faq-wrap">{" "}<div>
          <h2 id="faq-h">Questions about Miracle RIS</h2>
          <p className="aside">{"Something else? "}<a href="/contact/">Talk to our team</a>.</p>
        </div>{" "}<div className="faq">{" "}<details>
            <summary>Is Miracle RIS the same as a PACS?<i aria-hidden="true" /></summary>
            <p>No. RIS manages the workflow, which covers orders, scheduling, worklists, reporting and billing, while PACS stores and displays the images. Miracle RIS integrates with your PACS so both work as one.</p>
          </details>{" "}<details>
            <summary>Which modalities are supported?<i aria-hidden="true" /></summary>
            <p>Any DICOM-compliant modality, including X-ray (CR/DR), CT, MRI, ultrasound, mammography, fluoroscopy and BMD.</p>
          </details>{" "}<details>
            <summary>Can radiologists report remotely?<i aria-hidden="true" /></summary>
            <p>Yes. Authorised radiologists can open the worklist and report securely from another location.</p>
          </details>{" "}<details>
            <summary>How does it help with PCPNDT compliance?<i aria-hidden="true" /></summary>
            <p>For obstetric ultrasound, Miracle RIS captures Form F details with each study and keeps the required records ready for inspection.</p>
          </details>{" "}<details>
            <summary>Can it run as a standalone system?<i aria-hidden="true" /></summary>
            <p>Yes. Imaging centres can use Miracle RIS with its own registration and billing, or connect it with Miracle HMIS in a hospital.</p>
          </details>{" "}</div>{" "}</div>
    </section>
  );
}
