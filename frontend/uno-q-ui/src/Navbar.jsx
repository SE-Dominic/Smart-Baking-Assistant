
import { Link } from "react-router-dom";
import "./pages/Dashboard.css";

// create and export styling from dashboard
export default function Navbar() {
  return (
    <nav className="main-nav-bar">
      <h2>
        <Link to="/">Smart Baking App</Link>
      </h2>

      <ul>
        <li><Link to="/recipe">Recipes</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <button
        className="profile-button"
        type="button"
        disabled
        title="Profile page coming soon"
        aria-label="Profile page coming soon"
      >
        Profile
      </button>
    </nav>
  );
}
