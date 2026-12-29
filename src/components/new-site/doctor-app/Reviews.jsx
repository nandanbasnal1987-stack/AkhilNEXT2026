export default function Reviews() {
  return (
    <section className="sec dr-sec" id="reviews" aria-labelledby="rv-h">
      <div className="wrap">{" "}<div className="dr-c dr-c-center rv">
          <h2 id="rv-h">{"What "}<span className="grad-a">doctors say</span></h2>
          <p className="dr-lead">Doctors who run their OPD from the app.</p>
        </div>{" "}<ul className="tqs">
          <li className="tq rv" style={{"--d": "0.00s"}}><figure className="tq-ph">
              <img src={"https://images.pexels.com/photos/5738735/pexels-photo-5738735.jpeg?auto=compress&cs=tinysrgb&w=600"} alt="Portrait of a doctor" loading="lazy" style={{"objectPosition": "50% 20%"}} />
              <span className="tq-tag">Sample quote</span>
            </figure>{" "}<div className="tq-b">
              <span className="tq-s" aria-label="5 out of 5">★★★★★</span>
              <blockquote>“The morning dashboard tells me how many are booked and who has checked in, before I leave home.”</blockquote>
              <p className="tq-w">
                <b>Doctor's name</b>
                <small>General physician, hospital name</small>
              </p>
            </div></li>
          <li className="tq rv" style={{"--d": "0.06s"}}><figure className="tq-ph">
              <img src={"https://images.pexels.com/photos/27298085/pexels-photo-27298085.jpeg?auto=compress&cs=tinysrgb&w=600"} alt="Portrait of a doctor" loading="lazy" style={{"objectPosition": "50% 15%"}} />
              <span className="tq-tag">Sample quote</span>
            </figure>{" "}<div className="tq-b">
              <span className="tq-s" aria-label="5 out of 5">★★★★★</span>
              <blockquote>“Reports the patient uploads are on the appointment card, so I am not asking for papers at the desk.”</blockquote>
              <p className="tq-w">
                <b>Doctor's name</b>
                <small>Internal medicine, hospital name</small>
              </p>
            </div></li>
          <li className="tq rv" style={{"--d": "0.12s"}}><figure className="tq-ph">
              <img src={"https://images.pexels.com/photos/32160036/pexels-photo-32160036.jpeg?auto=compress&cs=tinysrgb&w=600"} alt="Portrait of a doctor" loading="lazy" style={{"objectPosition": "50% 18%"}} />
              <span className="tq-tag">Sample quote</span>
            </figure>{" "}<div className="tq-b">
              <span className="tq-s" aria-label="5 out of 5">★★★★★</span>
              <blockquote>“I join video follow-ups from the same screen, with the last prescription right there.”</blockquote>
              <p className="tq-w">
                <b>Doctor's name</b>
                <small>Paediatrics, hospital name</small>
              </p>
            </div></li>
        </ul>{" "}</div>
    </section>
  );
}
