export default function Hdr() {
  return (
    <header className="bar" id="hdr">
      <div className="wrap">{" "}<a className="logo" href="/" aria-label="Akhil Systems home">
          <img src="/images/akhil-logo.png" alt="Akhil Systems Pvt. Ltd." width="735" height="146" />
        </a>{" "}<nav className="nav" aria-label="Main">{" "}<a href="/about-us">About us</a>{" "}<div className="menu on">{" "}<button type="button" aria-haspopup="true">{"Products "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg></button>{" "}<ul>
              <li>
                <a href="/products/miracle-his">Miracle HMIS</a>
              </li>
              <li>
                <a href="/Moc/">Miracle on Cloud</a>
              </li>
              <li>
                <a href="/contact/">Miracle LIS</a>
              </li>
              <li>
                <a href="/products/miracle-ris" aria-current="page">Miracle RIS</a>
              </li>
              <li>
                <a href="/AugastamClinic/">Augastam Clinic</a>
              </li>
              <li>
                <a href="/Augastam/">Augastam EMR</a>
              </li>
              <li>
                <a href="/products/patient-app">Mobility solutions</a>
              </li>
            </ul>{" "}</div>{" "}<a href="/OurClients/">Clients</a>{" "}<a href="/OurCareer/">Career</a>{" "}<a href="/contact/">Contact us</a>{" "}</nav>{" "}<a className="talk" href="/contact/">{"Talk to Expert "}<img src="/images/Call_icon.svg" alt="" width="18" height="18" /></a>{" "}<button className="burger" type="button" aria-label="Open menu" data-on-click={"document.getElementById('hdr').classList.toggle('open')"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>{" "}</div>
    </header>
  );
}
