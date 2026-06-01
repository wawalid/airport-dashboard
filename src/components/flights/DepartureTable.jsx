import { useEffect, useMemo, useState } from "react";
import { loadDepartures } from "../../services/flightService";
import { flightStatus } from "../../utils/dateUtils";

export default function DepartureTable() {
  const [flights, setFlights] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    loadDepartures().then(setFlights);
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
          <label htmlFor="departure-search">Buscar salida</label>
          <input
            id="departure-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Matricula, destino, aerolinea"
          />
        </div>
      </div>

      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hora</th>
              <th>Aeronave</th>
              <th>Destino</th>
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
