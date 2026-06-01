export class BoardingArea {
  constructor(name, schengen, firstGate, lastGate) {
    this.name = name;
    this.schengen = schengen;
    this.firstGate = firstGate;
    this.lastGate = lastGate;
  }

  get gateCount() {
    return this.lastGate - this.firstGate + 1;
  }
}
