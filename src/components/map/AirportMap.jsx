import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { loadMapAirports } from "../../services/mapService";

export default function AirportMap() {
  const [airports, setAirports] = useState([]);
  const markerIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: '<span class="airport-marker">APT</span>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      }),
    [],
  );

  useEffect(() => {
    loadMapAirports().then(setAirports);
  }, []);

  return (
    <div className="panel map">
      <MapContainer center={[47.5, 8.8]} zoom={5} scrollWheelZoom style={{ height: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {airports.map((airport) => (
          <Marker key={airport.code} position={airport.position} icon={markerIcon}>
            <Popup>
              <strong>{airport.code}</strong>
              <br />
              {airport.schengen ? "Schengen" : "No Schengen"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
