/**
 * Audiowide draws 0 as a slashed Ø ("2ØØ", "$2,8ØØ"), so number runs inside
 * display text are set in Exo 2 instead.
 */
export function Digits({ children }: { children: string }) {
  return (
    <span>
      {children.split(/(\d[\d,.:–-]*)/).map((part, i) =>
        /^\d/.test(part) ? (
          <span key={i} className="font-sans font-semibold tabular-nums">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}
