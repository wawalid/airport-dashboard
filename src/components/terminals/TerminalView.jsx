import { useEffect, useState } from "react";
import { loadTerminals } from "../../services/terminalService";
import BoardingArea from "./BoardingArea";

export default function TerminalView() {
  const [terminals, setTerminals] = useState([]);

  useEffect(() => {
    loadTerminals().then(setTerminals);
  }, []);

  return (
    <div className="grid">
      {terminals.map((terminal) => (
        <section className="card terminal" key={terminal.name}>
          <div className="page-header">
            <div>
              <p className="eyebrow">Terminal</p>
              <h2>{terminal.name}</h2>
            </div>
            <span className="tag">{terminal.gateCount} puertas</span>
          </div>
          <BoardingArea areas={terminal.areas} />
        </section>
      ))}
    </div>
  );
}
