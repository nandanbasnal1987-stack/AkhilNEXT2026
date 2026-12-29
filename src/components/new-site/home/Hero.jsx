export default function Hero() {
  return (
    <section className="hv hv-c" id="hero" aria-labelledby="hero-h">{" "}<div className="hv-bg">{" "}<img src={"https://images.pexels.com/videos/6010957/pexels-photo-6010957.jpeg?auto=compress&cs=tinysrgb&w=1920"} alt="" aria-hidden="true" />{" "}<video id="hv-video" muted data-muted="" loop playsInline preload="metadata" poster={"https://images.pexels.com/videos/6010957/pexels-photo-6010957.jpeg?auto=compress&cs=tinysrgb&w=1920"} aria-label="A doctor reviewing patient records on a tablet at the bedside">
          <source src="https://videos.pexels.com/video-files/6010957/6010957-hd_1920_1080_25fps.mp4" type="video/mp4" media="(min-width: 900px)" />
          <source src="https://videos.pexels.com/video-files/6010957/6010957-hd_1280_720_25fps.mp4" type="video/mp4" />
        </video>{" "}</div>{" "}<button className="film-ctrl" type="button" id="hv-ctrl" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
        <span>Pause video</span>
      </button>{" "}<div className="wrap hv-copy">{" "}<a className="eb rv" href="#launches">
          <span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
            </svg>Miracle RIS and Miracle LIS are now live</span>
        </a>{" "}<h1 id="hero-h" className="rv" style={{"--d": ".08s"}}>
          <span className="vh">Intelligent software for every hospital, clinic, diagnostic centre, radiology centre, day care centre and specialty centre</span>
          <span aria-hidden="true">Intelligent software for every<br /><span className="tw" id="tw" data-words="hospital|clinic|diagnostic centre|radiology centre|day care centre|specialty centre">hospital</span><span className="caret" /></span>
        </h1>{" "}<p className="sub rv" style={{"--d": ".16s"}}>Miracle and Augastam run hospitals, clinics and diagnostic centres on one patient record, with AI that drafts, checks and flags.</p>{" "}<div className="cta rv" style={{"--d": ".24s"}}>{" "}<a className="btn" href="/contact/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2.5" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>Book a demo</a>{" "}<a className="lnk-l" href="#products">Find your product<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg></a>{" "}</div>{" "}<div className="rv" style={{"--d": ".32s"}}>{" "}<form className="ask ask-hero" role="search" aria-label="Ask Akhil AI">
            <span className="ask-ic">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
                <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z" opacity=".7" />
              </svg>
            </span>
            <label className="vh" htmlFor="ask-in-h">Ask Akhil AI</label>
            <input id="ask-in-h" type="text" autoComplete="off" placeholder="Ask Akhil AI, e.g. Which system fits a 100-bed hospital?" />
            <button type="submit" aria-label="Ask">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>
            </button>
          </form>{" "}<div className="ask-sug">
            <button type="button" data-q="Which product fits a multi-speciality hospital?">Which product fits my hospital?</button>
            <button type="button" data-q="Does Miracle RIS support PCPNDT Form F?">Does Miracle RIS handle PCPNDT?</button>
            <button type="button" data-q="Can I run it on the cloud?">Can it run on the cloud?</button>
          </div>{" "}</div>{" "}</div>{" "}<div className="hv-logos">{" "}<div className="marquee">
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
        </div>{" "}</div>{" "}</section>
  );
}
