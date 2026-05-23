/**
 * Markets panel component
 * Displays new market opportunities to approach
 */
export function MarketsPanel({ markets }) {
  return (
    <article className="panel">
      <p className="eyebrow">Step 2</p>
      <h3>New markets to approach</h3>
      <div className="stack-list">
        {markets.map(([name, detail]) => (
          <div className="list-item" key={name}>
            <strong>{name}</strong>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
