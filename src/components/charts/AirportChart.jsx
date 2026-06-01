export default function AirportChart({ title, items = [] }) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="grid">
        {items.map((item) => (
          <div key={item.label}>
            <div className="page-header" style={{ marginBottom: "0.35rem" }}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
            <div className="bar">
              <span style={{ width: `${(item.value / max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
