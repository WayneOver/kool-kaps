import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="brand">
        <div className="logo">KK</div>
        Kool Kaps
      </Link>

      <div className="nav-links">
        <NavLink to="/solar" className="nav-link">
          Solar
        </NavLink>
        <NavLink to="/fan" className="nav-link">
          Fan
        </NavLink>
        <NavLink to="/design" className="nav-link">
          Design
        </NavLink>
        <NavLink to="/eco" className="nav-link">
          Eco
        </NavLink>
      </div>
    </nav>
  );
}
