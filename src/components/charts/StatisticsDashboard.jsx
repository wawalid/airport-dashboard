import { useEffect, useState } from "react";
import { loadStatistics } from "../../services/statisticsService";
import FlightChart from "./FlightChart";
import GateUsageChart from "./GateUsageChart";

export default function StatisticsDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadStatistics().then(setStats);
  }, []);

  if (!stats) {
    return <div className="card">Cargando estadisticas...</div>;
  }

  return (
    <div className="grid">
      <section className="grid grid-4">
        <article className="card metric">
          <span>Vuelos</span>
          <strong>{stats.flights}</strong>
        </article>
        <article className="card metric">
          <span>Aeropuertos</span>
          <strong>{stats.airports}</strong>
        </article>
        <article className="card metric">
          <span>Terminales</span>
          <strong>{stats.terminals}</strong>
        </article>
        <article className="card metric">
          <span>Puertas</span>
          <strong>{stats.gates}</strong>
        </article>
      </section>

      <section className="grid grid-2">
        <FlightChart items={stats.byType} />
        <GateUsageChart items={stats.topAirlines} />
      </section>

      <section className="grid grid-2">
        <article className="card metric">
          <span>Vuelos Schengen</span>
          <strong>{stats.schengenFlights}</strong>
        </article>
        <article className="card metric">
          <span>Vuelos no Schengen</span>
          <strong>{stats.nonSchengenFlights}</strong>
        </article>
      </section>
    </div>
  );
}
