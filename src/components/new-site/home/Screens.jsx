export default function Screens() {
  return (
    <section className="axi" id="screens" aria-labelledby="ax-h">
      <div className="wrap">{" "}<div className="axi-head rv">{" "}<h2 id="ax-h">{"With Augnity AI, the consult "}<span className="grad-a">writes its own notes</span></h2>{" "}<p>Augastam AI, part of our Augnity AI suite, listens to the doctor and the patient in Hindi, English or both, and turns the talk into a note the doctor signs.</p>{" "}</div>{" "}<div className="axi-body">{" "}<ol className="chs rv" aria-label="How Augastam AI works">
            <li>
              <button type="button" className="ch" data-i="0" aria-pressed="true">
                <span className="ch-n">01</span>
                <span className="ch-t">
                  <b>Listen</b>
                  <small>The doctor taps the mic and simply talks with the patient.</small>
                </span>
                <span className="ch-bar" aria-hidden="true">
                  <i />
                </span>
              </button>
            </li>
            <li>
              <button type="button" className="ch" data-i="1" aria-pressed="false">
                <span className="ch-n">02</span>
                <span className="ch-t">
                  <b>Any language</b>
                  <small>Hindi, English or both in one sentence, transcribed as spoken.</small>
                </span>
                <span className="ch-bar" aria-hidden="true">
                  <i />
                </span>
              </button>
            </li>
            <li>
              <button type="button" className="ch" data-i="2" aria-pressed="false">
                <span className="ch-n">03</span>
                <span className="ch-t">
                  <b>Structure</b>
                  <small>Stop, and the conversation becomes a note: complaints, history, tests, medication.</small>
                </span>
                <span className="ch-bar" aria-hidden="true">
                  <i />
                </span>
              </button>
            </li>
            <li>
              <button type="button" className="ch" data-i="3" aria-pressed="false">
                <span className="ch-n">04</span>
                <span className="ch-t">
                  <b>Review and send</b>
                  <small>The doctor edits anything, then sends it all to the EMR in one click.</small>
                </span>
                <span className="ch-bar" aria-hidden="true">
                  <i />
                </span>
              </button>
            </li>
          </ol>{" "}<div className="hv-stage axi-stage rv">
            <div className="hv-tilt" id="hv-tilt">{" "}<div className="player">{" "}<div className="pl-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>Augastam EMR · Augastam AI</span>
                </div>{" "}<div className="pl-screen">{" "}<video id="axv" muted data-muted="" playsInline preload="metadata" poster="/assets/c6b0b06187.jpg" aria-label="Screen recording of Augastam AI turning a doctor-patient conversation into a clinical note">
                    <source src="/assets/07db34b029.mp4" type="video/mp4" />
                  </video>{" "}<button type="button" className="pl-play" id="axv-play" aria-label="Play the walkthrough" hidden>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M7 5v14l12-7z" />
                    </svg>
                  </button>{" "}</div>{" "}</div>{" "}<span className="co co0" data-i="0"><i />Recording · live transcript</span><span className="co co1" data-i="1"><i />Hindi + English understood</span><span className="co co2" data-i="2"><i />Note drafted from the talk</span><span className="co co3" data-i="3"><i />Copy all to EMR</span>{" "}</div>
          </div>{" "}</div>{" "}</div>
    </section>
  );
}
