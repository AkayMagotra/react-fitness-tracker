import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  // Helper function to check if route is active
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">💪</span>
          <span className="logo-text">FitTrack</span>
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link 
              to="/planner" 
              className={`nav-link ${isActive('/planner') ? 'active' : ''}`}
            >
              Planner
            </Link>
          </li>
          <li>
            <Link 
              to="/logger" 
              className={`nav-link ${isActive('/logger') ? 'active' : ''}`}
            >
              Logger
            </Link>
          </li>
          <li>
            <Link 
              to="/progress" 
              className={`nav-link ${isActive('/progress') ? 'active' : ''}`}
            >
              Progress
            </Link>
          </li>
          <li>
            <Link 
              to="/profile" 
              className={`nav-link ${isActive('/profile') ? 'active' : ''}`}
            >
              Profile
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
