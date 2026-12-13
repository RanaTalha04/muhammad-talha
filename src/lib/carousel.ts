/** First and last visible slide (1-based) from Embla's slidesInView(), clamped to the slide count. */
export const visibleRange = (inView: number[], total: number) => {
  if (total === 0) return { first: 0, last: 0, total };
  if (inView.length === 0) return { first: 1, last: 1, total };
  return { first: Math.min(...inView) + 1, last: Math.min(Math.max(...inView) + 1, total), total };
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Visible counter parts, e.g. "01–03" and "05", and the matching screen-reader sentence. */
export const counterText = ({ first, last, total }: ReturnType<typeof visibleRange>) => ({
  range: first === last ? pad(first) : `${pad(first)}–${pad(last)}`,
  total: pad(total),
  spoken:
    first === last
      ? `Showing project ${first} of ${total}`
      : `Showing projects ${first} to ${last} of ${total}`,
});
