export default function Dash() {
  return (
    <section className="sec mh-sec" id="dash" aria-labelledby="ds2-h">
      <div className="wrap dr-split flip">{" "}<div className="dr-c rv"><h2 id="ds2-h">{"See revenue leak "}<span className="grad-a">before month-end</span></h2>{" "}<p className="dr-lead">Live dashboards for the patient journey, revenue and bed occupancy. Build your own views in minutes.</p>{" "}<ul className="mh-mini">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5L20 7" />
              </svg>Revenue by department, doctor and payer</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5L20 7" />
              </svg>Bed occupancy by ward, live</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m5 12 5 5L20 7" />
              </svg>Unbilled services flagged as they happen</li>
          </ul></div>{" "}<div className="db2 rv" data-db="" aria-label="Interactive sample dashboard: revenue trend, live ward beds and unbilled services">{" "}<div className="db-c db-rev"><div className="db-top"><span className="db-h2">{"Revenue trend "}<em data-delta="">+18% this quarter</em></span>{" "}<div className="db-seg" role="tablist" aria-label="Group revenue by">
                <button type="button" className="on" data-s="0">Department</button>
                <button type="button" data-s="1">Doctor</button>
                <button type="button" data-s="2">Payer</button>
              </div></div>{" "}<div className="db-plot" data-plot=""><svg viewBox="0 0 100 70" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dbg2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#2E6FD0" stopOpacity=".26" />
                    <stop offset="1" stopColor="#2E6FD0" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="db2-a" data-area="" />
                <path className="db2-ln" data-line="" />
              </svg>{" "}<span className="db-guide" data-guide="" /><span className="db-dot" data-dot="" /><span className="db-tip" data-tip="">
                <b />
                <small />
              </span></div>{" "}<div className="db-x">
              <span>W1</span>
              <span>W4</span>
              <span>W8</span>
              <span>W12</span>
            </div></div>{" "}<div className="db-c db-bed2">
            <span className="db-h2">{"Ward 4B "}<em className="live"><i />Live</em></span>
            <b className="db-big" data-occ="">31<small>{" of 36"}</small></b>
            <div className="db-g2" data-beds="">
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="f" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="r" />
              <i className="o" />
              <i className="o" />
              <i className="f" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="r" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="f" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="f" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="o" />
              <i className="r" />
            </div>
            <p className="db-lg"><i className="o" />Occupied<i className="f" />Free<i className="r" />Cleaning</p>
          </div>{" "}<div className="db-c db-ub2"><span className="db-h2">Unbilled today</span><b className="db-big red" data-ub="">₹30,200</b>{" "}<ul className="db-ul" data-ul="">
              <li data-v="18200">
                <span>Consumables<small>Ward 4B</small></span>
                <button type="button">Bill</button>
              </li>
              <li data-v="9600">
                <span>Procedure<small>OT 2</small></span>
                <button type="button">Bill</button>
              </li>
              <li data-v="2400">
                <span>X-ray<small>ER</small></span>
                <button type="button">Bill</button>
              </li>
            </ul></div>{" "}</div>{" "}</div>
    </section>
  );
}
