export default function Demo() {
  return (
    <section className="mh-bk2" id="demo" aria-labelledby="dm2-h">{" "}<span className="mh-bk2-bg" aria-hidden="true">
        <img src={"https://images.pexels.com/photos/36078152/pexels-photo-36078152.jpeg?auto=compress&cs=tinysrgb&w=2200"} alt="" loading="lazy" />
      </span>{" "}<div className="wrap mh-bk2-in">{" "}<div className="mh-bk2-c rv"><h2 id="dm2-h">{"See Miracle HIS "}<span className="grad-c">in your hospital</span></h2>{" "}<p>A walkthrough on your own workflows, from OPD to the final bill.</p>{" "}<a className="mh-bk-t" href="tel:+919968464439"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>+91 99684 64439</a></div>{" "}<form className="mh-fm rv" style={{"--d": ".1s"}} data-demo-form="" noValidate>{" "}<div className="mh-fm-body"><h3>Book a demo</h3>{" "}<label>
              <span>Full name</span>
              <input name="name" required autoComplete="name" placeholder="Your name" />
            </label>{" "}<label>
              <span>Hospital</span>
              <input name="org" required autoComplete="organization" placeholder="Hospital or group name" />
            </label>{" "}<div className="mh-fm-2"><label>
                <span>Work email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="name@hospital.com" />
              </label>{" "}<label>
                <span>Phone</span>
                <input name="phone" type="tel" required autoComplete="tel" placeholder="+91" />
              </label></div>{" "}<label>
              <span>Beds</span>
              <select name="beds">
                <option>Under 100</option>
                <option selected>100 to 300</option>
                <option>300 to 600</option>
                <option>600+</option>
              </select>
            </label>{" "}<button className="btn" type="submit">Book a demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg></button></div>{" "}<div className="mh-fm-ok" hidden>
            <span className="mh-fm-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5L20 7" />
              </svg>
            </span>
            <h3>{"Thank you, "}<span data-nm="" /></h3>
            <p>Our team will call you within one working day to fix a time.</p>
          </div>{" "}</form>{" "}</div>{" "}</section>
  );
}
