export default function SvgSymbols() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <symbol id="underline" viewBox="0 0 200 18">
          <path
            d="M3 12 C 50 4, 130 18, 197 8"
            stroke="#FFD23F"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </symbol>
        <symbol id="underline-purple" viewBox="0 0 200 18">
          <path
            d="M3 12 C 50 4, 130 18, 197 8"
            stroke="#6B4EE6"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </symbol>
        <symbol id="strike" viewBox="0 0 200 16">
          <path
            d="M3 8 C 60 4, 140 12, 197 6"
            stroke="#6B4EE6"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </symbol>
      </defs>
    </svg>
  );
}
