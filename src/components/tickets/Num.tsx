import { Fragment } from "react";

/**
 * Italiana's numerals are hard to read ("14" reads as "I4", "00" as "oo").
 * Wraps digit runs in Inter so dates and times stay legible inside display text.
 */
export function withNums(text: string) {
  return text.split(/(\d[\d:.,]*\d|\d)/).map((part, i) =>
    /\d/.test(part) ? (
      <span key={i} className="font-sans font-light tracking-[-0.01em] [font-variant-numeric:lining-nums_tabular-nums]">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
