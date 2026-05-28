import { Link } from "react-router-dom";

function Navbar() {
  const logout = () => {
    localStorage.removeItem("studentLogin");
    localStorage.removeItem("studentEmail");
    
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-5 py-3 shadow">
      <Link className="navbar-brand fw-bold fs-3" to="/dashboard">
        🎓 PMS
      </Link>

      <div className="navbar-nav ms-auto align-items-center gap-2">
        <Link className="nav-link text-white fw-semibold" to="/dashboard">Dashboard</Link>
        <Link className="nav-link text-white fw-semibold" to="/companies">Companies</Link>
        <Link className="nav-link text-white fw-semibold" to="/applications">Applications</Link>
        <Link className="nav-link text-white fw-semibold" to="/resume">Resume</Link>
        <Link className="nav-link text-white fw-semibold" to="/notifications">Notifications</Link>
        

        <button className="btn btn-danger btn-sm fw-semibold ms-2" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;