import { flightStatus } from "../../utils/dateUtils";

export default function FlightCard({ flight }) {
  return (
    <article className="card route-card">
      <div>
        <span className={flight.schengen ? "tag success" : "tag warning"}>
          {flight.schengen ? "Schengen" : "No Schengen"}
        </span>
      </div>
      <div>
        <strong>{flight.time}</strong>
        <p className="lead">
          {flight.airline} {flight.aircraft} hacia/desde {flight.airport}
        </p>
      </div>
      <div>
        <span className="tag">{flight.terminal} puerta {flight.gate}</span>{" "}
        <span className="tag">{flightStatus(flight.time)}</span>
      </div>
    </article>
  );
}
