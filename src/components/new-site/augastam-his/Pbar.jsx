export default function Pbar() {
  return (
    <nav className="pbar" id="pbar" aria-label="Augastam HIS">
      <div className="wrap pb-in">{" "}<a className="pb-brand" href="#hero" aria-label="Augastam HIS, back to top">
          <img className="lg-c" src="/images/Augastam-logo2.svg" alt="Augastam" height="24" />
          <img className="lg-w" src="/assets/6c27126dd9.svg" alt="" height="24" />
          <span>HIS</span>
        </a>{" "}<ul className="pb-links" id="pb-links">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="#impact">Why Augastam</a>
          </li>
          <li>
            <a href="#how">How it works</a>
          </li>
          <li>
            <a href="#aug-ai">Augastam AI</a>
          </li>
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#faq">FAQ</a>
          </li>
          <span className="pb-ind" id="pb-ind" aria-hidden="true" />
        </ul>{" "}<div className="pb-act">
          <a className="pb-a" href="/contact/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>Track status</a>
          <a className="pb-a" href="https://demo.augastam.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
            </svg>Login</a>
          <a className="btn pb-cta" href="#demo">Book a demo</a>
        </div>{" "}</div>
    </nav>
  );
}
