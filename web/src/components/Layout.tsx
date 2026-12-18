import { NavLink, Outlet } from 'react-router-dom';
import { currentUser } from '../data/people';

// Header and tabs shared by every screen.
export function Layout() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="logo" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <circle cx="8" cy="9" r="3" />
              <circle cx="16" cy="9" r="3" />
              <path d="M3 19c1-3 3-4 5-4s4 1 5 3M11 18c1-2 3-3 5-3s4 1 5 4" />
            </svg>
          </div>
          <div>
            <div className="brand-name">Kinward</div>
            <div className="muted small">Harbor Recovery Center · Aftercare</div>
          </div>
        </div>
        <div className="user">
          <span className="muted small">Thursday, Dec 17</span>
          <span className="avatar">{currentUser.initials}</span>
          <span className="user-name">
            {currentUser.name}, {currentUser.role}
          </span>
        </div>
      </header>
      <nav className="tabs" aria-label="Main">
        <NavLink to="/" end>
          Today
        </NavLink>
        <NavLink to="/people">People</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
