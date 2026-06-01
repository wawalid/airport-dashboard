export function compareTime(a, b) {
  return minutesFromTime(a) - minutesFromTime(b);
}

export function minutesFromTime(time = "00:00") {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function flightStatus(time) {
  const now = new Date();
  const diff = minutesFromTime(time) - (now.getHours() * 60 + now.getMinutes());

  if (diff < -20) return "Operado";
  if (diff <= 30 && diff >= -20) return "En curso";
  return "Programado";
}
