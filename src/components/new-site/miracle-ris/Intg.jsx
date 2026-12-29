export default function Intg() {
  return (
    <section className="sec intg" aria-labelledby="int-h">
      <div className="wrap integ" id="integ">{" "}<div>{" "}<h2 id="int-h">Works with your scanners and your PACS</h2>{" "}<p className="intro">Miracle RIS speaks the standards your imaging equipment already uses, and shares one patient record with the rest of the hospital.</p>{" "}<div className="say" id="say">
            <span className="txt" aria-live="polite">
              <b id="say-t">Choose a connection</b>
              <span id="say-d">See what passes between it and Miracle RIS.</span>
            </span>
            <div className="say-dots" id="say-dots" role="group" aria-label="Connections" />
          </div>{" "}</div>{" "}<div className="hub" id="hub" role="group" aria-label="Systems Miracle RIS connects to">{" "}<svg viewBox="0 0 100 100" aria-hidden="true" />{" "}<div className="ring" aria-hidden="true" />{" "}<div className="atom" aria-hidden="true">
            <div className="orbit o1">
              <div className="spin">
                <i />
              </div>
            </div>
            <div className="orbit o2">
              <div className="spin">
                <i />
              </div>
            </div>
            <div className="orbit o3">
              <div className="spin">
                <i />
              </div>
            </div>
          </div>{" "}<div className="core" id="core">
            <canvas className="dots" aria-hidden="true" />
            <span>Miracle RIS</span>
          </div>{" "}</div>{" "}</div>
    </section>
  );
}
