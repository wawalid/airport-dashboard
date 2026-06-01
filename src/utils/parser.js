import { Airport } from "../models/Airport";
import { BoardingArea } from "../models/BoardingArea";
import { Flight } from "../models/Flight";
import { Terminal } from "../models/Terminal";
import { isSchengenAirport } from "./schengen";

export function parseAirports(text) {
  return text
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [code, lat, lon] = line.trim().split(/\s+/);
      return new Airport(code, Number(lat), Number(lon), isSchengenAirport(code));
    })
    .filter((airport) => airport.code && Number.isFinite(airport.latitude));
}

export function parseFlights(text, type) {
  return text
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => {
      const [aircraft, airport, time, airline] = line.trim().split(/\s+/);
      return new Flight({
        aircraft,
        airport,
        time,
        airline,
        type,
        schengen: isSchengenAirport(airport),
      });
    })
    .filter((flight) => flight.aircraft && flight.airport && flight.time);
}

export function parseTerminals(text) {
  const terminals = [];
  let currentTerminal = null;

  for (const line of text.trim().split(/\r?\n/).slice(1)) {
    const terminalMatch = line.match(/^Terminal\s+(\S+)/);
    const areaMatch = line.match(
      /^Area\s+(\S+)\s+(Schengen|non-Schengen)\s+Gates\s+(\d+)\s+-\s+(\d+)/i,
    );

    if (terminalMatch) {
      currentTerminal = new Terminal(terminalMatch[1], []);
      terminals.push(currentTerminal);
    }

    if (areaMatch && currentTerminal) {
      currentTerminal.areas.push(
        new BoardingArea(
          areaMatch[1],
          areaMatch[2].toLowerCase() === "schengen",
          Number(areaMatch[3]),
          Number(areaMatch[4]),
        ),
      );
    }
  }

  return terminals;
}
