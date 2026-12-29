export default function Section() {
  return (
    <section className="sec" aria-labelledby="rs-h" style={{"paddingTop": "clamp(40px,5vw,72px)"}}>
      <div className="wrap">{" "}<div className="sec-head rv">
          <h2 id="rs-h">{"Learn, get help, "}<span className="grad-a">add more</span></h2>
          <p>Guides, support and add-ons for every Akhil product.</p>
        </div>{" "}<div className="res">{" "}<a className="ph-card rc rv" href="/blog/">
            <figure>
              <img src={"https://images.pexels.com/photos/8413090/pexels-photo-8413090.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" />
            </figure>
            <div className="rc-b">
              <span className="k">Blog</span>
              <h3>Running a better hospital</h3>
              <p>Guides on hospital, lab and radiology operations.</p>
              <span className="more">Read the blog<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></span>
            </div>
          </a>{" "}<a className="ph-card rc rv" style={{"--d": ".1s"}} href="/contact/">
            <figure>
              <img src={"https://images.pexels.com/photos/5453920/pexels-photo-5453920.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" style={{"objectPosition": "50% 30%"}} />
            </figure>
            <div className="rc-b">
              <span className="k">Help Center</span>
              <h3>Support when you need it</h3>
              <p>Answers, how-to guides and help from our team.</p>
              <span className="more">Get help<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></span>
            </div>
          </a>{" "}<a className="ph-card rc rv" style={{"--d": ".2s"}} href="/">
            <figure>
              <img src={"https://images.pexels.com/photos/6129209/pexels-photo-6129209.jpeg?auto=compress&cs=tinysrgb&w=800"} alt="" loading="lazy" style={{"objectPosition": "50% 35%"}} />
            </figure>
            <div className="rc-b">
              <span className="k">Marketplace</span>
              <h3>Add-ons and integrations</h3>
              <p>Extend Miracle and Augastam for your hospital.</p>
              <span className="more">Browse the marketplace<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg></span>
            </div>
          </a>{" "}</div>{" "}</div>
    </section>
  );
}
