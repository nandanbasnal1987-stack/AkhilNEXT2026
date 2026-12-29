export default function Book() {
  return (
    <section className="sec pa-book" id="book" aria-labelledby="bk-h">
      <div className="wrap">{" "}<div className="dr-c dr-c-center rv">
          <h2 id="bk-h">{"Book a doctor "}<span className="grad-a">in a few taps</span></h2>
          <p className="dr-lead">Choose a doctor, pick a time and pay. Your visit is confirmed right away.</p>
        </div>{" "}<div className="pa-bf rv">{" "}<ol className="bf-l bf-a">
            <li className="bf on" data-t="2.00">
              <span className="bf-n">1</span>
              <span>
                <b>Find your doctor</b>
                <small>By specialty, or the full list with experience</small>
              </span>
            </li>
            <li className="bf" data-t="8.00">
              <span className="bf-n">2</span>
              <span>
                <b>In hospital or by video</b>
                <small>See the fee, then choose how to meet</small>
              </span>
            </li>
            <li className="bf" data-t="12.00">
              <span className="bf-n">3</span>
              <span>
                <b>Attach reports</b>
                <small>Old prescriptions and lab reports, before the visit</small>
              </span>
            </li>
          </ol>{" "}<div className="pa-bf-v">
            <div className="pph pph-bf" role="img" aria-label="Booking an appointment in the Patient App, from choosing a doctor to the confirmation">
              <div className="pph-s">
                <div className="bfs on" data-bf="0">
                  <div className="sq" data-seq="" data-step="1.5">
                    <img className="sq-f on" src="/assets/a97aa79cdf.webp" alt="" loading="lazy" data-tap="" />
                    <img className="sq-f" src="/assets/79fc84d0ce.webp" alt="" loading="lazy" data-tap="50,48" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
                <div className="bfs" data-bf="1">
                  <div className="sq" data-seq="" data-step="3">
                    <img className="sq-f on" src="/assets/f5260688d3.webp" alt="" loading="lazy" data-tap="25,37" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
                <div className="bfs" data-bf="2">
                  <div className="sq" data-seq="" data-step="1.5">
                    <img className="sq-f on" src="/assets/381a0f81d5.webp" alt="" loading="lazy" data-tap="50,46" />
                    <img className="sq-f" src="/assets/6eb025eb11.webp" alt="" loading="lazy" data-tap="" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
                <div className="bfs" data-bf="3">
                  <div className="sq" data-seq="" data-step="1.5">
                    <img className="sq-f on" src="/assets/84a62980ee.webp" alt="" loading="lazy" data-tap="" />
                    <img className="sq-f" src="/assets/c3ffbeacf4.webp" alt="" loading="lazy" data-tap="50,94" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
                <div className="bfs" data-bf="4">
                  <div className="sq" data-seq="" data-step="1.5">
                    <img className="sq-f on" src="/assets/332d772500.webp" alt="" loading="lazy" data-tap="" />
                    <img className="sq-f" src="/assets/0c0cb3a824.webp" alt="" loading="lazy" data-tap="76,95" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
                <div className="bfs" data-bf="5">
                  <div className="sq" data-seq="" data-step="1.4">
                    <img className="sq-f on" src="/assets/e1036a248b.webp" alt="" loading="lazy" data-tap="" />
                    <img className="sq-f" src="/assets/5a4c5f9905.webp" alt="" loading="lazy" data-tap="" />
                    <span className="sq-tap" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <span className="pph-b" />
            </div>
            <span className="bf-bar">
              <i />
            </span>
          </div>{" "}<ol className="bf-l bf-b" start="4">
            <li className="bf" data-t="18.00">
              <span className="bf-n">4</span>
              <span>
                <b>Pick a day and time</b>
                <small>Live slots for each day</small>
              </span>
            </li>
            <li className="bf" data-t="22.00">
              <span className="bf-n">5</span>
              <span>
                <b>Check the bill</b>
                <small>Charges and discounts up front, pay now or at the hospital</small>
              </span>
            </li>
            <li className="bf" data-t="26.00">
              <span className="bf-n">6</span>
              <span>
                <b>Appointment scheduled</b>
                <small>Details appear as soon as it is confirmed</small>
              </span>
            </li>
          </ol>{" "}</div>{" "}</div>
    </section>
  );
}
