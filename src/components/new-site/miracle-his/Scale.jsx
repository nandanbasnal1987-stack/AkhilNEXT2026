export default function Scale() {
  return (
    <section className="sec mh-sec" id="scale" aria-labelledby="sc-h">
      <div className="wrap">{" "}<div className="mh-scale rv"><span className="mh-abs" aria-hidden="true">
            <img src={"https://images.pexels.com/photos/30920080/pexels-photo-30920080.jpeg?auto=compress&cs=tinysrgb&w=1800"} alt="" loading="lazy" />
          </span><span className="cp-grid" aria-hidden="true" />{" "}<h2 id="sc-h">{"Every month, "}<span className="grad-a">on Miracle HIS</span></h2>{" "}<ul className="mh-st">
            <li className="rv" style={{"--d": "0.00s"}}>
              <b>
                <span data-to="80000" data-fmt="in">0</span>
                <i>+</i>
              </b>
              <span>beds</span>
            </li>
            <li className="rv" style={{"--d": "0.06s"}}>
              <b>
                <span data-to="65">0</span>
                <i>{" lakh+"}</i>
              </b>
              <span>prescriptions</span>
            </li>
            <li className="rv" style={{"--d": "0.12s"}}>
              <b>
                <span data-to="70">0</span>
                <i>{" lakh+"}</i>
              </b>
              <span>lab orders</span>
            </li>
            <li className="rv" style={{"--d": "0.18s"}}>
              <b>
                <span data-to="45">0</span>
                <i>{" lakh+"}</i>
              </b>
              <span>OPD visits</span>
            </li>
            <li className="rv" style={{"--d": "0.24s"}}>
              <b>
                <span data-to="18">0</span>
                <i>{" lakh+"}</i>
              </b>
              <span>admissions and discharges</span>
            </li>
          </ul></div>{" "}</div>
    </section>
  );
}
