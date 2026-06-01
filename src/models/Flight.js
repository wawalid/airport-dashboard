export class Flight {
  constructor({ aircraft, airport, time, airline, type, gate = null, schengen = false }) {
    this.aircraft = aircraft;
    this.airport = airport;
    this.time = time;
    this.airline = airline;
    this.type = type;
    this.gate = gate;
    this.schengen = schengen;
  }
}
