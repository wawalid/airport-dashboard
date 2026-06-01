export class Airport {
  constructor(code, latitude, longitude, schengen = false) {
    this.code = code;
    this.latitude = latitude;
    this.longitude = longitude;
    this.schengen = schengen;
  }
}