export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-h">{" "}<span className="blob b1" aria-hidden="true" /><span className="blob b2" aria-hidden="true" /><span className="blob b3" aria-hidden="true" />{" "}<div className="fcs" aria-hidden="true">{" "}<div className="fc fc1" data-dock="#list li:first-child .row" data-ax="0.32">
          <div className="fc-tilt">
            <div className="fc-in">{" "}<p className="fc-h"><i className="ic b">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </i>Today’s worklist</p>{" "}<ul className="fc-list">
                <li><span className="d r" />CT brain, plain<em className="t stat">STAT</em></li>
                <li><span className="d a" />Chest PA view<em className="t rep">To report</em></li>
                <li><span className="d" />MRI lumbar spine<em className="t rep">To report</em></li>
                <li><span className="d" />USG abdomen<em className="t ok">Signed</em></li>
              </ul>{" "}</div>
          </div>
        </div>{" "}<div className="fc fc2" data-dock="#list li:last-child .row" data-ax="0.32">
          <div className="fc-tilt">
            <div className="fc-in">{" "}<p className="fc-h">
                <i className="ic g">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </i>
                <span>Reports signed<small>today, all modalities</small></span>
              </p>{" "}<p className="fc-big">128</p>{" "}</div>
          </div>
        </div>{" "}<div className="fc fc3" data-dock="#study .scan">
          <div className="fc-tilt">
            <div className="fc-in">{" "}<p className="fc-h">
                <i className="ic b">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </i>
                <span>Imaging rooms<small><b>5</b>{" rooms live"}</small></span>
              </p>{" "}<div className="fc-thumbs">
                <figure>
                  <img src={"https://images.pexels.com/photos/5723883/pexels-photo-5723883.jpeg?auto=compress&cs=tinysrgb&w=300"} width="300" height="200" alt="" loading="lazy" />
                  <figcaption>CT 1</figcaption>
                </figure>
                <figure>
                  <img src={"https://images.pexels.com/photos/4226139/pexels-photo-4226139.jpeg?auto=compress&cs=tinysrgb&w=300"} width="300" height="200" alt="" loading="lazy" />
                  <figcaption>MRI 1</figcaption>
                </figure>
                <figure>
                  <img src={"https://images.pexels.com/photos/4225877/pexels-photo-4225877.jpeg?auto=compress&cs=tinysrgb&w=300"} width="300" height="200" alt="" loading="lazy" />
                  <figcaption>X-ray 1</figcaption>
                </figure>
              </div>{" "}<p className="fc-foot"><span className="d g" />Next slot: CT 1 at 11:30</p>{" "}</div>
          </div>
        </div>{" "}<div className="fc fc4" data-dock="#study dl">
          <div className="fc-tilt">
            <div className="fc-in">{" "}<p className="fc-h">
                <i className="ic c">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </i>
                <span>STAT turnaround<small>average this week</small></span>
              </p>{" "}<p className="fc-big">38<span>{" min"}</span></p>{" "}</div>
          </div>
        </div>{" "}</div>{" "}<div className="wrap">{" "}<p className="eb">
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="4" />
              <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
            </svg>Miracle RIS, radiology information system</span>
        </p>{" "}<h1 id="hero-h">
          <span className="ln">
            <span>Every scan, from order</span>
          </span>
          <span className="ln">
            <span className="grad">to signed report</span>
          </span>
          <span className="ln">
            <span>on one screen</span>
          </span>
        </h1>{" "}<p className="sub fade">Scheduling, your scanners, PACS and reporting in one worklist, connected to Miracle HMIS, so no study waits unseen.</p>{" "}<div className="cta fade f2">{" "}<a className="btn" href="/contact/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2.5" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>Book a demo</a>{" "}</div>{" "}<div className="stage"><span className="shadow" aria-hidden="true" />{" "}<div className="tilt" id="tilt">{" "}<div className="app" id="app" aria-label="Interactive preview of the Miracle RIS radiologist worklist, with sample studies" role="region">{" "}<nav className="rail" aria-label="Preview sections">{" "}<span className="mark" aria-hidden="true">R</span>{" "}<button type="button" aria-current="page" aria-label="Worklist">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                  </svg>
                </button>{" "}<button type="button" aria-label="Schedule">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                  </svg>
                </button>{" "}<button type="button" aria-label="Viewer">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </button>{" "}<button type="button" aria-label="Reports">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                    <path d="M14 3v6h6M8 13h8M8 17h5" />
                  </svg>
                </button>{" "}<button type="button" aria-label="Analytics">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 3v18h18M8 17v-5M13 17V8M18 17v-3" />
                  </svg>
                </button>{" "}</nav>{" "}<div className="main">{" "}<div className="top">{" "}<h2>Radiologist worklist</h2>{" "}<div className="search" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>Search patient or accession</div>{" "}<span className="me" aria-hidden="true">DR</span>{" "}</div>{" "}<div className="tabsbar" role="tablist" aria-label="Filter studies" id="tabs" />{" "}<div className="body">{" "}<ul className="list" id="list" role="listbox" aria-label="Studies" />{" "}<div className="study" id="study" aria-live="polite" />{" "}</div>{" "}</div>{" "}<div className="toast" id="toast" role="status">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
                <span id="toast-t" />
              </div>{" "}</div>{" "}</div>{" "}</div>{" "}<div className="trust fade f2">{" "}<p>Trusted by leading hospitals and medical colleges across 11 countries</p>{" "}<div className="marquee">
            <ul className="mq">
              <li>
                <img src="/images/clients/doms/care-hospital-akhilsystems.png" alt="CARE Hospitals" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/aster-group-akhilsystems.png" alt="Aster Group" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/moolchand-hospital-akhilsystems.png" alt="Moolchand Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/qrg-hospital-akhilsystems.png" alt="QRG Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/sagar-hospital-akhilsystems.png" alt="Sagar Hospitals" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/psri-hospital-akhilsystems.png" alt="PSRI Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/women-motherhod-hospital-akhilsystems.png" alt="Women’s Center by Motherhood" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/sahara-hospital-akhilsystems.png" alt="Sahara Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/regency-hospital-akhilsystems.png" alt="Regency Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/venkateshwar-hospital-akhilsystems.png" alt="Venkateshwar Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/yashoda-hospital-akhilsystems.png" alt="Yashoda Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/sri-balaji-action-medical-akhilsystems.png" alt="Sri Balaji Action Medical Institute" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/NKP-Salve-institute-medicalsciences.png" alt="NKP Salve Institute of Medical Sciences" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/kiran-hospital.png" alt="Kiran Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/sehgal-neo-hospital.png" alt="Sehgal Neo Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/mission-hospital.png" alt="Mission Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li>
                <img src="/images/clients/doms/sharda-hospital-akhilsystems.png" alt="Sharda Hospital" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/care-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/aster-group-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/moolchand-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/qrg-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/sagar-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/psri-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/women-motherhod-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/sahara-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/regency-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/venkateshwar-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/yashoda-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/sri-balaji-action-medical-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/NKP-Salve-institute-medicalsciences.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/kiran-hospital.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/sehgal-neo-hospital.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/mission-hospital.png" alt="" width="437" height="251" loading="lazy" />
              </li>
              <li aria-hidden="true">
                <img src="/images/clients/doms/sharda-hospital-akhilsystems.png" alt="" width="437" height="251" loading="lazy" />
              </li>
            </ul>
          </div>{" "}</div>{" "}</div>{" "}</section>
  );
}
