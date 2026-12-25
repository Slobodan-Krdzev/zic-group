// Знак за потврда во сино брендинг коло (наместо ✓).
const CheckIcon = () => (
  <span
    aria-hidden
    className="mt-[3px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-textMain shadow-[0_0_12px_rgba(75,179,255,0.6)]"
  >
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-bgMain">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export default CheckIcon;
