/** Story paragraphs. Citation markers like [2] become superscript links to #source-2. */
export function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-5">
      {paragraphs.map((p, i) => (
        <p key={i} className="type-body-lg">
          {p.split(/(\[\d+\])/g).map((part, j) => {
            const m = part.match(/^\[(\d+)\]$/);
            return m ? (
              <sup key={j} className="ml-0.5 text-[0.6em]">
                <a href={`#source-${m[1]}`} className="hover:underline" aria-label={`Source ${m[1]}`}>
                  [{m[1]}]
                </a>
              </sup>
            ) : (
              part
            );
          })}
        </p>
      ))}
    </div>
  );
}
