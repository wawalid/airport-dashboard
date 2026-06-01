export function allocateGates(flights, terminals) {
  const areas = terminals.flatMap((terminal) =>
    terminal.areas.map((area) => ({ terminal: terminal.name, area })),
  );
  const counters = new Map();

  return flights.map((flight, index) => {
    const matchingAreas = areas.filter(({ area }) => area.schengen === flight.schengen);
    const fallbackAreas = matchingAreas.length ? matchingAreas : areas;
    const choice = fallbackAreas[index % fallbackAreas.length];
    const key = `${choice.terminal}-${choice.area.name}`;
    const count = counters.get(key) ?? 0;
    counters.set(key, count + 1);

    const range = choice.area.gateCount;
    const number = choice.area.firstGate + (count % range);

    return {
      ...flight,
      terminal: choice.terminal,
      gate: `${choice.area.name}${number}`,
    };
  });
}
