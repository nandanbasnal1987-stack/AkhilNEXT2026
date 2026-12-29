export default function Features() {
  return (
    <section className="sec" id="features" aria-labelledby="ft-h">
      <div className="wrap">{" "}<div className="sec-head">{" "}<h2 id="ft-h">Built around how radiology really runs</h2>{" "}<p>X-ray, CT, MRI, ultrasound, mammography and more, from booking to billing, in one system.</p>{" "}</div>{" "}<div className="bento">{" "}<article className="tile t-a">{" "}<div>
              <h3>Modality scheduling</h3>
              <p>Book across rooms and machines, with slot lengths per study and preparation sent to the patient.</p>
            </div>{" "}<div className="mini sch" aria-hidden="true">{" "}<div className="sch-row">
                <b>CT 1</b>
                <div>
                  <i className="c" style={{"left": "2%", "width": "20%", "--i": "0"}}>08:15 CT abdomen</i>
                  <i className="b" style={{"left": "40%", "width": "18%", "--i": "1"}}>10:30 CT brain</i>
                  <i className="a" style={{"left": "64%", "width": "26%", "--i": "2"}}>11:30 CT angiography</i>
                </div>
              </div>{" "}<div className="sch-row">
                <b>MRI 1</b>
                <div>
                  <i className="c" style={{"left": "6%", "width": "28%", "--i": "1"}}>08:30 MRI knee</i>
                  <i className="b" style={{"left": "38%", "width": "28%", "--i": "2"}}>10:00 MRI spine</i>
                  <i className="a" style={{"left": "72%", "width": "26%", "--i": "3"}}>12:00 MRI brain</i>
                </div>
              </div>{" "}<div className="sch-row">
                <b>USG 2</b>
                <div>
                  <i className="c" style={{"left": "0%", "width": "16%", "--i": "2"}}>08:00 USG</i>
                  <i className="d" style={{"left": "22%", "width": "22%", "--i": "3"}}>09:15 Obstetric</i>
                  <i className="a" style={{"left": "50%", "width": "18%", "--i": "4"}}>11:00 Thyroid</i>
                </div>
              </div>{" "}</div>{" "}</article>{" "}<article className="tile t-b">{" "}<div>
              <h3>DICOM modality worklist</h3>
              <p>Patient and study details go straight to the scanner.</p>
            </div>{" "}<div className="mini send" aria-hidden="true">{" "}<div className="send-line">
                <span className="dev">Miracle RIS<small>CT brain, ACC-20419</small></span>
                <span className="arrow" />
                <span className="dev">CT 1<small>Scanner</small></span>
              </div>{" "}<span className="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                  <path d="m5 12 5 5 9-10" />
                </svg>Patient details received</span>{" "}</div>{" "}</article>{" "}<article className="tile t-c">{" "}<div>
              <h3>Structured reporting</h3>
              <p>Templates for each modality and body part, with standard impressions.</p>
            </div>{" "}<div className="mini rep" aria-hidden="true">
              <b>CT brain, plain</b>
              <span>{"Findings: "}<mark>No acute intracranial bleed.</mark></span>
              <span>{"Impression: "}<mark>Normal study.</mark></span>
            </div>{" "}</article>{" "}<article className="tile t-d">{" "}<div>
              <h3>PCPNDT compliance</h3>
              <p>Form F with every obstetric ultrasound, registers ready for inspection.</p>
            </div>{" "}<ul className="mini chk" aria-hidden="true">
              <li>Form F captured</li>
              <li>Declaration signed</li>
              <li className="todo">Monthly report due</li>
            </ul>{" "}</article>{" "}<article className="tile t-e">{" "}<div>
              <h3>Teleradiology</h3>
              <p>Radiologists report securely from another site.</p>
            </div>{" "}<div className="mini tele" aria-hidden="true">
              <span className="site">Centre<small>Scan done</small></span>
              <span className="dots">
                <i style={{"--i": "0"}} />
                <i style={{"--i": "1"}} />
                <i style={{"--i": "2"}} />
              </span>
              <span className="site">Reporting hub<small>Report signed</small></span>
            </div>{" "}</article>{" "}<article className="tile t-f">{" "}<div>
              <h3>Report and image sharing</h3>
              <p>Signed reports go out by SMS, WhatsApp and email, and wait in the Patient and Doctor Apps instead of on film.</p>
            </div>{" "}<div className="mini share" aria-hidden="true">
              <span>SMS</span>
              <span>WhatsApp</span>
              <span>Email</span>
              <span>Patient App</span>
              <span>Doctor App</span>
            </div>{" "}</article>{" "}<article className="tile t-g">{" "}<div>
              <h3>Department analytics</h3>
              <p>Scan volumes, machine use, radiologist turnaround and revenue by modality, also in the CXO App.</p>
            </div>{" "}<div className="mini" aria-hidden="true">{" "}<div className="bars">
                <div>
                  <i style={{"--h": "58%", "--i": "0"}} />
                  <span>X-ray</span>
                </div>
                <div>
                  <i style={{"--h": "92%", "--i": "1"}} />
                  <span>CT</span>
                </div>
                <div>
                  <i style={{"--h": "66%", "--i": "2"}} />
                  <span>MRI</span>
                </div>
                <div>
                  <i style={{"--h": "80%", "--i": "3"}} />
                  <span>USG</span>
                </div>
                <div>
                  <i style={{"--h": "34%", "--i": "4"}} />
                  <span>Mammo</span>
                </div>
                <div>
                  <i style={{"--h": "22%", "--i": "5"}} />
                  <span>Fluoro</span>
                </div>
              </div>{" "}<p className="mini-cap">Scans by modality, sample data</p>{" "}</div>{" "}</article>{" "}</div>{" "}</div>
    </section>
  );
}
