/** Splits a heading into words that rise in one after another. */
export default function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i, a) => (
        <span key={i}>
          <span className="w" style={{ ["--i" as string]: i }}>{w}</span>
          {i < a.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
