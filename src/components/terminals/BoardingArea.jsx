import GateCard from "./GateCard";

export default function BoardingArea({ areas }) {
  return (
    <div className="area-list">
      {areas.map((area) => (
        <GateCard key={area.name} area={area} />
      ))}
    </div>
  );
}
