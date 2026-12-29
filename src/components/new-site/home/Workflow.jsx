export default function Workflow() {
  return (
    <section className="dj" id="workflow" aria-labelledby="dj-h">
      <div className="dj-stick">
        <div className="dj-view">{" "}<ol className="dj-row" id="dj-row">
            <li className="dj-intro"><div className="dj-it"><h2 id="dj-h">{"One patient, "}<span>every department</span></h2>{" "}<p>Follow a patient from the front desk to discharge. Each step runs in a different Akhil product, on the same record.</p>{" "}<a className="btn btn--light" href="#products">Explore our products</a></div>{" "}<figure className="dj-if">
                <img src={"https://images.pexels.com/photos/18870282/pexels-photo-18870282.jpeg?auto=compress&cs=tinysrgb&w=1600"} alt="A doctor checking an elderly patient with a stethoscope" loading="lazy" draggable="false" style={{"objectPosition": "45% 30%"}} />
              </figure></li>
            <li className="dj-p" style={{"--i": "0"}}><div className="dj-t"><span className="dj-n">Step 1 · Front desk</span><h3>Register once</h3><p>The patient gets one ID at the counter. Every visit, test and bill after this lands on the same record.</p>{" "}<div className="dj-pr">
                  <b>Miracle HIS</b>
                  <span><i />Token T-21 issued</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/4269274/pexels-photo-4269274.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "70% 40%"}} />
              </figure></li>
            <li className="dj-p lo" style={{"--i": "1"}}><div className="dj-t"><span className="dj-n">Step 2 · OPD</span><h3>Consult</h3><p>The doctor sees the history, writes notes, orders tests and sends the prescription without paper.</p>{" "}<div className="dj-pr">
                  <b>Augastam EMR</b>
                  <span><i />Rx sent to pharmacy</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/14558557/pexels-photo-14558557.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "60% 40%"}} />
              </figure></li>
            <li className="dj-p" style={{"--i": "2"}}><div className="dj-t"><span className="dj-n">Step 3 · Laboratory</span><h3>Lab</h3><p>Samples are barcoded, results come straight off the analysers and are validated before release.</p>{" "}<div className="dj-pr">
                  <b>Miracle LIS</b>
                  <span><i />CBC validated</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/9574384/pexels-photo-9574384.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 30%"}} />
              </figure></li>
            <li className="dj-p lo" style={{"--i": "3"}}><div className="dj-t"><span className="dj-n">Step 4 · Radiology</span><h3>Imaging</h3><p>The scan is scheduled, done and reported, with the images and report on the same record.</p>{" "}<div className="dj-pr">
                  <b>Miracle RIS</b>
                  <span><i />MRI report signed</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/15277947/pexels-photo-15277947.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "40% 50%"}} />
              </figure></li>
            <li className="dj-p" style={{"--i": "4"}}><div className="dj-t"><span className="dj-n">Step 5 · Ward</span><h3>Admit and treat</h3><p>Beds, nursing notes, vitals and doctor rounds, all charted at the bedside.</p>{" "}<div className="dj-pr">
                  <b>Miracle HIS</b>
                  <span><i />Vitals charted</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/6129681/pexels-photo-6129681.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 40%"}} />
              </figure></li>
            <li className="dj-p lo" style={{"--i": "5"}}><div className="dj-t"><span className="dj-n">Step 6 · Pharmacy and billing</span><h3>Discharge</h3><p>Medicines are dispensed and every charge is already on the bill, so discharge takes minutes.</p>{" "}<div className="dj-pr">
                  <b>Miracle HIS</b>
                  <span><i />Bill settled</span>
                </div></div>{" "}<figure className="dj-f">
                <img src={"https://images.pexels.com/photos/14797862/pexels-photo-14797862.jpeg?auto=compress&cs=tinysrgb&w=1400"} alt="" loading="lazy" draggable="false" style={{"objectPosition": "50% 40%"}} />
              </figure></li>
          </ol>{" "}</div>
      </div>
    </section>
  );
}
