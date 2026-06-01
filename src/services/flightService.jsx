import { allocateGates } from "../utils/gateAllocator";
import { compareTime } from "../utils/dateUtils";
import { parseFlights } from "../utils/parser";
import { loadTerminals } from "./terminalService";

async function loadFlightFile(path, type) {
  const response = await fetch(path);
  const text = await response.text();
  return parseFlights(text, type);
}

export async function loadArrivals() {
  const [flights, terminals] = await Promise.all([
    loadFlightFile("/data/Arrivals.txt", "arrival"),
    loadTerminals(),
  ]);

  return allocateGates(flights, terminals).sort((a, b) => compareTime(a.time, b.time));
}

export async function loadDepartures() {
  const [flights, terminals] = await Promise.all([
    loadFlightFile("/data/Departures.txt", "departure"),
    loadTerminals(),
  ]);

  return allocateGates(flights, terminals).sort((a, b) => compareTime(a.time, b.time));
}

export async function loadAllFlights() {
  const [arrivals, departures] = await Promise.all([loadArrivals(), loadDepartures()]);
  return [...arrivals, ...departures].sort((a, b) => compareTime(a.time, b.time));
}
