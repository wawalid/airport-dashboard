export default function GateCard({ area }) {
  return (
    <article className="area">
      <h3>Area {area.name}</h3>
      <p className="lead">
        Puertas {area.firstGate}-{area.lastGate}
      </p>
      <span className={area.schengen ? "tag success" : "tag warning"}>
        {area.schengen ? "Schengen" : "No Schengen"}
      </span>
    </article>
  );
}
