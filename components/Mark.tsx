import { COLS, ROWS, markPath } from "@/lib/mark";

/** The monogram. Even-odd, so the rings that make the counters of a letter stay empty. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${COLS} ${ROWS}`} fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d={markPath} />
    </svg>
  );
}
