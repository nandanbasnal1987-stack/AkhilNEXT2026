export default function Stories() {
  return (
    <section className="sec" id="stories" aria-labelledby="st-h" style={{"paddingBottom": "clamp(40px,5vw,72px)"}}>{" "}<div className="wrap">{" "}<div className="sec-head rv">
          <h2 id="st-h">{"Hospitals that "}<span className="grad-a">grew with us</span></h2>
          <p>In their own words: directors, IT heads and clinicians who run on Akhil every day.</p>
        </div>{" "}<div className="rail-top rv" style={{"justifyContent": "flex-end"}}>
          <div className="rail-nav">
            <button type="button" id="st-prev" aria-label="Previous stories">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" id="st-next" aria-label="Next stories">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>{" "}</div>{" "}<div className="drail" id="srail" tabIndex="0" aria-label="Customer stories, drag or scroll sideways">
        <ul>
          <li>
            <article className="ph-card sc wide">
              <figure>
                <img src="/images/Testimonials/client-2.jpg" alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 25%"}} />
              </figure>
              <div className="sc-b">
                <blockquote>“Our 15-year partnership with Akhil Systems has exceeded expectations, with their HMIS helping elevate our hospitals to the next level.”</blockquote>
                <div className="who">
                  <span className="av">D</span>
                  <span><b>Director</b>Yashoda Hospital</span>
                </div>
              </div>
            </article>
          </li>
          <li>
            <article className="ph-card sc">
              <figure>
                <img src="/images/Testimonials/client-1.jpg" alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 30%"}} />
              </figure>
              <div className="sc-b">
                <blockquote>“Managing a hospital network with facilities spread across cities was always a challenge. That changed when we onboarded Miracle from Akhil Systems.”</blockquote>
                <div className="who">
                  <span className="av">BS</span>
                  <span><b>Mr. Bibhas Sen Choudhuri</b>DGM IT</span>
                </div>
              </div>
            </article>
          </li>
          <li>
            <article className="ph-card sc">
              <figure>
                <img src="/images/Testimonials/client-3.jpg" alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 30%"}} />
              </figure>
              <div className="sc-b">
                <blockquote>“We have been utilizing Akhil Systems HIS for nearly two decades. It stands out as a leading software in the industry.”</blockquote>
                <div className="who">
                  <span className="av">HO</span>
                  <span><b>Head of IT</b>Sehgal Neo Hospital, New Delhi</span>
                </div>
              </div>
            </article>
          </li>
          <li>
            <article className="ph-card sc">
              <figure>
                <img src="/images/Testimonials/client-5.png" alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 30%"}} />
              </figure>
              <div className="sc-b">
                <blockquote>“Augastam EMR has been a smooth, AI-enabled solution tailored for ophthalmology, meeting all our needs.”</blockquote>
                <div className="who">
                  <span className="av">P</span>
                  <span><b>Mrs. Pranti</b>Optometrist, Eye 7 Hospital</span>
                </div>
              </div>
            </article>
          </li>
          <li>
            <article className="ph-card sc">
              <figure>
                <img src="/images/Testimonials/client-4.jpg" alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 30%"}} />
              </figure>
              <div className="sc-b">
                <blockquote>“We sincerely appreciate the hard work, dedicated efforts and commitment in successfully implementing and running the online HMIS Miracle software in our hospital.”</blockquote>
                <div className="who">
                  <span className="av">M</span>
                  <span><b>Management</b>Brahmanandam Hospital</span>
                </div>
              </div>
            </article>
          </li>
        </ul>
      </div>{" "}</section>
  );
}
