import { loadAirports } from "./airportService";
import { loadAllFlights, loadArrivals, loadDepartures } from "./flightService";
import { loadTerminals } from "./terminalService";

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const value = typeof key === "function" ? key(item) : item[key];
    acc[value] = (acc[value] ?? 0) + 1;
    return acc;
  }, {});
}

export async function loadStatistics() {
  const [airports, arrivals, departures, terminals] = await Promise.all([
    loadAirports(),
    loadArrivals(),
    loadDepartures(),
    loadTerminals(),
  ]);
  const flights = [...arrivals, ...departures];
  const gates = terminals.reduce((total, terminal) => total + terminal.gateCount, 0);
  const airlineCounts = countBy(flights, "airline");
  const topAirlines = Object.entries(airlineCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([label, value]) => ({ label, value }));

  return {
    airports: airports.length,
    arrivals: arrivals.length,
    departures: departures.length,
    flights: flights.length,
    terminals: terminals.length,
    gates,
    schengenFlights: flights.filter((flight) => flight.schengen).length,
    nonSchengenFlights: flights.filter((flight) => !flight.schengen).length,
    topAirlines,
    byType: [
      { label: "Llegadas", value: arrivals.length },
      { label: "Salidas", value: departures.length },
    ],
  };
}

export { loadAllFlights };
