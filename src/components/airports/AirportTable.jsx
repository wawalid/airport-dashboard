import { useEffect, useState } from "react";
import { loadAirports } from "../../services/airportService";
import AirportFilters from "./AirportFilters";

export default function AirportTable() {
  const [airports, setAirports] = useState([]);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");

  useEffect(() => {
    loadAirports().then(setAirports);
  }, []);

  const filtered = airports.filter((airport) => {
    const matchesQuery = airport.code.toLowerCase().includes(query.toLowerCase());
    const matchesRegion =
      region === "all" ||
      (region === "schengen" && airport.schengen) ||
      (region === "non-schengen" && !airport.schengen);

    return matchesQuery && matchesRegion;
  });

  return (
    <>
      <AirportFilters
        value={query}
        onChange={setQuery}
        region={region}
        onRegionChange={setRegion}
      />

      <div className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>ICAO</th>
              <th>Latitud</th>
              <th>Longitud</th>
              <th>Region</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((airport) => (
              <tr key={airport.code}>
                <td>
                  <strong>{airport.code}</strong>
                </td>
                <td>{airport.latitude.toFixed(4)}</td>
                <td>{airport.longitude.toFixed(4)}</td>
                <td>
                  <span className={airport.schengen ? "tag success" : "tag warning"}>
                    {airport.schengen ? "Schengen" : "No Schengen"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
