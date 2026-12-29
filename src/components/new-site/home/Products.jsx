export default function Products() {
  return (
    <section className="sec" id="products" aria-labelledby="pr-h" style={{"paddingBottom": "clamp(56px,7vw,96px)"}}>{" "}<div className="wrap">{" "}<div className="sec-head rv">
          <h2 id="pr-h">{"Every Akhil product, "}<span className="grad-a">in one place</span></h2>
          <p>Hospital, clinic, lab, radiology and mobile apps, all on one patient record. Pick your setting to see what fits.</p>
        </div>{" "}<div className="rail-top rv">{" "}<div className="seg" role="group" aria-label="Jump to a care setting">
            <button type="button" data-j="hosp" aria-pressed="true">Hospitals</button>
            <button type="button" data-j="clin" aria-pressed="false">Clinics</button>
            <button type="button" data-j="diag" aria-pressed="false">Diagnostics</button>
            <button type="button" data-j="apps" aria-pressed="false">Mobile apps</button>
          </div>{" "}<div className="rail-nav">
            <button type="button" id="pr-prev" aria-label="Previous products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" id="pr-next" aria-label="Next products">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>{" "}</div>{" "}</div>{" "}<div className="drail" id="prail" tabIndex="0" aria-label="Products, drag or scroll sideways">
        <ul>
          <li data-g="hosp">
            <a className="ph-card pc" href="/products/miracle-his" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/39128512/pexels-photo-39128512.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Hospitals</span>
              </figure>
              <div className="pc-b">
                <h3>Miracle HIS</h3>
                <p>End-to-end management for mid-size to large hospitals: OPD, IPD, billing, pharmacy and MIS.</p>
                <span className="more">Explore Miracle HIS<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="hosp">
            <a className="ph-card pc" href="/Moc/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/8532637/pexels-photo-8532637.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 60%"}} />
                <span className="k">Hospitals</span>
              </figure>
              <div className="pc-b">
                <h3>Miracle on Cloud</h3>
                <p>Cloud hospital management for growing hospitals that want to go live without their own servers.</p>
                <span className="more">Explore Miracle on Cloud<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="clin">
            <a className="ph-card pc" href="/Augastam/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/12585206/pexels-photo-12585206.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Clinics</span>
              </figure>
              <div className="pc-b">
                <h3>Augastam EMR</h3>
                <p>Smart templates, dynamic reports and one patient journey from first visit to follow-up.</p>
                <span className="more">Explore Augastam EMR<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="clin">
            <a className="ph-card pc" href="/AugastamClinic/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/7723510/pexels-photo-7723510.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Clinics</span>
              </figure>
              <div className="pc-b">
                <h3>Augastam Clinical</h3>
                <p>Point-of-care decisions with clinical decision support and configurable templates.</p>
                <span className="more">Explore Augastam Clinical<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="diag">
            <a className="ph-card pc" href="/contact/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/4047150/pexels-photo-4047150.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Diagnostics</span>
                <span className="new">New</span>
              </figure>
              <div className="pc-b">
                <h3>Miracle LIS</h3>
                <p>From sample collection to signed report, with analyser interfaces and home collection.</p>
                <span className="more">Explore Miracle LIS<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="diag">
            <a className="ph-card pc" href="/products/miracle-ris" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/13176357/pexels-photo-13176357.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Diagnostics</span>
                <span className="new">New</span>
              </figure>
              <div className="pc-b">
                <h3>Miracle RIS</h3>
                <p>Every scan from order to signed report, with DICOM worklists and PCPNDT built in.</p>
                <span className="more">Explore Miracle RIS<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="apps">
            <a className="ph-card pc" href="/products/patient-app" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/3295213/pexels-photo-3295213.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "60% 50%"}} />
                <span className="k">Mobile apps</span>
              </figure>
              <div className="pc-b">
                <h3>Patient app</h3>
                <p>Appointments, reports and bills on the patient’s phone.</p>
                <span className="more">Explore Patient app<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="apps">
            <a className="ph-card pc" href="/products/doctor-app" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/4631067/pexels-photo-4631067.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 40%"}} />
                <span className="k">Mobile apps</span>
              </figure>
              <div className="pc-b">
                <h3>Doctor app</h3>
                <p>Patient lists, results and orders on rounds.</p>
                <span className="more">Explore Doctor app<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="apps">
            <a className="ph-card pc" href="/cxoapp/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/3945689/pexels-photo-3945689.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Mobile apps</span>
              </figure>
              <div className="pc-b">
                <h3>CXO app</h3>
                <p>Census, revenue and collections for hospital leadership.</p>
                <span className="more">Explore CXO app<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
          <li data-g="apps">
            <a className="ph-card pc" href="/Phlebotomyapp/" draggable="false">
              <figure>
                <img src={"https://images.pexels.com/photos/4040557/pexels-photo-4040557.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 50%"}} />
                <span className="k">Mobile apps</span>
              </figure>
              <div className="pc-b">
                <h3>Phlebotomy app</h3>
                <p>Home-collection routes, sample tracking and handover.</p>
                <span className="more">Explore Phlebotomy app<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg></span>
              </div>
            </a>
          </li>
        </ul>
      </div>{" "}<div className="wrap">
        <div className="rail-bar" aria-hidden="true">
          <i id="pr-bar" />
        </div>
      </div>{" "}</section>
  );
}
