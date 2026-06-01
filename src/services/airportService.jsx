import { parseAirports } from "../utils/parser";

export async function loadAirports() {
  const response = await fetch("/data/Airports.txt");
  const text = await response.text();
  return parseAirports(text);
}
