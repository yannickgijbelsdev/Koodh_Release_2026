/** Number that rolls into place like an odometer when it scrolls into view. */
export default function Odometer({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="odo" data-reveal="odo" aria-label={`${value}${suffix}`}>
      {Array.from(value).map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="odo-col" style={{ ["--n" as string]: Number(ch), ["--d" as string]: `${i * 120}ms` }} aria-hidden="true">
            {Array.from({ length: 10 }, (_, k) => <span key={k}>{k}</span>)}
          </span>
        ) : (
          <span key={i} aria-hidden="true">{ch}</span>
        )
      )}
      {suffix && <span className="odo-suf" aria-hidden="true">{suffix}</span>}
    </span>
  );
}
