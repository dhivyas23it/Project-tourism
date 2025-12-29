import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h3 className="logo">Tourism</h3>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
