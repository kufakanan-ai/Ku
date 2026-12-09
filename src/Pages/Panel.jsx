// Placeholder for the agent and admin dashboards. Each item becomes its own page backed by Cloud Functions.
export default function Panel({ title, items }) {
  return (
    <>
      <h1 className="h1">{title}</h1>
      <ul className="panel-list">
        {items.map((i) => (
          <li key={i} className="card">{i}</li>
        ))}
      </ul>
    </>
  );
}
