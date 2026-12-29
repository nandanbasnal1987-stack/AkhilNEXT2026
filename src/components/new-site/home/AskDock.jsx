export default function AskDock() {
  return (
    <div className="ask-dock" id="ask-dock">
      <form className="ask ask-mini" role="search" aria-label="Ask Akhil AI">
        <span className="ask-ic">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
            <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z" opacity=".7" />
          </svg>
        </span>
        <label className="vh" htmlFor="ask-in-d">Ask Akhil AI</label>
        <input id="ask-in-d" type="text" autoComplete="off" placeholder="Ask Akhil AI anything about our products" />
        <button type="submit" aria-label="Ask">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </form>
    </div>
  );
}
