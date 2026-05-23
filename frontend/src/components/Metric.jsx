/**
 * Metric display component
 * Shows an icon, value, and label in a card format
 */
export function Metric({ icon: Icon, label, value }) {
  return (
    <article className="metric">
      <Icon size={19} aria-hidden="true" />
      <span>{value}</span>
      <p>{label}</p>
    </article>
  );
}
