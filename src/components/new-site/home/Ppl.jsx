export default function Ppl() {
  return (
    <section className="sec ppl" aria-labelledby="pp-h">
      <div className="wrap">{" "}<div className="sec-head rv">
          <h2 id="pp-h">{"The people "}<span className="grad-a">behind Akhil</span></h2>
          <p>Product, implementation and support teams who go live with you, and are still picking up the phone years later.</p>
        </div>{" "}<div className="ppl-g">{" "}<figure className="pp pp-a rv">
            <img data-par="40" src="/images/officeemtwo.JPG" alt="The Akhil Systems team together in the office" loading="lazy" />
            <figcaption>
              <b>One team</b>
              <span>Product, implementation and support under one roof</span>
            </figcaption>
          </figure>{" "}<figure className="pp pp-b rv" style={{"--d": ".1s"}}>
            <img data-par="30" src="/images/officeem.png" alt="Akhil engineers working together at their desks" loading="lazy" />
            <figcaption>
              <b>Building Miracle and Augastam</b>
              <span>Engineers and product specialists at work</span>
            </figcaption>
          </figure>{" "}<figure className="pp pp-c rv" style={{"--d": ".18s"}}>
            <img data-par="30" src="/images/officeemfore.JPG" alt="Akhil Systems colleagues celebrating together" loading="lazy" />
            <figcaption>
              <b>Celebrating together</b>
              <span>Every go-live is a team effort</span>
            </figcaption>
          </figure>{" "}<div className="pp pp-d rv" style={{"--d": ".24s"}}>
            <b>Work with us</b>
            <p>We are hiring engineers, implementation specialists and support staff who care about healthcare.</p>
            <a className="btn btn--light" href="/OurCareer/">See open roles</a>
          </div>{" "}</div>{" "}</div>
    </section>
  );
}
