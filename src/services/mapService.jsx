import { loadAirports } from "./airportService";

export async function loadMapAirports() {
  const airports = await loadAirports();

  return airports.map((airport) => ({
    ...airport,
    label: airport.code,
    position: [airport.latitude, airport.longitude],
  }));
}
