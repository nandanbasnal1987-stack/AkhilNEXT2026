export default function Hdr() {
  return (
    <header className="bar" id="hdr"><div className="wrap">{" "}<a className="logo" href="/" aria-label="Akhil Systems home">
          <img src="/images/akhil-logo.png" alt="Akhil Systems Pvt. Ltd." width="735" height="146" />
        </a>{" "}<nav className="nav" aria-label="Main">{" "}<a href="/about-us" aria-current="page">About us</a>{" "}<div className="menu pm-menu">{" "}<button type="button" id="pm-btn" aria-expanded="false" aria-controls="pm">{"Products "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg></button>{" "}</div>{" "}<a href="/OurClients/">Clients</a>{" "}<a href="/OurCareer/">Career</a>{" "}<a href="/contact/">Contact us</a>{" "}</nav>{" "}<a className="talk" href="/contact/">{"Talk to Expert "}<img src="/images/Call_icon.svg" alt="" width="18" height="18" /></a>{" "}<button className="burger" type="button" aria-label="Open menu" data-on-click={"document.getElementById('hdr').classList.toggle('open')"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>{" "}</div>{" "}<div className="pm" id="pm" role="region" aria-label="Products" hidden>{" "}<button type="button" className="pm-back" id="pm-back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" />
          </svg>Menu</button>{" "}<div className="pm-in pm4">{" "}<div className="pm-g">
            <p className="pm-gt">Hospitals</p>
            <ul>
              <li>
                <a className="pm-it" href="/products/miracle-his" data-k="his">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 21V7l8-4 8 4v14" />
                      <path d="M9 21v-5h6v5" />
                      <path d="M12 7v5M9.5 9.5h5" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Miracle HMIS</b>
                    <small>Hospital management information system</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="pm-it" href="/Moc/" data-k="moc">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z" />
                      <path d="M12 12v5M9.5 14.5h5" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Miracle on Cloud</b>
                    <small>50+ hospitals trust Miracle on Cloud</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="pm-it" href="/contact/" data-k="home">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 11l9-7 9 7" />
                      <path d="M5 10v10h14V10" />
                      <path d="M12 13v5M9.5 15.5h5" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Miracle Health@Home</b>
                    <small>Connected homecare for better outcomes</small>
                  </span>
                </a>
              </li>
            </ul>
          </div>{" "}<div className="pm-col">
            <div className="pm-g">
              <p className="pm-gt">Clinics</p>
              <ul>
                <li>
                  <a className="pm-it" href="/products/augastam-his" data-k="emr">
                    <span className="pm-ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="4" y="3" width="16" height="18" rx="2" />
                        <path d="M8 8h8M8 12h8M8 16h5" />
                      </svg>
                    </span>
                    <span className="pm-tx">
                      <b>Augastam HIS<em className="pm-new">New</em></b>
                      <small>Formerly Augastam EMR: one platform, every care setting</small>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="pm-it" href="/AugastamClinic/" data-k="clinic">
                    <span className="pm-ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 3v6a4 4 0 0 0 8 0V3" />
                        <path d="M10 13v3a5 5 0 0 0 10 0v-2" />
                        <circle cx="20" cy="12" r="2" />
                      </svg>
                    </span>
                    <span className="pm-tx">
                      <b>Augastam Clinic</b>
                      <small>Simpler daily operations for modern clinics</small>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="pm-g">
              <p className="pm-gt">Diagnostics</p>
              <ul>
                <li>
                  <a className="pm-it" href="/contact/" data-k="lis">
                    <span className="pm-ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3" />
                        <path d="M7.5 15h9" />
                      </svg>
                    </span>
                    <span className="pm-tx">
                      <b>Miracle LIS<em className="pm-new">New</em></b>
                      <small>Accurate lab management for faster diagnostics</small>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="pm-it" href="/products/miracle-ris" data-k="ris">
                    <span className="pm-ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="14" rx="2" />
                        <circle cx="12" cy="11" r="3.5" />
                        <path d="M8 21h8" />
                      </svg>
                    </span>
                    <span className="pm-tx">
                      <b>Miracle RIS<em className="pm-new">New</em></b>
                      <small>Advanced imaging management for better care</small>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>{" "}<div className="pm-g">
            <p className="pm-gt">Mobility solutions</p>
            <ul>
              <li>
                <a className="pm-it" href="/products/patient-app">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Patient app</b>
                    <small>Appointments, reports and bills on the phone</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="pm-it" href="/products/doctor-app">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Doctor app</b>
                    <small>Patient lists, results and orders on rounds</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="pm-it" href="/cxoapp/">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>CXO app</b>
                    <small>Census, revenue and collections for leadership</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="pm-it" href="/Phlebotomyapp/">
                  <span className="pm-ic">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                      <path d="M11 18.5h2" />
                    </svg>
                  </span>
                  <span className="pm-tx">
                    <b>Phlebotomy app</b>
                    <small>Home-collection routes and sample tracking</small>
                  </span>
                </a>
              </li>
            </ul>
          </div>{" "}<div className="pm-g pm-aig"><p className="pm-gt">AI suite</p>{" "}<a className="pm-aic" href="/#augastam-ai">{" "}<figure className="pm-aiv" aria-hidden="true">
                <span className="pm-new ai">4 models</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                  <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z" />
                </svg>
                <span className="pm-wv">
                  <i style={{"--h": "8"}} />
                  <i style={{"--h": "16"}} />
                  <i style={{"--h": "11"}} />
                  <i style={{"--h": "20"}} />
                  <i style={{"--h": "13"}} />
                  <i style={{"--h": "18"}} />
                  <i style={{"--h": "9"}} />
                  <i style={{"--h": "15"}} />
                  <i style={{"--h": "6"}} />
                  <i style={{"--h": "12"}} />
                </span>
              </figure>{" "}<div className="pm-aib"><b className="pm-ain">Augnity AI</b><ul>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                      <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z" />
                    </svg>
                    <span><b>Ambient AI</b>listens to the consult</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                      <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z" />
                    </svg>
                    <span><b>Scribe</b>speech straight into fields</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                      <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z" />
                    </svg>
                    <span><b>OCR</b>reads paper reports</span>
                  </li>
                  <li>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
                      <path d="M18 15l.8 2.2 2.2.8-2.2.8L18 21l-.8-2.2-2.2-.8 2.2-.8z" />
                    </svg>
                    <span><b>Visit Summary</b>every past visit, summed up</span>
                  </li>
                </ul>{" "}<small>Built into Augastam EMR and Miracle HIS, and integrates with the system you already run.</small>{" "}<span className="pm-aigo">{"Explore Augnity AI "}<span aria-hidden="true">→</span></span></div>{" "}</a>{" "}</div>{" "}</div>{" "}</div></header>
  );
}
