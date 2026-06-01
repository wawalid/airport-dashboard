const links = [
  ["/", "Panel"],
  ["/airports", "Aeropuertos"],
  ["/arrivals", "Llegadas"],
  ["/departures", "Salidas"],
  ["/terminals", "Terminales"],
  ["/map", "Mapa"],
  ["/statistics", "Estadisticas"],
];

export default function Navbar() {
  const currentPath =
    typeof window === "undefined" ? "/" : window.location.pathname;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="/">
          <strong>LEBL Ops</strong>
          <span>Airport dashboard</span>
        </a>

        <nav className="nav" aria-label="Main navigation">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={currentPath === href ? "active" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
