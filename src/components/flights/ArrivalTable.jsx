import { useEffect, useMemo, useState } from "react";
import { loadArrivals } from "../../services/flightService";
import { flightStatus } from "../../utils/dateUtils";

export default function ArrivalTable() {
  const [flights, setFlights] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    loadArrivals().then(setFlights);
  }, []);

  const filtered = useMemo(
    () =>
      flights.filter((flight) =>
        `${flight.aircraft} ${flight.airline} ${flight.airport}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [flights, query],
  );

  return (
    <>
      <div className="toolbar">
        <div className="field">
          <label htmlFor="arrival-search">Buscar llegada</label>
          <input
            id="arrival-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Matricula, origen, aerolinea"
          />
        </div>
      </div>

      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hora</th>
              <th>Aeronave</th>
              <th>Origen</th>
              <th>Aerolinea</th>
              <th>Puerta</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((flight) => (
              <tr key={`${flight.aircraft}-${flight.time}`}>
                <td>
                  <strong>{flight.time}</strong>
                </td>
                <td>{flight.aircraft}</td>
                <td>{flight.airport}</td>
                <td>{flight.airline}</td>
                <td>{flight.terminal} / {flight.gate}</td>
                <td>
                  <span className="tag">{flightStatus(flight.time)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
