export class Terminal {
  constructor(name, areas = []) {
    this.name = name;
    this.areas = areas;
  }

  get gateCount() {
    return this.areas.reduce((total, area) => total + area.gateCount, 0);
  }
}
