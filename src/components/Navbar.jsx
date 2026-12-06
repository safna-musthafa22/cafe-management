import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <span className="navbar-brand">☕ Cafe Management</span>
      <div>
        <Link to="/" className="btn btn-outline-light">
          Users
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
