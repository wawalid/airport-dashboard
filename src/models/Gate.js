export class Gate {
  constructor(area, number) {
    this.area = area;
    this.number = number;
  }

  get label() {
    return `${this.area}${this.number}`;
  }
}
