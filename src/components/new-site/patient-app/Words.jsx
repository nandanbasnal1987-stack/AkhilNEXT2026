export default function Words() {
  return (
    <section className="words pa-words" id="words" aria-label="Why patients use the app">
      <span className="pa-words-bg" aria-hidden="true">
        <img src={"https://images.pexels.com/photos/4307870/pexels-photo-4307870.jpeg?auto=compress&cs=tinysrgb&w=2000"} alt="" loading="lazy" />
      </span>
      <div className="stick">
        <div className="wrap">{" "}<p id="words-p">{"No more waiting at the front desk. "}<b>Book visits, see reports and get answers from your phone.</b></p>{" "}</div>
      </div>
    </section>
  );
}
