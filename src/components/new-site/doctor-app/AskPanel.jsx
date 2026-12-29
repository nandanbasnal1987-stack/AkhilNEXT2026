export default function AskPanel() {
  return (
    <div className="ask-panel" id="ask-panel" role="dialog" aria-modal="false" aria-labelledby="ask-t" hidden>{" "}<div className="ask-h">
        <span className="ask-ic">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
            <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z" opacity=".7" />
          </svg>
        </span>
        <div>
          <b id="ask-t">Ask Akhil AI</b>
          <small>Answers from our product guide. For pricing or a demo, our team will help.</small>
        </div>
        <button type="button" id="ask-x" aria-label="Close">✕</button>
      </div>{" "}<div className="ask-log" id="ask-log" aria-live="polite">
        <div className="msg bot">Hello. Ask me which Akhil product fits your hospital, clinic, lab or radiology department.</div>
      </div>{" "}<div className="ask-sug in">
        <button type="button" data-q="Which product fits a multi-speciality hospital?">For a hospital</button>
        <button type="button" data-q="What do you have for a clinic or OPD?">For a clinic</button>
        <button type="button" data-q="What does Akhil AI do?">About Akhil AI</button>
      </div>{" "}<form className="ask ask-in" role="search" aria-label="Ask Akhil AI">
        <span className="ask-ic">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z" />
            <path d="M19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z" opacity=".7" />
          </svg>
        </span>
        <label className="vh" htmlFor="ask-in-p">Ask Akhil AI</label>
        <input id="ask-in-p" type="text" autoComplete="off" placeholder="Type your question" />
        <button type="submit" aria-label="Ask">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </form>{" "}</div>
  );
}
