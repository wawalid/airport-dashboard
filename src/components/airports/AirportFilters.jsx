export default function AirportFilters({ value, onChange, region, onRegionChange }) {
  return (
    <div className="toolbar">
      <div className="field">
        <label htmlFor="airport-search">Buscar</label>
        <input
          id="airport-search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="ICAO"
        />
      </div>

      <div className="field">
        <label htmlFor="airport-region">Region</label>
        <select
          id="airport-region"
          value={region}
          onChange={(event) => onRegionChange(event.target.value)}
        >
          <option value="all">Todas</option>
          <option value="schengen">Schengen</option>
          <option value="non-schengen">No Schengen</option>
        </select>
      </div>
    </div>
  );
}
