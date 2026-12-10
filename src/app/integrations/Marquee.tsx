import { MARQUEE_ROWS } from "@/lib/integrations-data";

export default function Marquee() {
  return (
    <div className="integrations-rows" aria-label="All supported integrations">
      {MARQUEE_ROWS.map((list, r) => {
        // duplicate list twice so the animation loops seamlessly; the copy number keeps keys unique
        const trackContent = [0, 1].flatMap((copy) =>
          list.map((t, i) => (
            <div className="integration-tag" key={`${copy}-${i}-${t}`}>
              {t}
            </div>
          ))
        );

        return (
          <div key={r} className={`integrations-row${r ? " rev" : ""}`}>
            <div className="integrations-track">{trackContent}</div>
            <div className="integrations-track" aria-hidden="true">
              {trackContent}
            </div>
          </div>
        );
      })}
    </div>
  );
}