export default function Manage() {
  return (
    <section className="pa-man" id="manage" aria-labelledby="mg-h">
      <div className="ms-stick">
        <ol className="ms-row" id="ms-row">
          <li className="xms psl-0 ms-intro">
            <div className="ms-t">
              <h2 id="mg-h">{"After you book, "}<span className="grad-a">it's all here</span></h2>
              <p>Track visits, make changes, see a doctor by video and keep your family's records in one place.</p>
            </div>
            <div className="ms-v">
              <figure className="ms-ph">
                <img src={"https://images.pexels.com/photos/4307708/pexels-photo-4307708.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="A woman smiling at her phone while her husband relaxes beside her" loading="lazy" style={{"objectPosition": "70% 40%"}} />
              </figure>
            </div>
          </li>
          <li className="xms psl-1">
            <div className="ms-t">
              <span className="ms-n">01</span>
              <h3>See all your visits</h3>
              <p>Upcoming and past visits, with status, payment and documents for each.</p>
            </div>
            <div className="ms-v">
              <div className="ms-dev">
                <div className="pph pph-ms">
                  <div className="pph-s">
                    <div className="sq" data-seq="" data-step="2.6">
                      <img className="sq-f on" src="/assets/265d5b5f20.webp" alt="" loading="lazy" data-tap="78,32" />
                      <img className="sq-f" src="/assets/b793fe9973.webp" alt="" loading="lazy" data-tap="" />
                      <span className="sq-tap" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="pph-b" />
                </div>
              </div>
            </div>
          </li>
          <li className="xms psl-2">
            <div className="ms-t">
              <span className="ms-n">02</span>
              <h3>Change or cancel a visit</h3>
              <p>Pick a new date and time, or cancel in a tap. No phone calls needed.</p>
            </div>
            <div className="ms-v">
              <div className="ms-ui">
                <div className="xrs">
                  <div className="rs-h">
                    <b>January 2027</b>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M3 10h18M8 3v4M16 3v4" />
                      </svg>
                    </span>
                  </div>
                  <div className="rs-g">
                    <i className>28</i>
                    <i className>29</i>
                    <i className="was">30</i>
                    <i className>31</i>
                    <i className>1</i>
                    <i className>2</i>
                    <i className>3</i>
                    <i className="new">4</i>
                    <i className>5</i>
                    <i className>6</i>
                    <i className>7</i>
                    <i className>8</i>
                    <i className>9</i>
                    <i className>10</i>
                  </div>
                  <div className="rs-s">
                    <i>2:00 PM</i>
                    <i className="xpk">2:10 PM</i>
                    <i>2:20 PM</i>
                  </div>
                  <span className="rs-b">Reschedule</span>
                </div>
                <div className="rs-t">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <b>Rescheduled to 4 Jan, 2:10 PM</b>
                </div>
              </div>
            </div>
          </li>
          <li className="xms psl-3">
            <div className="ms-t">
              <span className="ms-n">03</span>
              <h3>Get instant updates</h3>
              <p>You get a notification every time a visit is booked or changed.</p>
            </div>
            <div className="ms-v">
              <div className="ms-ui">
                <div className="ntfs">
                  <div className="ntf ntf-c" style={{"--k": "0"}}>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
                        <path d="M10 20a2 2 0 0 0 4 0" />
                      </svg>
                    </span>
                    <span>
                      <b>Appointment confirmed</b>
                      <small>Your appointment with Dr. Abhishek Rana is on 30 Dec at 2:10 PM.</small>
                    </span>
                    <em>now</em>
                  </div>
                  <div className="ntf ntf-r" style={{"--k": "1"}}>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
                        <path d="M10 20a2 2 0 0 0 4 0" />
                      </svg>
                    </span>
                    <span>
                      <b>Appointment rescheduled</b>
                      <small>Moved to 4 Jan at 2:10 PM.</small>
                    </span>
                    <em>now</em>
                  </div>
                  <div className="ntf ntf-x" style={{"--k": "2"}}>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
                        <path d="M10 20a2 2 0 0 0 4 0" />
                      </svg>
                    </span>
                    <span>
                      <b>Appointment cancelled</b>
                      <small>Your 12 Jan video consult was cancelled.</small>
                    </span>
                    <em>now</em>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="xms psl-4">
            <div className="ms-t">
              <span className="ms-n">04</span>
              <h3>See a doctor by video</h3>
              <p>Pick a doctor or specialty and consult from home.</p>
            </div>
            <div className="ms-v">
              <figure className="ms-ph">
                <img src={"https://images.pexels.com/photos/11758020/pexels-photo-11758020.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="An Indian doctor on a video consultation, seen on a laptop" loading="lazy" style={{"objectPosition": "45% 40%"}} />
              </figure>
              <div className="ms-vc">
                <span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2.5" y="6" width="13" height="12" rx="2" />
                    <path d="m15.5 10 6-3.5v11l-6-3.5" />
                  </svg>
                </span>
                <span>
                  <b>Video consultation</b>
                  <small>Dr. Sachin Jaiswal · Orthopaedics</small>
                </span>
                <em>Join</em>
              </div>
            </div>
          </li>
          <li className="xms psl-5">
            <div className="ms-t">
              <span className="ms-n">05</span>
              <h3>Care for your whole family</h3>
              <p>Add family members, switch hospitals and find any record quickly.</p>
            </div>
            <div className="ms-v">
              <figure className="ms-ph">
                <img src={"https://images.pexels.com/photos/8819077/pexels-photo-8819077.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="A father checking the family's health records on his phone with his wife and daughter" loading="lazy" style={{"objectPosition": "55% 40%"}} />
              </figure>
              <div className="ms-fph">
                <div className="pph pph-fph">
                  <div className="pph-s">
                    <div className="sq" data-seq="" data-step="2.6">
                      <img className="sq-f on" src="/assets/df141d11d7.webp" alt="" loading="lazy" data-tap="40,26" />
                      <img className="sq-f" src="/assets/be1548b2c2.webp" alt="" loading="lazy" data-tap="" />
                      <span className="sq-tap" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="pph-b" />
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
