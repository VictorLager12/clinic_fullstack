import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

function Layout() {
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className="app-shell">
      <aside className={isMinimized ? "side-panel side-panel-minimized" : "side-panel"}>
        <div className="panel-header">
          {!isMinimized && <span className="panel-title">Clinic</span>}
          <button
            className="panel-toggle"
            type="button"
            onClick={() => setIsMinimized(!isMinimized)}
            aria-label={isMinimized ? "Maximize side panel" : "Minimize side panel"}
            title={isMinimized ? "Maximize" : "Minimize"}
          >
            {isMinimized ? "»" : "«"}
          </button>
        </div>
        {!isMinimized && (
          <nav className="panel-nav" aria-label="Main navigation">
            <NavLink to="/patient" className="nav-link">
              Patient
            </NavLink>
            <NavLink to="/doctor" className="nav-link">
              Doctor
            </NavLink>
            <NavLink to="/appointment" className="nav-link">
              Appointment
            </NavLink>
            <NavLink to="/office" className="nav-link">
              Office
            </NavLink>
          </nav>
        )}
      </aside>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
