export default function Totop() {
  return (
    <button className="totop" id="totop" type="button" aria-label="Back to top" data-on-click={"scrollTo({top:0,behavior:'smooth'})"}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
